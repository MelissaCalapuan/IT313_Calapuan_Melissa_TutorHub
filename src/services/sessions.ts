
export type TutorSession = {
  id: number;
  subject: string;
  tutor: string;
  category: string;
  description: string;
  day: string;
  start_time: string;
  end_time: string;
  room: string;
  seats: number;
};

export const sessions: TutorSession[] = [
  {
    id: 1,
    subject: 'Data Structures',
    tutor: 'Ana Cruz, BSIT 4',
    category: 'Programming',
    description: 'Learn arrays, linked lists, stacks, queues, and trees.',
    day: 'Mon',
    start_time: '15:00',
    end_time: '16:30',
    room: 'ICT Building Lab 2',
    seats: 5,
  },
  {
    id: 2,
    subject: 'Calculus 1',
    tutor: 'Miguel Santos, BSCE 3',
    category: 'Math',
    description: 'Understand limits, derivatives, and integration.',
    day: 'Mon',
    start_time: '15:30',
    end_time: '17:00',
    room: 'Science Hall Room 201',
    seats: 8,
  },
  {
    id: 3,
    subject: 'Web Development',
    tutor: 'John Reyes, BSIT 4',
    category: 'Programming',
    description: 'HTML, CSS, JavaScript, and responsive websites.',
    day: 'Tue',
    start_time: '09:00',
    end_time: '10:30',
    room: 'ICT Building Lab 1',
    seats: 6,
  },
  {
    id: 4,
    subject: 'General Physics',
    tutor: 'Mark Dela Cruz, BSCE 3',
    category: 'Science',
    description: 'Physics concepts, motion, and problem solving.',
    day: 'Wed',
    start_time: '13:00',
    end_time: '14:30',
    room: 'Science Hall Room 202',
    seats: 7,
  },
  {
    id: 5,
    subject: 'Technical Writing',
    tutor: 'Sarah Lim, BSIT 3',
    category: 'Languages',
    description: 'Improve academic and technical writing skills.',
    day: 'Thu',
    start_time: '10:00',
    end_time: '11:30',
    room: 'Library Discussion Room',
    seats: 5,
  },
  {
    id: 6,
    subject: 'Accounting Basics',
    tutor: 'Peter Garcia, BSBA 4',
    category: 'Business',
    description: 'Introduction to financial accounting.',
    day: 'Fri',
    start_time: '14:00',
    end_time: '15:30',
    room: 'Business Building Room 105',
    seats: 8,
  },
  {
    id: 7,
    subject: 'Discrete Mathematics',
    tutor: 'Kevin Tan, BSIT 4',
    category: 'Math',
    description: 'Logic, sets, relations, and graph theory.',
    day: 'Tue',
    start_time: '13:00',
    end_time: '14:30',
    room: 'ICT Building Room 203',
    seats: 6,
  },
  {
    id: 8,
    subject: 'Database Systems',
    tutor: 'Ella Flores, BSIT 4',
    category: 'Programming',
    description: 'SQL, database design, and normalization.',
    day: 'Fri',
    start_time: '09:00',
    end_time: '10:30',
    room: 'ICT Building Lab 2',
    seats: 5,
  },
];
