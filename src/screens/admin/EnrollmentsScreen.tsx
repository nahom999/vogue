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
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Enrollments'>;

export const EnrollmentsScreen: React.FC<Props> = ({ route, navigation }) => {
  const {
    enrollments,
    courses,
    students,
    addEnrollment,
    updateEnrollmentStatus,
    removeEnrollment,
  } = useAppState();

  const [courseFilter, setCourseFilter] = useState<string>(
    route.params?.courseId ?? 'ALL'
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [pickStudentId, setPickStudentId] = useState(
    students[0]?.id ?? 'stu-nahom'
  );
  const [pickCourseId, setPickCourseId] = useState(
    courses[0]?.id ?? 'course-pattern-101'
  );
  const [notice, setNotice] = useState<string | null>(null);

  const visibleEnrollments = useMemo(() => {
    if (courseFilter === 'ALL') return enrollments;
    return enrollments.filter((e) => e.courseId === courseFilter);
  }, [courseFilter, enrollments]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Enrollments"
        subtitle={`${enrollments.length} Active & Pending Seats`}
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            onPress={() => setModalOpen(true)}
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="Enroll student"
          >
            <Ionicons name="add" size={22} color={Colors.warmIvory} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {notice ? (
          <View style={styles.noticeBanner}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={Colors.successGreen}
            />
            <Text style={styles.noticeText}>{notice}</Text>
          </View>
        ) : null}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 14 }}
        >
          <TouchableOpacity
            onPress={() => setCourseFilter('ALL')}
            style={[styles.chip, courseFilter === 'ALL' && styles.chipActive]}
          >
            <Text
              style={[
                styles.chipText,
                courseFilter === 'ALL' && styles.chipTextActive,
              ]}
            >
              All Courses
            </Text>
          </TouchableOpacity>
          {courses.slice(0, 5).map((c) => {
            const active = courseFilter === c.id;
            return (
              <TouchableOpacity
                key={c.id}
                onPress={() => setCourseFilter(c.id)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {c.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={{ marginBottom: 14 }}>
          <PillButton
            label="Manually Enroll Student (Demo)"
            compact
            onPress={() => setModalOpen(true)}
          />
        </View>

        {visibleEnrollments.map((enr) => (
          <View key={enr.id} style={[styles.card, Shadows.subtle]}>
            <View style={styles.cardTop}>
              <View style={{ flex: 1 }}>
                <Text style={styles.stuName}>{enr.studentName}</Text>
                <Text style={styles.courseTitle}>{enr.courseTitle}</Text>
                <Text style={styles.meta}>
                  Enrolled {enr.enrolledAt} · {enr.progressPercent}% progress
                </Text>
              </View>
              <StatusBadge
                label={enr.status}
                tone={
                  enr.status === 'Completed'
                    ? 'success'
                    : enr.status === 'Pending'
                    ? 'gold'
                    : 'blush'
                }
              />
            </View>

            <View style={styles.actionsRow}>
              {enr.status === 'Pending' ? (
                <TouchableOpacity
                  onPress={() => {
                    updateEnrollmentStatus(enr.id, 'Active');
                    setNotice(`Demo approved: ${enr.studentName} seat active.`);
                  }}
                  style={styles.approveBtn}
                >
                  <Text style={styles.approveText}>Approve Seat</Text>
                </TouchableOpacity>
              ) : null}
              <TouchableOpacity
                onPress={() => {
                  updateEnrollmentStatus(
                    enr.id,
                    enr.status === 'Completed' ? 'Active' : 'Completed'
                  );
                  setNotice(
                    `Demo updated: ${enr.studentName} enrollment status changed.`
                  );
                }}
                style={styles.secondaryBtn}
              >
                <Text style={styles.secondaryText}>
                  {enr.status === 'Completed' ? 'Reopen' : 'Mark Completed'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  removeEnrollment(enr.id);
                  setNotice(
                    `Demo removed: ${enr.studentName} removed from ${enr.courseTitle}.`
                  );
                }}
                style={styles.removeBtn}
              >
                <Text style={styles.removeText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Manual Enrollment Modal */}
      <Modal
        visible={modalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Manual Enrollment</Text>
                <TouchableOpacity
                  onPress={() => setModalOpen(false)}
                  style={styles.closeBtn}
                >
                  <Ionicons name="close" size={22} color={Colors.charcoal} />
                </TouchableOpacity>
              </View>

              <Text style={styles.fieldLabel}>Select Student</Text>
              <View style={styles.wrapList}>
                {students.map((s) => (
                  <TouchableOpacity
                    key={s.id}
                    onPress={() => setPickStudentId(s.id)}
                    style={[
                      styles.pickChip,
                      pickStudentId === s.id && styles.pickChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.pickText,
                        pickStudentId === s.id && { color: Colors.burgundy },
                      ]}
                    >
                      {s.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.fieldLabel}>Select Course</Text>
              <View style={styles.wrapList}>
                {courses.slice(0, 6).map((c) => (
                  <TouchableOpacity
                    key={c.id}
                    onPress={() => setPickCourseId(c.id)}
                    style={[
                      styles.pickChip,
                      pickCourseId === c.id && styles.pickChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.pickText,
                        pickCourseId === c.id && { color: Colors.burgundy },
                      ]}
                    >
                      {c.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <PillButton
                label="Enroll Student (Demo)"
                fullWidth
                onPress={() => {
                  addEnrollment(pickStudentId, pickCourseId);
                  setModalOpen(false);
                  setNotice('Demo enrolled: Student added to course roster.');
                }}
                style={{ marginTop: 18 }}
              />
            </ScrollView>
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
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.burgundy,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: Layout.screenMargin,
    paddingBottom: 32,
  },
  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successTint,
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
    gap: 8,
  },
  noticeText: {
    flex: 1,
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.successGreen,
  },
  chip: {
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: Colors.burgundy,
    borderColor: Colors.burgundy,
  },
  chipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.charcoal,
  },
  chipTextActive: {
    color: Colors.warmIvory,
    fontFamily: Fonts.sansSemiBold,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  stuName: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
  },
  courseTitle: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13.5,
    color: Colors.burgundy,
    marginTop: 2,
  },
  meta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 3,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  approveBtn: {
    flex: 1,
    minHeight: 36,
    borderRadius: 999,
    backgroundColor: Colors.successTint,
    justifyContent: 'center',
    alignItems: 'center',
  },
  approveText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.successGreen,
  },
  secondaryBtn: {
    flex: 1,
    minHeight: 36,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
  },
  removeBtn: {
    paddingHorizontal: 14,
    minHeight: 36,
    borderRadius: 999,
    backgroundColor: Colors.softBlush,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.burgundy,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlayDark,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: '88%',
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
  fieldLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
    marginTop: 14,
    marginBottom: 6,
  },
  wrapList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pickChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pickChipActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  pickText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.textMuted,
  },
});
