
import { hasConflict } from '../src/services/schedule';

describe('TutorHub Schedule Conflict Tests', () => {
  const existing = {
    day: 'Mon',
    start_time: '15:00',
    end_time: '16:30',
  };

  test('detects overlapping schedules', () => {
    const candidate = {
      day: 'Mon',
      start_time: '15:30',
      end_time: '17:00',
    };

    expect(hasConflict(candidate, existing)).toBe(true);
  });

  test('allows schedules on different days', () => {
    const candidate = {
      day: 'Tue',
      start_time: '15:00',
      end_time: '16:00',
    };

    expect(hasConflict(candidate, existing)).toBe(false);
  });

  test('allows schedules that touch but do not overlap', () => {
    const candidate = {
      day: 'Mon',
      start_time: '16:30',
      end_time: '17:30',
    };

    expect(hasConflict(candidate, existing)).toBe(false);
  });

  test('detects schedules fully inside another schedule', () => {
    const candidate = {
      day: 'Mon',
      start_time: '15:15',
      end_time: '16:00',
    };

    expect(hasConflict(candidate, existing)).toBe(true);
  });

  test('does not detect invalid time intervals as conflicts', () => {
    const candidate = {
      day: 'Mon',
      start_time: '17:00',
      end_time: '16:00',
    };

    expect(hasConflict(candidate, existing)).toBe(false);
  });
});
