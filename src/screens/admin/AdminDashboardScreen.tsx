import React, { useMemo } from 'react';
import {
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
import {
  AdminTabParamList,
  RootStackParamList,
} from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatGrid } from '../../components/StatGrid';
import { StatusBadge } from '../../components/StatusBadge';
import { ProgressBar } from '../../components/ProgressBar';
import { RoleActionRow } from '../../components/RoleActionRow';

type AdminDashNav = CompositeNavigationProp<
  BottomTabNavigationProp<AdminTabParamList, 'AdminDashboardTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const AdminDashboardScreen: React.FC = () => {
  const navigation = useNavigation<AdminDashNav>();
  const {
    currentAccount,
    students,
    instructors,
    courses,
    enrollments,
    auditLogs,
    certificateRecords,
  } = useAppState();

  const totalLessons = useMemo(
    () => courses.reduce((acc, c) => acc + c.lessons.length, 0),
    [courses]
  );

  const pendingApprovals = useMemo(
    () => courses.filter((c) => c.status === 'Pending Approval').length,
    [courses]
  );

  const pendingStudents = useMemo(
    () => students.filter((s) => s.status === 'Pending').length,
    [students]
  );

  const pendingCerts = useMemo(
    () =>
      certificateRecords.filter((c) => c.status === 'Pending Approval').length,
    [certificateRecords]
  );

  const activeEnrollments = useMemo(
    () => enrollments.filter((e) => e.status === 'Active').length,
    [enrollments]
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader showBrand />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerBlock}>
          <StatusBadge label="ADMINISTRATOR WORKSPACE" tone="gold" />
          <Text style={styles.title}>
            Welcome, {currentAccount?.displayName ?? 'Helena'}
          </Text>
          <Text style={styles.subtitle}>
            School operations, account governance, curriculum approvals &
            analytics.
          </Text>
        </View>

        {/* Overview Summary Cards */}
        <View style={styles.section}>
          <StatGrid
            items={[
              {
                id: 'students',
                label: 'Total Students',
                value: students.length,
                hint: `${pendingStudents} pending request`,
                accent: 'burgundy',
                onPress: () => navigation.navigate('ManageStudentsTab'),
              },
              {
                id: 'instructors',
                label: 'Instructors',
                value: instructors.length,
                hint: 'Active faculty',
                accent: 'charcoal',
                onPress: () => navigation.navigate('ManageInstructors'),
              },
              {
                id: 'courses',
                label: 'Courses / Lessons',
                value: `${courses.length} / ${totalLessons}`,
                hint: `${pendingApprovals} awaiting approval`,
                accent: 'gold',
                onPress: () => navigation.navigate('ManageAllCoursesTab'),
              },
              {
                id: 'enrollments',
                label: 'Active Enrollments',
                value: activeEnrollments,
                hint: `${enrollments.length} total records`,
                accent: 'success',
                onPress: () => navigation.navigate('Enrollments'),
              },
            ]}
          />
        </View>

        {/* Pending Approvals & Requests Alert */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pending Reviews</Text>
          <RoleActionRow
            icon="checkmark-done-circle-outline"
            title="Course Publication Approvals"
            subtitle="Review instructor-submitted courses before student release"
            badgeText={pendingApprovals > 0 ? `${pendingApprovals} pending` : 'Clear'}
            tone="gold"
            onPress={() => navigation.navigate('CourseApprovals')}
          />
          <RoleActionRow
            icon="ribbon-outline"
            title="Certificate Issuance Queue"
            subtitle="Approve, verify, or revoke student completion diplomas"
            badgeText={pendingCerts > 0 ? `${pendingCerts} review` : undefined}
            tone="success"
            onPress={() =>
              navigation.navigate('AcademicReports', {
                initialTab: 'certificates',
              })
            }
          />
        </View>

        {/* Overall Completion & Performance Snapshot */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>School Performance Snapshot</Text>
          <View style={[styles.snapshotCard, Shadows.subtle]}>
            <View style={styles.snapRow}>
              <View style={styles.snapTop}>
                <Text style={styles.snapLabel}>Average Course Completion</Text>
                <Text style={styles.snapVal}>68%</Text>
              </View>
              <ProgressBar progress={68} style={{ marginTop: 7 }} />
            </View>
            <View style={[styles.snapRow, styles.snapDivider]}>
              <View style={styles.snapTop}>
                <Text style={styles.snapLabel}>
                  Assessment Passing Compliance
                </Text>
                <Text style={styles.snapVal}>86%</Text>
              </View>
              <ProgressBar
                progress={86}
                color={Colors.successGreen}
                style={{ marginTop: 7 }}
              />
            </View>
          </View>
        </View>

        {/* Administration Modules */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Administration Modules</Text>
          <RoleActionRow
            icon="school-outline"
            title="Instructor Accounts"
            subtitle="Create lecturer credentials & assign courses"
            onPress={() => navigation.navigate('ManageInstructors')}
          />
          <RoleActionRow
            icon="people-circle-outline"
            title="Enrollment Management"
            subtitle="Enroll, approve, transfer, or remove student seats"
            tone="neutral"
            onPress={() => navigation.navigate('Enrollments')}
          />
          <RoleActionRow
            icon="stats-chart-outline"
            title="Academic Monitoring, Certificates & Reports"
            subtitle="Grading metrics, attendance, diplomas & analytics"
            tone="gold"
            onPress={() => navigation.navigate('AcademicReports')}
          />
          <RoleActionRow
            icon="megaphone-outline"
            title="Announcements & Notifications"
            subtitle="Broadcast notices to students, instructors, or courses"
            onPress={() => navigation.navigate('Announcements')}
          />
          <RoleActionRow
            icon="shield-checkmark-outline"
            title="Platform Settings & Security"
            subtitle="Branding, role permissions matrix, policies & audit logs"
            tone="neutral"
            onPress={() => navigation.navigate('AdminSettings')}
          />
        </View>

        {/* Recent Platform Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Platform Activity</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('AdminSettings')}
            >
              <Text style={styles.linkText}>Audit logs</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.activityCard, Shadows.subtle]}>
            {auditLogs.slice(0, 4).map((log, idx) => (
              <View
                key={log.id}
                style={[
                  styles.logRow,
                  idx > 0 && {
                    borderTopWidth: 1,
                    borderTopColor: Colors.border,
                  },
                ]}
              >
                <View style={styles.logTop}>
                  <Text style={styles.logActor}>{log.actor}</Text>
                  <Text style={styles.logTime}>{log.timestamp}</Text>
                </View>
                <Text style={styles.logDetail}>
                  {log.action} · {log.target}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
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
  headerBlock: {
    marginTop: 4,
  },
  title: {
    fontFamily: Fonts.serifBold,
    fontSize: 27,
    color: Colors.charcoal,
    marginTop: 8,
  },
  subtitle: {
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
  snapshotCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  snapRow: {
    paddingVertical: 4,
  },
  snapDivider: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  snapTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  snapLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.charcoal,
  },
  snapVal: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.burgundy,
  },
  activityCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  logRow: {
    paddingVertical: 11,
  },
  logTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  logActor: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.charcoal,
  },
  logTime: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
  },
  logDetail: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
