
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const DAY_NUMBERS: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('tutorhub-reminders', {
      name: 'TutorHub Reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  const current = await Notifications.getPermissionsAsync();

  if (current.granted) return true;

  const requested = await Notifications.requestPermissionsAsync();

  return requested.granted;
}

export async function scheduleTutorReminder(
  subject: string,
  day: string,
  startTime: string
): Promise<string | null> {
  const allowed = await requestNotificationPermission();

  if (!allowed) {
    throw new Error('Notification permission was not granted.');
  }

  const targetDay = DAY_NUMBERS[day];

  if (targetDay === undefined) {
    throw new Error('Invalid session day.');
  }

  const [hours, minutes] = startTime.split(':').map(Number);

  if (
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    throw new Error('Invalid session start time.');
  }

  const now = new Date();
  const sessionDate = new Date(now);

  let daysUntilSession = (targetDay - now.getDay() + 7) % 7;

  sessionDate.setDate(now.getDate() + daysUntilSession);
  sessionDate.setHours(hours, minutes, 0, 0);

  if (sessionDate.getTime() <= now.getTime()) {
    sessionDate.setDate(sessionDate.getDate() + 7);
  }

  const reminderDate = new Date(
    sessionDate.getTime() - 15 * 60 * 1000
  );

  if (reminderDate.getTime() <= now.getTime()) {
    reminderDate.setDate(reminderDate.getDate() + 7);
  }

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'TutorHub Session Reminder',
      body: `${subject} starts in 15 minutes! Get ready for your tutoring session.`,
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: reminderDate,
      ...(Platform.OS === 'android'
        ? { channelId: 'tutorhub-reminders' }
        : {}),
    },
  });

  return notificationId;
}
