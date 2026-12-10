import { NavigatorScreenParams } from '@react-navigation/native';
import { CourseCategory } from '../types';

export type MainTabParamList = {
  HomeTab: undefined;
  ExploreTab: { initialCategory?: CourseCategory; initialQuery?: string } | undefined;
  LearningTab: undefined;
  ProfileTab: undefined;
};

export type InstructorTabParamList = {
  InstructorDashboardTab: undefined;
  InstructorCoursesTab: undefined;
  AssignmentsInboxTab: { courseId?: string } | undefined;
  InstructorProfileTab: undefined;
};

export type AdminTabParamList = {
  AdminDashboardTab: undefined;
  ManageStudentsTab: undefined;
  ManageAllCoursesTab: undefined;
  AdminProfileTab: undefined;
};

export type RootStackParamList = {
  // Unauthenticated
  Login: undefined;

  // Student Role Screens
  Welcome: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  CourseDetails: { courseId: string };
  LessonPlayer: { courseId: string; lessonId?: string };
  Assignment: { assignmentId?: string } | undefined;
  Quiz: { quizId?: string; courseId?: string } | undefined;
  Achievements: undefined;
  Portfolio: undefined;
  Notifications: undefined;

  // Instructor Role Screens
  InstructorTabs: NavigatorScreenParams<InstructorTabParamList> | undefined;
  ManageCourse: { courseId?: string } | undefined;
  ManageLessons: { courseId: string };
  GradeSubmission: { submissionId: string };
  ManageQuiz: { courseId?: string; quizId?: string } | undefined;
  CourseStudents: { courseId?: string } | undefined;
  Attendance: { courseId?: string } | undefined;

  // Administrator Role Screens
  AdminTabs: NavigatorScreenParams<AdminTabParamList> | undefined;
  CreateStudent: undefined;
  ManageInstructors: undefined;
  CreateInstructor: undefined;
  CourseApprovals: undefined;
  Enrollments: { courseId?: string } | undefined;
  AcademicReports: { initialTab?: 'academic' | 'certificates' | 'reports' } | undefined;
  Announcements: undefined;
  AdminSettings: undefined;
};
