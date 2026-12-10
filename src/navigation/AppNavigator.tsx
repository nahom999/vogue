import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import {
  AdminTabParamList,
  InstructorTabParamList,
  MainTabParamList,
  RootStackParamList,
} from './types';
import { Colors, Fonts } from '../theme/tokens';
import { useAppState } from '../context/AppContext';

import { LoginScreen } from '../screens/LoginScreen';

// Student Screens (Preserved)
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { ExploreScreen } from '../screens/ExploreScreen';
import { CourseDetailsScreen } from '../screens/CourseDetailsScreen';
import { LessonPlayerScreen } from '../screens/LessonPlayerScreen';
import { AssignmentScreen } from '../screens/AssignmentScreen';
import { QuizScreen } from '../screens/QuizScreen';
import { MyLearningScreen } from '../screens/MyLearningScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { AchievementsScreen } from '../screens/AchievementsScreen';
import { PortfolioScreen } from '../screens/PortfolioScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';

// Instructor Screens
import { InstructorDashboardScreen } from '../screens/instructor/InstructorDashboardScreen';
import { InstructorCoursesScreen } from '../screens/instructor/InstructorCoursesScreen';
import { ManageCourseScreen } from '../screens/instructor/ManageCourseScreen';
import { ManageLessonsScreen } from '../screens/instructor/ManageLessonsScreen';
import { AssignmentsInboxScreen } from '../screens/instructor/AssignmentsInboxScreen';
import { GradeSubmissionScreen } from '../screens/instructor/GradeSubmissionScreen';
import { ManageQuizScreen } from '../screens/instructor/ManageQuizScreen';
import { CourseStudentsScreen } from '../screens/instructor/CourseStudentsScreen';
import { AttendanceScreen } from '../screens/instructor/AttendanceScreen';
import { InstructorProfileScreen } from '../screens/instructor/InstructorProfileScreen';

// Administrator Screens
import { AdminDashboardScreen } from '../screens/admin/AdminDashboardScreen';
import { ManageStudentsScreen } from '../screens/admin/ManageStudentsScreen';
import { CreateStudentScreen } from '../screens/admin/CreateStudentScreen';
import { ManageInstructorsScreen } from '../screens/admin/ManageInstructorsScreen';
import { CreateInstructorScreen } from '../screens/admin/CreateInstructorScreen';
import { ManageAllCoursesScreen } from '../screens/admin/ManageAllCoursesScreen';
import { CourseApprovalsScreen } from '../screens/admin/CourseApprovalsScreen';
import { EnrollmentsScreen } from '../screens/admin/EnrollmentsScreen';
import { AcademicReportsScreen } from '../screens/admin/AcademicReportsScreen';
import { AnnouncementsScreen } from '../screens/admin/AnnouncementsScreen';
import { AdminSettingsScreen } from '../screens/admin/AdminSettingsScreen';
import { AdminProfileScreen } from '../screens/admin/AdminProfileScreen';

const StudentTab = createBottomTabNavigator<MainTabParamList>();
const InstructorTab = createBottomTabNavigator<InstructorTabParamList>();
const AdminTab = createBottomTabNavigator<AdminTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const VogueNavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: Colors.warmIvory,
    card: Colors.surface,
    text: Colors.charcoal,
    border: Colors.border,
    primary: Colors.burgundy,
  },
};

const sharedTabScreenOptions = {
  headerShown: false,
  tabBarActiveTintColor: Colors.burgundy,
  tabBarInactiveTintColor: Colors.textMuted,
};

const MainTabs: React.FC = () => (
  <StudentTab.Navigator
    screenOptions={({ route }) => ({
      ...sharedTabScreenOptions,
      tabBarStyle: styles.tabBar,
      tabBarLabelStyle: styles.tabLabel,
      tabBarItemStyle: styles.tabItem,
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';
        if (route.name === 'HomeTab') {
          iconName = focused ? 'home' : 'home-outline';
        } else if (route.name === 'ExploreTab') {
          iconName = focused ? 'compass' : 'compass-outline';
        } else if (route.name === 'LearningTab') {
          iconName = focused ? 'book' : 'book-outline';
        } else if (route.name === 'ProfileTab') {
          iconName = focused ? 'person' : 'person-outline';
        }
        return <Ionicons name={iconName} size={size ?? 22} color={color} />;
      },
    })}
  >
    <StudentTab.Screen
      name="HomeTab"
      component={HomeScreen}
      options={{ tabBarLabel: 'Home' }}
    />
    <StudentTab.Screen
      name="ExploreTab"
      component={ExploreScreen}
      options={{ tabBarLabel: 'Explore' }}
    />
    <StudentTab.Screen
      name="LearningTab"
      component={MyLearningScreen}
      options={{ tabBarLabel: 'Learning' }}
    />
    <StudentTab.Screen
      name="ProfileTab"
      component={ProfileScreen}
      options={{ tabBarLabel: 'Profile' }}
    />
  </StudentTab.Navigator>
);

const InstructorTabs: React.FC = () => (
  <InstructorTab.Navigator
    screenOptions={({ route }) => ({
      ...sharedTabScreenOptions,
      tabBarStyle: styles.tabBar,
      tabBarLabelStyle: styles.tabLabel,
      tabBarItemStyle: styles.tabItem,
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: keyof typeof Ionicons.glyphMap = 'grid-outline';
        if (route.name === 'InstructorDashboardTab') {
          iconName = focused ? 'grid' : 'grid-outline';
        } else if (route.name === 'InstructorCoursesTab') {
          iconName = focused ? 'book' : 'book-outline';
        } else if (route.name === 'AssignmentsInboxTab') {
          iconName = focused ? 'clipboard' : 'clipboard-outline';
        } else if (route.name === 'InstructorProfileTab') {
          iconName = focused ? 'person' : 'person-outline';
        }
        return <Ionicons name={iconName} size={size ?? 22} color={color} />;
      },
    })}
  >
    <InstructorTab.Screen
      name="InstructorDashboardTab"
      component={InstructorDashboardScreen}
      options={{ tabBarLabel: 'Dashboard' }}
    />
    <InstructorTab.Screen
      name="InstructorCoursesTab"
      component={InstructorCoursesScreen}
      options={{ tabBarLabel: 'Courses' }}
    />
    <InstructorTab.Screen
      name="AssignmentsInboxTab"
      component={AssignmentsInboxScreen}
      options={{ tabBarLabel: 'Inbox' }}
    />
    <InstructorTab.Screen
      name="InstructorProfileTab"
      component={InstructorProfileScreen}
      options={{ tabBarLabel: 'Profile' }}
    />
  </InstructorTab.Navigator>
);

const AdminTabs: React.FC = () => (
  <AdminTab.Navigator
    screenOptions={({ route }) => ({
      ...sharedTabScreenOptions,
      tabBarStyle: styles.tabBar,
      tabBarLabelStyle: styles.tabLabel,
      tabBarItemStyle: styles.tabItem,
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: keyof typeof Ionicons.glyphMap = 'stats-chart-outline';
        if (route.name === 'AdminDashboardTab') {
          iconName = focused ? 'grid' : 'grid-outline';
        } else if (route.name === 'ManageStudentsTab') {
          iconName = focused ? 'people' : 'people-outline';
        } else if (route.name === 'ManageAllCoursesTab') {
          iconName = focused ? 'layers' : 'layers-outline';
        } else if (route.name === 'AdminProfileTab') {
          iconName = focused ? 'shield-checkmark' : 'shield-checkmark-outline';
        }
        return <Ionicons name={iconName} size={size ?? 22} color={color} />;
      },
    })}
  >
    <AdminTab.Screen
      name="AdminDashboardTab"
      component={AdminDashboardScreen}
      options={{ tabBarLabel: 'Overview' }}
    />
    <AdminTab.Screen
      name="ManageStudentsTab"
      component={ManageStudentsScreen}
      options={{ tabBarLabel: 'Students' }}
    />
    <AdminTab.Screen
      name="ManageAllCoursesTab"
      component={ManageAllCoursesScreen}
      options={{ tabBarLabel: 'Courses' }}
    />
    <AdminTab.Screen
      name="AdminProfileTab"
      component={AdminProfileScreen}
      options={{ tabBarLabel: 'Profile' }}
    />
  </AdminTab.Navigator>
);

export const AppNavigator: React.FC = () => {
  const { currentRole } = useAppState();

  return (
    <NavigationContainer theme={VogueNavTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: Colors.warmIvory },
        }}
      >
        {currentRole === null ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : currentRole === 'STUDENT' ? (
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="CourseDetails" component={CourseDetailsScreen} />
            <Stack.Screen name="LessonPlayer" component={LessonPlayerScreen} />
            <Stack.Screen name="Assignment" component={AssignmentScreen} />
            <Stack.Screen name="Quiz" component={QuizScreen} />
            <Stack.Screen name="Achievements" component={AchievementsScreen} />
            <Stack.Screen name="Portfolio" component={PortfolioScreen} />
            <Stack.Screen name="Notifications" component={NotificationsScreen} />
          </>
        ) : currentRole === 'INSTRUCTOR' ? (
          <>
            <Stack.Screen name="InstructorTabs" component={InstructorTabs} />
            <Stack.Screen name="ManageCourse" component={ManageCourseScreen} />
            <Stack.Screen name="ManageLessons" component={ManageLessonsScreen} />
            <Stack.Screen
              name="GradeSubmission"
              component={GradeSubmissionScreen}
            />
            <Stack.Screen name="ManageQuiz" component={ManageQuizScreen} />
            <Stack.Screen
              name="CourseStudents"
              component={CourseStudentsScreen}
            />
            <Stack.Screen name="Attendance" component={AttendanceScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="AdminTabs" component={AdminTabs} />
            <Stack.Screen name="CreateStudent" component={CreateStudentScreen} />
            <Stack.Screen
              name="ManageInstructors"
              component={ManageInstructorsScreen}
            />
            <Stack.Screen
              name="CreateInstructor"
              component={CreateInstructorScreen}
            />
            <Stack.Screen
              name="CourseApprovals"
              component={CourseApprovalsScreen}
            />
            <Stack.Screen name="Enrollments" component={EnrollmentsScreen} />
            <Stack.Screen
              name="AcademicReports"
              component={AcademicReportsScreen}
            />
            <Stack.Screen name="Announcements" component={AnnouncementsScreen} />
            <Stack.Screen name="AdminSettings" component={AdminSettingsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    height: Platform.OS === 'ios' ? 84 : 66,
    paddingTop: 6,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
  },
  tabLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.2,
  },
  tabItem: {
    minHeight: 44,
  },
});
