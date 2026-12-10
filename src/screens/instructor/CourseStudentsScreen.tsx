import React, { useMemo, useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { StudentAccountRecord } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { ProgressBar } from '../../components/ProgressBar';
import { PillButton } from '../../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'CourseStudents'>;

export const CourseStudentsScreen: React.FC<Props> = ({
  route,
  navigation,
}) => {
  const {
    students,
    courses,
    portfolioProjects,
    toggleStudentSupport,
    recommendStudentCertificate,
    sendAnnouncement,
  } = useAppState();

  const [query, setQuery] = useState('');
  const [supportOnly, setSupportOnly] = useState(false);
  const [selectedStudent, setSelectedStudent] =
    useState<StudentAccountRecord | null>(null);
  const [portfolioFeedback, setPortfolioFeedback] = useState(
    'Strong silhouette balance and clean bias seam execution.'
  );
  const [announceOpen, setAnnounceOpen] = useState(false);
  const [announceText, setAnnounceText] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const courseFilter = route.params?.courseId;

  const filteredStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      const inCourse =
        !courseFilter || s.enrolledCourseIds.includes(courseFilter);
      const matchesSupport = !supportOnly || s.needsSupport;
      const matchesQ =
        q.length === 0 ||
        s.name.toLowerCase().includes(q) ||
        s.program.toLowerCase().includes(q);
      return inCourse && matchesSupport && matchesQ;
    });
  }, [courseFilter, query, students, supportOnly]);

  const activeStudent =
    students.find((s) => s.id === selectedStudent?.id) ?? selectedStudent;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Students & Portfolios"
        subtitle={
          courseFilter
            ? courses.find((c) => c.id === courseFilter)?.title
            : 'Assigned Course Roster'
        }
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            onPress={() => setAnnounceOpen(true)}
            style={styles.iconBtn}
            accessibilityRole="button"
            accessibilityLabel="Send course announcement"
          >
            <Ionicons
              name="megaphone-outline"
              size={20}
              color={Colors.burgundy}
            />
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

        <View style={[styles.searchRow, Shadows.subtle]}>
          <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search students by name or program..."
            placeholderTextColor={Colors.textSubtle}
            style={styles.searchInput}
          />
        </View>

        <View style={styles.filterBar}>
          <TouchableOpacity
            onPress={() => setSupportOnly(false)}
            style={[styles.chip, !supportOnly && styles.chipActive]}
          >
            <Text
              style={[styles.chipText, !supportOnly && styles.chipTextActive]}
            >
              All ({students.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setSupportOnly(true)}
            style={[styles.chip, supportOnly && styles.chipActive]}
          >
            <Text
              style={[styles.chipText, supportOnly && styles.chipTextActive]}
            >
              Needs Support ({students.filter((s) => s.needsSupport).length})
            </Text>
          </TouchableOpacity>
        </View>

        {filteredStudents.map((stu) => (
          <TouchableOpacity
            key={stu.id}
            activeOpacity={0.88}
            onPress={() => setSelectedStudent(stu)}
            style={[styles.studentCard, Shadows.subtle]}
          >
            <View style={styles.stuTop}>
              <Image
                source={stu.avatar}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.stuMeta}>
                <Text style={styles.stuName}>{stu.name}</Text>
                <Text style={styles.stuProgram}>
                  {stu.program} · {stu.cohort}
                </Text>
              </View>
              {stu.needsSupport ? (
                <StatusBadge label="Needs Support" tone="burgundy" />
              ) : (
                <StatusBadge label={`${stu.averageScore}% Avg`} tone="success" />
              )}
            </View>

            <View style={styles.progressWrap}>
              <View style={styles.progressLabels}>
                <Text style={styles.progressLabel}>Course Progress</Text>
                <Text style={styles.progressPct}>{stu.averageProgress}%</Text>
              </View>
              <ProgressBar progress={stu.averageProgress} />
            </View>

            <View style={styles.stuFooter}>
              <Text style={styles.stuFootMeta}>
                {stu.portfolioCount} portfolio pieces · {stu.attendanceRate}%
                attendance
              </Text>
              <Text style={styles.inspectText}>Review →</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Student Detail & Portfolio Review Modal */}
      <Modal
        visible={Boolean(activeStudent)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedStudent(null)}
      >
        {activeStudent ? (
          <View style={styles.modalBackdrop}>
            <View style={styles.modalSheet}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{activeStudent.name}</Text>
                  <TouchableOpacity
                    onPress={() => setSelectedStudent(null)}
                    style={styles.closeBtn}
                  >
                    <Ionicons name="close" size={22} color={Colors.charcoal} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.modalSub}>
                  {activeStudent.program} · {activeStudent.email}
                </Text>

                <View style={styles.metricsRow}>
                  <View style={styles.metricBox}>
                    <Text style={styles.metricVal}>
                      {activeStudent.averageProgress}%
                    </Text>
                    <Text style={styles.metricLbl}>Progress</Text>
                  </View>
                  <View style={styles.metricBox}>
                    <Text style={styles.metricVal}>
                      {activeStudent.averageScore}%
                    </Text>
                    <Text style={styles.metricLbl}>Assessments</Text>
                  </View>
                  <View style={styles.metricBox}>
                    <Text style={styles.metricVal}>
                      {activeStudent.attendanceRate}%
                    </Text>
                    <Text style={styles.metricLbl}>Attendance</Text>
                  </View>
                </View>

                <Text style={styles.sectionLabel}>
                  PORTFOLIO & CREATIVE WORK REVIEW
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={{ marginBottom: 12 }}
                >
                  {portfolioProjects.slice(0, 3).map((proj) => (
                    <View key={proj.id} style={styles.portCard}>
                      <Image
                        source={proj.image}
                        style={styles.portImage}
                        resizeMode="cover"
                      />
                      <Text style={styles.portTitle} numberOfLines={1}>
                        {proj.title}
                      </Text>
                    </View>
                  ))}
                </ScrollView>

                <Text style={styles.sectionLabel}>
                  CREATIVE FEEDBACK TO STUDENT
                </Text>
                <TextInput
                  value={portfolioFeedback}
                  onChangeText={setPortfolioFeedback}
                  multiline
                  style={[styles.input, { minHeight: 72, textAlignVertical: 'top' }]}
                />

                <View style={styles.modalActions}>
                  <PillButton
                    label="Send Portfolio Feedback (Demo)"
                    fullWidth
                    onPress={() => {
                      setNotice(
                        `Demo sent: Portfolio critique delivered to ${activeStudent.name}.`
                      );
                      setSelectedStudent(null);
                    }}
                  />
                  <PillButton
                    label={
                      activeStudent.certificateRecommended
                        ? 'Recommended for Certificate ✓'
                        : 'Recommend for Certificate (Demo)'
                    }
                    variant={
                      activeStudent.certificateRecommended
                        ? 'success'
                        : 'secondary'
                    }
                    fullWidth
                    onPress={() => {
                      recommendStudentCertificate(
                        activeStudent.id,
                        courseFilter ?? 'course-pattern-101'
                      );
                      setNotice(
                        `Demo recorded: ${activeStudent.name} recommended for Administrator certificate approval.`
                      );
                    }}
                  />
                  <PillButton
                    label={
                      activeStudent.needsSupport
                        ? 'Clear Support Flag'
                        : 'Flag Needs Support'
                    }
                    variant="outline"
                    fullWidth
                    onPress={() => toggleStudentSupport(activeStudent.id)}
                  />
                </View>
              </ScrollView>
            </View>
          </View>
        ) : null}
      </Modal>

      {/* Course Announcement Modal */}
      <Modal
        visible={announceOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setAnnounceOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Course Announcement</Text>
              <TouchableOpacity
                onPress={() => setAnnounceOpen(false)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>
            <TextInput
              value={announceText}
              onChangeText={setAnnounceText}
              multiline
              placeholder="Write a message to students in this course..."
              placeholderTextColor={Colors.textSubtle}
              style={[
                styles.input,
                { minHeight: 90, textAlignVertical: 'top', marginTop: 12 },
              ]}
            />
            <PillButton
              label="Send Announcement (Demo)"
              fullWidth
              onPress={() => {
                sendAnnouncement({
                  title: 'Instructor Studio Announcement',
                  body:
                    announceText.trim() ||
                    'Bring muslin fitting blocks and twill tape to Thursday studio critique.',
                  audience: 'Selected Course',
                  category: 'Platform Update',
                  courseTitle: 'Pattern Making 101',
                });
                setAnnounceText('');
                setAnnounceOpen(false);
                setNotice('Demo sent: Announcement delivered to enrolled students.');
              }}
              style={{ marginTop: 16 }}
            />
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
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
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
  searchRow: {
    minHeight: 46,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    color: Colors.charcoal,
  },
  filterBar: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
    marginBottom: 14,
  },
  chip: {
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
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
    fontFamily: Fonts.sansSemiBold,
    color: Colors.warmIvory,
  },
  studentCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  stuTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.softBlush,
  },
  stuMeta: {
    flex: 1,
    marginHorizontal: 12,
  },
  stuName: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
  },
  stuProgram: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  progressWrap: {
    marginTop: 12,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  progressLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11.5,
    color: Colors.textMuted,
  },
  progressPct: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
  },
  stuFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  stuFootMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textMuted,
  },
  inspectText: {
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
    maxHeight: '90%',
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
    fontSize: 22,
    color: Colors.charcoal,
  },
  closeBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 2,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  metricBox: {
    flex: 1,
    backgroundColor: Colors.warmIvory,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 12,
    alignItems: 'center',
  },
  metricVal: {
    fontFamily: Fonts.serifBold,
    fontSize: 20,
    color: Colors.burgundy,
  },
  metricLbl: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  sectionLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.2,
    color: Colors.burgundy,
    marginTop: 18,
    marginBottom: 8,
  },
  portCard: {
    width: 108,
    marginRight: 10,
  },
  portImage: {
    width: 108,
    aspectRatio: 3 / 4,
    borderRadius: 12,
    backgroundColor: Colors.softBlush,
  },
  portTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 12.5,
    color: Colors.charcoal,
    marginTop: 4,
  },
  input: {
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    color: Colors.charcoal,
  },
  modalActions: {
    marginTop: 16,
    gap: 10,
  },
});
