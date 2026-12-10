import React, { useMemo, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import {
  InstructorTabParamList,
  RootStackParamList,
} from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatGrid } from '../../components/StatGrid';
import { StatusBadge } from '../../components/StatusBadge';
import { ProgressBar } from '../../components/ProgressBar';
import { RoleActionRow } from '../../components/RoleActionRow';

type InstructorDashNav = CompositeNavigationProp<
  BottomTabNavigationProp<InstructorTabParamList, 'InstructorDashboardTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const InstructorDashboardScreen: React.FC = () => {
  const navigation = useNavigation<InstructorDashNav>();
  const {
    currentAccount,
    courses,
    students,
    submissions,
    classSessions,
  } = useAppState();

  const [alertsModalOpen, setAlertsModalOpen] = useState(false);

  const instructorName = currentAccount?.displayName ?? 'Abeba';
  const assignedCourses = useMemo(
    () =>
      courses.filter(
        (c) =>
          c.instructor.name === instructorName ||
          c.instructor.id === 'inst-amara'
      ),
    [courses, instructorName]
  );

  const publishedLessonsCount = useMemo(
    () =>
      assignedCourses.reduce(
        (acc, c) => acc + c.lessons.filter((l) => l.published !== false).length,
        0
      ),
    [assignedCourses]
  );

  const pendingSubmissions = useMemo(
    () => submissions.filter((s) => s.status === 'Needs Grading'),
    [submissions]
  );

  const enrolledStudentCount = useMemo(() => {
    const ids = new Set(assignedCourses.map((c) => c.id));
    return students.filter((s) =>
      s.enrolledCourseIds.some((cid) => ids.has(cid))
    ).length;
  }, [assignedCourses, students]);

  const instructorAlerts = [
    {
      id: 'ia-1',
      title: `${pendingSubmissions.length} submissions awaiting grading`,
      detail: 'Pattern Making 101 · Basic bodice block critiqued due Fri',
      time: 'Now',
      onPress: () => {
        setAlertsModalOpen(false);
        navigation.navigate('AssignmentsInboxTab');
      },
    },
    {
      id: 'ia-2',
      title: 'Student Question in Lesson 2',
      detail: 'Nahom M. asked about truing side seams after waist dart folding.',
      time: '5h ago',
      onPress: () => {
        setAlertsModalOpen(false);
        navigation.navigate('CourseStudents', {
          courseId: 'course-pattern-101',
        });
      },
    },
    {
      id: 'ia-3',
      title: 'Upcoming Studio Critique Session',
      detail: `${classSessions[0]?.title ?? 'Bodice Fitting'} · ${classSessions[0]?.date ?? 'Thu'}`,
      time: 'Tomorrow',
      onPress: () => {
        setAlertsModalOpen(false);
        navigation.navigate('Attendance', { courseId: 'course-pattern-101' });
      },
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        showBrand
        rightAction={
          <TouchableOpacity
            onPress={() => setAlertsModalOpen(true)}
            style={styles.bellButton}
            accessibilityRole="button"
            accessibilityLabel="Instructor notifications"
          >
            <Ionicons
              name="notifications-outline"
              size={21}
              color={Colors.charcoal}
            />
            {pendingSubmissions.length > 0 ? (
              <View style={styles.badgeDot}>
                <Text style={styles.badgeCount}>
                  {pendingSubmissions.length}
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.greetingBlock}>
          <View style={styles.roleTagRow}>
            <StatusBadge label="INSTRUCTOR WORKSPACE" tone="burgundy" />
          </View>
          <Text style={styles.greetingTitle}>Welcome, {instructorName}</Text>
          <Text style={styles.greetingSub}>
            Manage your assigned VOGUE courses, studio critiques, and student
            progress.
          </Text>
        </View>

        {/* Summary Cards */}
        <View style={styles.section}>
          <StatGrid
            items={[
              {
                id: 'courses',
                label: 'Assigned Courses',
                value: assignedCourses.length,
                hint: 'Tap to manage',
                accent: 'charcoal',
                onPress: () => navigation.navigate('InstructorCoursesTab'),
              },
              {
                id: 'students',
                label: 'Enrolled Students',
                value: enrolledStudentCount,
                hint: 'View class roster',
                accent: 'burgundy',
                onPress: () => navigation.navigate('CourseStudents'),
              },
              {
                id: 'lessons',
                label: 'Published Lessons',
                value: publishedLessonsCount,
                hint: 'Across your courses',
                accent: 'success',
                onPress: () =>
                  navigation.navigate('ManageLessons', {
                    courseId: assignedCourses[0]?.id ?? 'course-pattern-101',
                  }),
              },
              {
                id: 'grading',
                label: 'Pending Grading',
                value: pendingSubmissions.length,
                hint: 'Awaiting feedback',
                accent: 'gold',
                onPress: () => navigation.navigate('AssignmentsInboxTab'),
              },
            ]}
          />
        </View>

        {/* Recent Student Submissions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Submissions</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('AssignmentsInboxTab')}
            >
              <Text style={styles.linkText}>Open inbox</Text>
            </TouchableOpacity>
          </View>

          {submissions.slice(0, 2).map((sub) => (
            <TouchableOpacity
              key={sub.id}
              activeOpacity={0.88}
              onPress={() =>
                navigation.navigate('GradeSubmission', { submissionId: sub.id })
              }
              style={[styles.submissionCard, Shadows.subtle]}
            >
              <View style={styles.subTop}>
                <StatusBadge
                  label={sub.status}
                  tone={
                    sub.status === 'Approved'
                      ? 'success'
                      : sub.status === 'Needs Grading'
                      ? 'burgundy'
                      : 'gold'
                  }
                />
                <Text style={styles.subTime}>
                  {sub.isLate ? 'Late · ' : ''}
                  {sub.submittedAt}
                </Text>
              </View>
              <Text style={styles.subTitle}>
                {sub.studentName} — {sub.assignmentTitle}
              </Text>
              <Text style={styles.subMeta}>
                {sub.courseTitle} · {sub.attachmentName}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Upcoming Classes & Deadlines */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Scheduled Classes</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Attendance')}
            >
              <Text style={styles.linkText}>Attendance</Text>
            </TouchableOpacity>
          </View>

          {classSessions.slice(0, 2).map((sess) => (
            <TouchableOpacity
              key={sess.id}
              activeOpacity={0.88}
              onPress={() =>
                navigation.navigate('Attendance', { courseId: sess.courseId })
              }
              style={[styles.sessionCard, Shadows.subtle]}
            >
              <View style={styles.sessionDatePill}>
                <Text style={styles.sessionDateText}>{sess.date}</Text>
              </View>
              <View style={styles.sessionInfo}>
                <Text style={styles.sessionTitle}>{sess.title}</Text>
                <Text style={styles.sessionSub}>
                  {sess.time} · {sess.room}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={Colors.textMuted}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Course Progress Snapshot */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Progress Snapshot</Text>
          <View style={[styles.snapshotCard, Shadows.subtle]}>
            {assignedCourses.slice(0, 3).map((course, idx) => {
              const pct = idx === 0 ? 72 : idx === 1 ? 88 : 56;
              return (
                <View
                  key={course.id}
                  style={[
                    styles.snapshotRow,
                    idx > 0 && styles.snapshotDivider,
                  ]}
                >
                  <View style={styles.snapshotTop}>
                    <Text style={styles.snapshotTitle}>{course.title}</Text>
                    <Text style={styles.snapshotPct}>{pct}% avg</Text>
                  </View>
                  <ProgressBar progress={pct} style={{ marginTop: 8 }} />
                </View>
              );
            })}
          </View>
        </View>

        {/* Quick Teaching Tools */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Teaching & Academic Tools</Text>
          <RoleActionRow
            icon="add-circle-outline"
            title="Create or Edit Course"
            subtitle="Draft new syllabus, upload cover, or submit for approval"
            onPress={() => navigation.navigate('ManageCourse')}
          />
          <RoleActionRow
            icon="document-text-outline"
            title="Quizzes & Assessments"
            subtitle="Manage questions, passing scores & review student attempts"
            tone="gold"
            onPress={() => navigation.navigate('ManageQuiz')}
          />
          <RoleActionRow
            icon="people-outline"
            title="Student Roster & Portfolios"
            subtitle="Inspect progress, flag support needs & recommend certificates"
            tone="success"
            onPress={() => navigation.navigate('CourseStudents')}
          />
        </View>
      </ScrollView>

      {/* Instructor Alerts Modal */}
      <Modal
        visible={alertsModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setAlertsModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Faculty Notifications</Text>
              <TouchableOpacity
                onPress={() => setAlertsModalOpen(false)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>
            {instructorAlerts.map((alert) => (
              <TouchableOpacity
                key={alert.id}
                onPress={alert.onPress}
                style={styles.alertItem}
              >
                <View style={styles.alertTop}>
                  <Text style={styles.alertTitle}>{alert.title}</Text>
                  <Text style={styles.alertTime}>{alert.time}</Text>
                </View>
                <Text style={styles.alertDetail}>{alert.detail}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.warmIvory,
  },
  scrollContent: {
    paddingHorizontal: Layout.screenMargin,
    paddingBottom: 32,
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: Colors.burgundy,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeCount: {
    fontFamily: Fonts.sansBold,
    fontSize: 10,
    color: Colors.warmIvory,
  },
  greetingBlock: {
    marginTop: 4,
  },
  roleTagRow: {
    marginBottom: 8,
  },
  greetingTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 28,
    color: Colors.charcoal,
  },
  greetingSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textMuted,
    marginTop: 4,
  },
  section: {
    marginTop: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 20,
    color: Colors.charcoal,
    marginBottom: 10,
  },
  linkText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.burgundy,
    marginBottom: 10,
  },
  submissionCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  subTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subTime: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11.5,
    color: Colors.textMuted,
  },
  subTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    color: Colors.charcoal,
    marginTop: 8,
  },
  subMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 3,
  },
  sessionCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sessionDatePill: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: Colors.softBlush,
  },
  sessionDateText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11.5,
    color: Colors.burgundy,
  },
  sessionInfo: {
    flex: 1,
    marginHorizontal: 12,
  },
  sessionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15,
    color: Colors.charcoal,
  },
  sessionSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  snapshotCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  snapshotRow: {
    paddingVertical: 8,
  },
  snapshotDivider: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 6,
    paddingTop: 12,
  },
  snapshotTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  snapshotTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15,
    color: Colors.charcoal,
    flex: 1,
    paddingRight: 8,
  },
  snapshotPct: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.burgundy,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlayDark,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 32,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 21,
    color: Colors.charcoal,
  },
  closeBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertItem: {
    backgroundColor: Colors.warmIvory,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  alertTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alertTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15.5,
    color: Colors.charcoal,
    flex: 1,
    paddingRight: 8,
  },
  alertTime: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11.5,
    color: Colors.burgundy,
  },
  alertDetail: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 4,
  },
});
