# VOGUE – Fashion Education & E-Learning Platform

**VOGUE** is an Android-focused fashion education and e-learning application designed to provide a structured digital learning environment for students, instructors, and administrators.

The application brings student learning, instructor course management, and academic administration together in one mobile platform.

## Project Overview

VOGUE is being developed as a role-based educational platform with three primary user workspaces:

- **Student**
- **Instructor**
- **Administrator**

Each role has its own dashboard, navigation structure, and dedicated features based on its responsibilities.

The project is currently at the frontend UI and navigation prototype stage. The next development phase focuses on backend services, database integration, and real application functionality.

## Main Features

### 1. Student Workspace

Students have access to a dedicated learning environment.

Features include:

- Student dashboard and home screen
- Course exploration
- Course details
- Learning materials and lesson player
- Assignments and quizzes
- Learning portfolio
- Profile and achievements
- Learning progress interface

### 2. Instructor Workspace

Instructors have a dedicated environment for managing their teaching activities.

Features include:

- Instructor dashboard
- Course management
- Lesson management
- Student management
- Student attendance interface
- Assignment management
- Quiz management
- Grading interface
- Instructor profile

### 3. Administrator Workspace

Administrators have access to academic and platform management interfaces.

Features include:

- Administrator dashboard
- Student management
- Instructor management
- Student registration interface
- Instructor creation interface
- Course management
- Course approval interface
- Enrollment management
- Academic reports
- Announcements
- Administrator profile and settings

## Application Architecture

The application follows a modular architecture with separate navigation, state management, data, components, and screen layers.

### Core Application Structure

- **App.tsx:** Application entry point.
- **AppContext.tsx:** Shared application state and context.
- **AppNavigator.tsx:** Application navigation and role-based screen organization.
- **types/:** Shared TypeScript domain definitions.
- **data/:** Mock data used during frontend development.
- **components/:** Reusable UI components.
- **screens/:** Dedicated screens for different application roles.

### Architecture Principles

- Role-based application navigation.
- Shared application state.
- Modular screen organization.
- Reusable UI components.
- Centralized theme and design tokens.
- TypeScript-based application structure.

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application framework |
| Expo SDK 58 | Development and build environment |
| TypeScript | Application development |
| React Navigation | Screen navigation |
| Expo EAS Build | Android application builds |
| Git and GitHub | Source control and project backup |

## Project Structure

```text
vogue/
│
├── assets/
│
├── src/
│   ├── components/
│   │
│   ├── context/
│   │   └── AppContext.tsx
│   │
│   ├── data/
│   │   ├── mockData.ts
│   │   └── roleMockData.ts
│   │
│   ├── navigation/
│   │   ├── AppNavigator.tsx
│   │   └── types.ts
│   │
│   ├── screens/
│   │   ├── admin/
│   │   ├── instructor/
│   │   └── student/
│   │
│   └── types/
│
├── App.tsx
├── app.json
├── eas.json
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Android device or Android emulator
- Expo development environment

### Installation

Clone the repository:

```bash
git clone https://github.com/nahom999/vogue.git
```

Navigate to the project:

```bash
cd vogue
```

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npx expo start
```

Follow the Expo instructions to run the application on an Android device or emulator.

## Android Build

The project uses Expo Application Services (EAS) for Android builds.

To generate an internal preview APK:

```bash
npx eas-cli@latest build -p android --profile preview
```

The generated APK can be downloaded from the Expo dashboard and installed on compatible Android devices.

## Current Development Status

**Phase 1 – Frontend UI and Navigation**

- Student workspace UI
- Administrator workspace UI
- Instructor workspace UI
- Role-based navigation structure
- Shared application context
- Reusable components
- Mock data integration
- Android preview build configuration

**Phase 2 – Backend Development (Upcoming)**

- Backend architecture
- Database design and integration
- Authentication and authorization
- User and role management
- Course and lesson APIs
- Enrollment management
- Assignment submission and grading
- Quiz and examination functionality
- Attendance management
- Academic reporting

**Phase 3 – Testing and Production Release**

- Integration testing
- Role and permission testing
- Data validation
- Security testing
- Performance optimization
- Production Android release

## Development Approach

VOGUE is being developed incrementally, beginning with the mobile frontend and navigation before introducing backend services and persistent database functionality.

The current mock data is intended for frontend demonstration and development. It should not be treated as production user or academic data.

## Repository

GitHub: https://github.com/nahom999/vogue

## Project Vision

The long-term vision of VOGUE is to provide an integrated digital learning and academic management platform that connects students, instructors, and administrators through a single mobile application.

**VOGUE – Learn. Create. Inspire.**
