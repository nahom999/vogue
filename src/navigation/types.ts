import { NavigatorScreenParams } from '@react-navigation/native';
import { CourseCategory } from '../types';

export type MainTabParamList = {
  HomeTab: undefined;
  ExploreTab: { initialCategory?: CourseCategory; initialQuery?: string } | undefined;
  LearningTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Welcome: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  CourseDetails: { courseId: string };
  LessonPlayer: { courseId: string; lessonId?: string };
  Assignment: { assignmentId?: string } | undefined;
  Quiz: { quizId?: string; courseId?: string } | undefined;
  Achievements: undefined;
  Portfolio: undefined;
  Notifications: undefined;
};
