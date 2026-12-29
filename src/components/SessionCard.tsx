
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import type { TutorSession } from '../services/sessions';

type Props = {
  session: TutorSession;
  onBook: (session: TutorSession) => void;
};

export default function SessionCard({ session, onBook }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.category}>{session.category}</Text>
        <Text style={styles.seats}>{session.seats} seats available</Text>
      </View>

      <Text style={styles.subject}>{session.subject}</Text>
      <Text style={styles.tutor}>Tutor: {session.tutor}</Text>
      <Text style={styles.description}>{session.description}</Text>

      <View style={styles.details}>
        <Text style={styles.detail}>📅 {session.day}</Text>
        <Text style={styles.detail}>
          🕒 {session.start_time} - {session.end_time}
        </Text>
        <Text style={styles.detail}>📍 {session.room}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => onBook(session)}
      >
        <Text style={styles.buttonText}>Book Session</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  category: {
    color: '#6246C7',
    fontWeight: 'bold',
    fontSize: 12,
  },
  seats: {
    color: '#24834A',
    fontSize: 12,
  },
  subject: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#29233D',
    marginTop: 12,
  },
  tutor: {
    color: '#555',
    marginTop: 6,
  },
  description: {
    color: '#777',
    marginTop: 8,
    lineHeight: 20,
  },
  details: {
    marginTop: 15,
    gap: 8,
  },
  detail: {
    color: '#555',
    fontSize: 13,
  },
  button: {
    backgroundColor: '#6246C7',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
