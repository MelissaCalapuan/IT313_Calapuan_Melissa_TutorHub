
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  Alert,
  FlatList,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import SessionCard from '../components/SessionCard';
import { sessions, TutorSession } from '../services/sessions';

import {
  Booking,
  cancelBooking,
  checkInBooking,
  createBooking,
  getMyBookings,
} from '../services/bookingService';

import { hasConflict } from '../services/schedule';

import {
  getCurrentLocation,
  TEST_VENUE,
  isWithinCheckInRange,
} from '../services/location';

import { scheduleTutorReminder } from '../services/notifications';

type Props = {
  onLogout: () => void;
};

const categories = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export default function HomeScreen({ onLogout }: Props) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showBookings, setShowBookings] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedSession, setSelectedSession] =
    useState<TutorSession | null>(null);

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');

  const loadBookings = useCallback(async () => {
    try {
      setLoading(true);

      const data = await getMyBookings();
      setBookings(data);
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error
          ? error.message
          : 'Unable to load bookings.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBookings();
  }, [loadBookings]);

  const filteredSessions = useMemo(() => {
    return sessions.filter((session) => {
      const matchesCategory =
        category === 'All' || session.category === category;

      const searchText = search.toLowerCase();

      const matchesSearch =
        session.subject.toLowerCase().includes(searchText) ||
        session.tutor.toLowerCase().includes(searchText) ||
        session.description.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const handleBook = async () => {
    if (!selectedSession) return;

    if (!/^\d{10}$/.test(studentId)) {
      Alert.alert(
        'Invalid Student ID',
        'Student ID must contain exactly 10 digits.'
      );
      return;
    }

    if (topic.trim().length < 5) {
      Alert.alert(
        'Invalid Topic',
        'Please enter a topic with at least 5 characters.'
      );
      return;
    }

    const conflict = bookings.some((booking) => {
      const existingSession = sessions.find(
        (session) => session.id === booking.session_id
      );

      if (!existingSession) return false;

      return hasConflict(
        {
          day: selectedSession.day,
          start_time: selectedSession.start_time,
          end_time: selectedSession.end_time,
        },
        {
          day: existingSession.day,
          start_time: existingSession.start_time,
          end_time: existingSession.end_time,
        }
      );
    });

    if (conflict) {
      Alert.alert(
        'Schedule Conflict',
        'You already have another booking that overlaps with this schedule.'
      );
      return;
    }

    try {
      setLoading(true);

      await createBooking(
        selectedSession.id,
        studentId.trim(),
        topic.trim()
      );

      let reminderMessage =
        'Your tutoring session has been booked!';

      try {
        const notificationId = await scheduleTutorReminder(
          selectedSession.subject,
          selectedSession.day,
          selectedSession.start_time
        );

        if (notificationId) {
          reminderMessage +=
            '\n\nA reminder has been scheduled for 15 minutes before your session.';
        }
      } catch (notificationError) {
        reminderMessage +=
          '\n\nHowever, the notification reminder could not be scheduled.';

        console.log('Notification error:', notificationError);
      }

      setSelectedSession(null);
      setStudentId('');
      setTopic('');

      await loadBookings();

      Alert.alert('Booking Success', reminderMessage);
    } catch (error) {
      Alert.alert(
        'Booking Failed',
        error instanceof Error
          ? error.message
          : 'Unable to create booking.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async (bookingId: string) => {
    try {
      setLoading(true);

      const currentLocation = await getCurrentLocation();

      const allowed = isWithinCheckInRange(
        currentLocation,
        TEST_VENUE
      );

      if (!allowed) {
        Alert.alert(
          'Check-in Failed',
          'You must be within 200 meters of the tutoring venue.'
        );
        return;
      }

      await checkInBooking(bookingId);
      await loadBookings();

      Alert.alert(
        'Success',
        'You have successfully checked in!'
      );
    } catch (error) {
      Alert.alert(
        'Check-in Error',
        error instanceof Error
          ? error.message
          : 'Unable to check in.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = (bookingId: string) => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);

              await cancelBooking(bookingId);
              await loadBookings();

              Alert.alert(
                'Success',
                'Booking cancelled.'
              );
            } catch (error) {
              Alert.alert(
                'Error',
                error instanceof Error
                  ? error.message
                  : 'Unable to cancel booking.'
              );
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  const renderBooking = ({ item }: { item: Booking }) => {
    const session = sessions.find(
      (entry) => entry.id === item.session_id
    );

    return (
      <View style={styles.bookingCard}>
        <Text style={styles.bookingTitle}>
          {session?.subject ?? 'Unknown Session'}
        </Text>

        <Text style={styles.bookingText}>
          Student ID: {item.student_id}
        </Text>

        <Text style={styles.bookingText}>
          Topic: {item.topic}
        </Text>

        {session && (
          <>
            <Text style={styles.bookingText}>
              Schedule: {session.day}, {session.start_time} - {session.end_time}
            </Text>

            <Text style={styles.bookingText}>
              Location: {session.room}
            </Text>
          </>
        )}

        <Text style={styles.bookingText}>
          Status: {item.checked_in ? 'Checked In' : 'Booked'}
        </Text>

        {!item.checked_in && (
          <TouchableOpacity
            style={styles.confirmButton}
            onPress={() => void handleCheckIn(item.id)}
            disabled={loading}
          >
            <Text style={styles.confirmText}>
              {loading ? 'Please wait...' : 'Check In'}
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => handleCancel(item.id)}
          disabled={loading}
        >
          <Text style={styles.cancelButtonText}>
            Cancel Booking
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>TutorHub</Text>
          <Text style={styles.tagline}>
            Learn together, grow together.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={onLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.navigation}>
        <TouchableOpacity
          style={[
            styles.navButton,
            !showBookings && styles.activeNav,
          ]}
          onPress={() => setShowBookings(false)}
        >
          <Text
            style={[
              styles.navText,
              !showBookings && styles.activeNavText,
            ]}
          >
            Sessions
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            showBookings && styles.activeNav,
          ]}
          onPress={() => {
            setShowBookings(true);
            void loadBookings();
          }}
        >
          <Text
            style={[
              styles.navText,
              showBookings && styles.activeNavText,
            ]}
          >
            My Bookings ({bookings.length})
          </Text>
        </TouchableOpacity>
      </View>

      {showBookings ? (
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>
            My Bookings
          </Text>

          <FlatList
            data={bookings}
            keyExtractor={(item) => item.id}
            renderItem={renderBooking}
            refreshing={loading}
            onRefresh={() => void loadBookings()}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                No bookings found.
              </Text>
            }
          />
        </View>
      ) : (
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>
            Find a Tutor
          </Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search sessions or tutors..."
            value={search}
            onChangeText={setSearch}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
          >
            {categories.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryButton,
                  category === item && styles.selectedCategory,
                ]}
                onPress={() => setCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    category === item && styles.selectedCategoryText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <FlatList
            data={filteredSessions}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <SessionCard
                session={item}
                onBook={(session) => {
                  setSelectedSession(session);
                  setStudentId('');
                  setTopic('');
                }}
              />
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                No tutoring sessions found.
              </Text>
            }
          />
        </View>
      )}

      <Modal
        visible={selectedSession !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedSession(null)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              Book a Session
            </Text>

            <Text style={styles.modalSubject}>
              {selectedSession?.subject}
            </Text>

            <Text style={styles.modalLabel}>
              Student ID
            </Text>

            <TextInput
              style={styles.modalInput}
              placeholder="Enter 10-digit Student ID"
              keyboardType="number-pad"
              maxLength={10}
              value={studentId}
              onChangeText={setStudentId}
            />

            <Text style={styles.modalLabel}>
              Learning Topic
            </Text>

            <TextInput
              style={[
                styles.modalInput,
                styles.topicInput,
              ]}
              placeholder="What topic do you want to learn?"
              multiline
              value={topic}
              onChangeText={setTopic}
            />

            <TouchableOpacity
              style={styles.confirmButton}
              disabled={loading}
              onPress={() => void handleBook()}
            >
              <Text style={styles.confirmText}>
                {loading ? 'Please wait...' : 'Confirm Booking'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedSession(null)}
            >
              <Text style={styles.closeText}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F3FA',
  },
  header: {
    backgroundColor: '#6246C7',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  tagline: {
    color: '#E9E3FF',
    marginTop: 4,
    fontSize: 12,
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 8,
  },
  logoutText: {
    color: '#6246C7',
    fontWeight: 'bold',
  },
  navigation: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
  },
  navButton: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeNav: {
    borderBottomColor: '#6246C7',
  },
  navText: {
    color: '#777',
    fontWeight: '600',
  },
  activeNavText: {
    color: '#6246C7',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    color: '#29233D',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E0F0',
  },
  categoryScroll: {
    maxHeight: 45,
    marginBottom: 14,
  },
  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#EAE6F5',
    marginRight: 8,
  },
  selectedCategory: {
    backgroundColor: '#6246C7',
  },
  categoryText: {
    color: '#6246C7',
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  bookingCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 13,
    marginBottom: 14,
    elevation: 2,
  },
  bookingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#29233D',
    marginBottom: 10,
  },
  bookingText: {
    color: '#555',
    marginBottom: 6,
  },
  confirmButton: {
    backgroundColor: '#6246C7',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 12,
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#FCE8E8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: {
    color: '#B42318',
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#777',
    textAlign: 'center',
    marginTop: 30,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 16,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#29233D',
  },
  modalSubject: {
    color: '#6246C7',
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 15,
  },
  modalLabel: {
    color: '#444',
    fontWeight: '600',
    marginBottom: 7,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 9,
    padding: 12,
    marginBottom: 15,
    color: '#29233D',
  },
  topicInput: {
    minHeight: 75,
    textAlignVertical: 'top',
  },
  closeButton: {
    padding: 12,
    alignItems: 'center',
  },
  closeText: {
    color: '#666',
    fontWeight: '600',
  },
});
