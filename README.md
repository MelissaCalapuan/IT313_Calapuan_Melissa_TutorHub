# TutorHub — Campus Peer Tutoring App

**IT 313 – Mobile Programming | USTP Villanueva Campus**

## Project Description

TutorHub is a mobile application designed to help students discover, search, and book peer tutoring sessions within the University of Science and Technology of Southern Philippines (USTP) Villanueva Campus.

The application provides a convenient platform where students can connect with peer tutors, manage their tutoring bookings, check in at scheduled sessions, and receive session reminders.

## Project Objectives

- Provide students with an accessible platform for finding peer tutoring sessions.
- Make searching and filtering tutoring sessions easier.
- Simplify the process of booking and managing tutoring appointments.
- Help students keep track of their schedules and tutoring activities.
- Apply mobile application development concepts using React Native and Expo.

## Project Structure

The project is organized into the following folders and files:

```text
TutorHub/
│
├── __tests__/             # Automated application tests
│
├── assets/                # Application images, icons, and splash assets
│
├── src/                   # Main application source code
│
├── .gitignore             # Files and folders excluded from Git
├── AGENTS.md              # Project-specific development instructions
├── App.tsx                # Main application entry point
├── LICENSE                # Project license
├── app.json               # Expo application configuration
├── eas.json               # EAS Build configuration
├── index.ts               # Application registration entry point
├── package-lock.json      # Locked dependency versions
├── package.json           # Project dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── README.md              # Project documentation
```

## Features

The following features are part of the TutorHub application requirements:

### 1. Tutoring Sessions

- Browse available peer tutoring sessions.
- View the subject, tutor, category, schedule, and room.
- View detailed information about each tutoring session.
- Search sessions by subject or tutor.
- Filter sessions according to their categories.

### 2. Booking Management

- Book available tutoring sessions.
- Submit a student ID and tutoring topic.
- Validate booking form inputs.
- View personal tutoring bookings.
- Cancel existing bookings.
- Display booking status.

### 3. User Authentication

- Create a student account.
- Log in using registered credentials.
- Log out securely.
- Maintain the user's authenticated session.
- Protect personal booking information.

### 4. Profile Management

- View the student profile.
- Select a profile photo from the device.
- Save profile photo information for future sessions.

### 5. Location-Based Check-In

- Request location permission when needed.
- Verify the student's distance from the tutoring room.
- Allow check-in only within the required 200-meter radius.

### 6. Session Notifications

- Set local reminders for upcoming tutoring sessions.
- Receive notifications about scheduled sessions.
- Cancel reminders when necessary.

### 7. Schedule Conflict Detection

- Detect overlapping tutoring schedules.
- Display a warning when a student attempts to book a conflicting session.
- Allow the student to decide whether to proceed with the booking.

### Additional Enhancement: My Bookings – Section List Grouped by Day

I added an organized booking list in the **My Bookings** section. Instead of displaying all tutoring bookings in one continuous list, the bookings are grouped according to their scheduled day using a Section List layout.

The bookings are arranged in weekday order, starting from Monday to Sunday. Each day serves as a section header, with the corresponding tutoring sessions displayed underneath it.

This enhancement makes it easier for students to check their upcoming tutoring schedules, identify which sessions they have on each day, and manage their bookings without having to search through a long list.

**Benefit:** It provides a more organized and user-friendly scheduling experience, helping students manage their tutoring sessions more efficiently.

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Development of the mobile application interface |
| Expo | Simplifies React Native development and testing |
| TypeScript | Provides type safety and improves code reliability |
| Expo Router | Handles screen navigation |
| Zustand | Manages client-side application state |
| TanStack Query | Handles server data fetching, caching, and mutations |
| Supabase | Provides database services and user authentication |
| AsyncStorage | Stores selected application data locally |
| Expo Image Picker | Allows users to select or capture profile photos |
| Expo Location | Provides location services for check-in |
| Expo Notifications | Handles local session reminders |
| Jest | Runs automated tests |
| React Native Testing Library | Tests application components and screens |
| EAS Build | Creates installable Android application builds |
| Git | Tracks source code changes |
| GitHub | Hosts and manages the project repository |

## Application Architecture

The application follows a modular structure to keep the source code organized and maintainable.

The `App.tsx` file serves as the main application entry point. The `src/` directory contains the application's main source code, while `assets/` stores the resources used by the application.

The `__tests__/` directory contains automated tests for verifying application functionality.

**Navigation Structure**

The application includes three main navigation tabs:

1. **Sessions** – Displays available peer tutoring sessions.
2. **My Bookings** – Displays the student's booked tutoring sessions.
3. **Profile** – Displays and manages the student's profile.

Session details and booking screens receive the session ID as a navigation parameter.

## State Management

TutorHub uses different state management technologies depending on the type of information being handled. Each technology has a specific responsibility to keep the application organized, maintainable, and efficient.

| State | Technology | Purpose |
|---|---|---|
| Authentication | Supabase Auth + AuthContext | Handles user registration, login, logout, and maintains the authenticated user's session throughout the application. |
| Search and Category Filters | Zustand | Manages search text and selected session categories, allowing students to search and filter tutoring sessions efficiently. |
| Sessions and Bookings | Supabase + TanStack Query | Supabase stores session and booking information in the database, while TanStack Query handles data fetching, caching, synchronization, and server-side mutations. |
| Profile Photo | Expo Image Picker + Supabase Storage + AsyncStorage | Expo Image Picker allows students to select or capture profile photos. Supabase Storage stores uploaded images, while AsyncStorage maintains locally persisted profile information such as the image URL. |

### How State Management Works

- **Supabase Auth and AuthContext:** Supabase handles authentication, while AuthContext provides access to the current user's authentication state throughout the application.
- **Zustand:** Manages client-side state, particularly search inputs and category filters.
- **TanStack Query:** Handles server data retrieved from Supabase, including tutoring sessions and student bookings. It also manages caching, loading states, errors, and data updates.
- **AsyncStorage:** Provides local persistence for selected application information so that certain data remains available after the application is restarted.
- **Supabase Storage:** Stores profile photo files so that uploaded images can be accessed across devices.

By separating these responsibilities, TutorHub maintains a clear distinction between authentication, client-side state, server-side data, and local persistence.

## Database and Backend

TutorHub uses **Supabase** as its backend service.

The database contains two main tables:

- **sessions** – Stores available tutoring sessions, including subject, tutor, category, schedule, location, and available seats.
- **bookings** – Stores students' tutoring bookings, including student ID, topic, check-in status, and booking date.

Row Level Security (RLS) policies are implemented on the bookings table to ensure that students can access and manage only their own bookings.

Database tables, policies, and starter data are maintained in:


## Schedule Conflict Rule

TutorHub checks whether a new tutoring session overlaps with any of the student's existing bookings.

Two sessions are considered conflicting when:

- They occur on the same day.
- Their scheduled time intervals overlap.

Sessions that end at the exact time another session begins are not considered conflicting.

When a conflict is detected, the application displays a warning and provides the student with the option to proceed with the booking.

## Installation and Setup

### Prerequisites

Before running TutorHub, make sure the following tools are installed:

- Node.js LTS
- npm
- Visual Studio Code
- Expo Go or a compatible Android development build
- Git
- A Supabase account

### 1. Clone the Repository

```bash
git clone https://github.com/MelissaCalapuan/IT313_Calapuan_Melissa_TutorHub
```

### 2. Open the Project Folder

```bash
cd TutorHub
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Supabase project credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=https://supabase.com/dashboard/project/joxhdjkhcgbxiscyxhha

### 5. Start the Application

Run the following command:

```bash
npx expo start
```

Open the application using Expo Go on an Android device or a compatible development build.

## Demo Account

**Email:** melissamcalapuan@gmail.com 
**Password:** calapuan12345

This is only a test account for demonstration purposes.

## Testing

TutorHub uses Jest and React Native Testing Library to verify application functionality.

Run the automated tests:

```bash
npm test
```

Run the TypeScript check:

```bash
npx tsc --noEmit
```

The project includes 8 automated tests covering
important application components and functions.

## Debugging and Problem Solving

**1. Reproduce – How the problem occurred**

The problem occurred when I tried to connect Supabase to the TutorHub mobile application. Although I had already created a Supabase project, the application could not properly communicate with the Supabase backend. Because of this, the app could not successfully retrieve or manage the data needed for its features.

**2. Locate – How the source of the problem was identified**

I checked the Supabase configuration in the project, including the Supabase URL, API key, client setup, and environment variables. I also reviewed the files responsible for initializing Supabase and connecting the application to the backend. This helped me identify that the issue was related to the connection configuration.

**3. Explain – Why the problem happened**

The problem happened because the Supabase connection was not properly configured in the actual application. The app needed the correct Supabase project URL and API key, as well as a properly initialized Supabase client, before it could communicate with the backend.

**4. Fix – What solution was applied and how it was tested**

I corrected the Supabase configuration by checking the project URL and API key, setting up the Supabase client, and making sure the application imported and used the correct client instance. After applying the changes, I ran the application again and tested the connection by checking whether the app could communicate with Supabase and access the required backend data.

This debugging process helped me understand the importance of correctly configuring the backend connection before integrating database-related features into a mobile application.

## Application Screenshots

### Login Screen
![Login Screen](screenshots/login.png)

### Sessions Screen
![Sessions Screen](screenshots/sessions.png)

### My Bookings Screen
![My Bookings Screen](screenshots/my-bookings.png)

### Profile Screen
![Profile Screen](screenshots/profile.png)

## Android Application Build

**APK screenshot link:** https://drive.google.com/file/d/1-RWbSUz-4JWBe_J0-yXAdndERsp78iF3/view?usp=drivesdk

## Learning Outcomes

Developing TutorHub helped me learn a lot about building a mobile application. Throughout this project, I learned how to use React Native and TypeScript to create an app and how to connect different screens using navigation. I also learned how to manage app data, connect Supabase to the application, and add features like login, registration, and booking sessions.

I also gained experience in fixing errors, testing app features, and making sure everything works properly. There were times when I faced problems, especially when connecting the app to Supabase, but I learned how to find the cause and work on a solution.

Aside from coding, I learned how important it is to plan, stay patient, and keep trying when something does not work. This project helped me improve my skills and gave me a better understanding of how a mobile application is developed from start to finish. It also made me more confident in creating applications and solving problems on my own.

## Project Information

| Information | Details |
|---|---|
| Project Name | TutorHub |
| Course | IT 313 – Mobile Programming |
| University | University of Science and Technology of Southern Philippines |
| Campus | Villanueva Campus |
| Instructor | Jomar C. Llevado, MIT |
| Development Platform | React Native with Expo |
| Programming Language | TypeScript |
| Backend | Supabase |

## Repository

**GitHub Repository:** https://github.com/MelissaCalapuan/IT313_Calapuan_Melissa_TutorHub

---

**TutorHub — Connecting Students Through Peer Learning.**
