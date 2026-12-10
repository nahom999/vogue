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
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import {
  InstructorTabParamList,
  RootStackParamList,
} from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { SubmissionReviewStatus } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type NavProp = CompositeNavigationProp<
  BottomTabNavigationProp<InstructorTabParamList, 'AssignmentsInboxTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type InboxFilter = 'All' | SubmissionReviewStatus | 'Late';

export const AssignmentsInboxScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const {
    submissions,
    assignments,
    courses,
    createAssignmentBrief,
  } = useAppState();

  const [filter, setFilter] = useState<InboxFilter>('All');
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDue, setNewDue] = useState('Friday, Dec 19 · 18:00');
  const [newMarks, setNewMarks] = useState('100');
  const [selectedCourseId, setSelectedCourseId] = useState(
    courses[0]?.id ?? 'course-pattern-101'
  );
  const [createdBanner, setCreatedBanner] = useState<string | null>(null);

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      if (filter === 'All') return true;
      if (filter === 'Late') return s.isLate;
      return s.status === filter;
    });
  }, [filter, submissions]);

  const handleCreateBrief = () => {
    createAssignmentBrief({
      courseId: selectedCourseId,
      title: newTitle.trim() || 'Sleeve Cap & Armscye Toile',
      description:
        newDesc.trim() ||
        'Draft and baste a set-in sleeve matched to your bodice armhole.',
      dueDate: newDue.trim() || 'Friday, Dec 19 · 18:00',
      maxMarks: parseInt(newMarks, 10) || 100,
      deliverables: [
        'Flat pattern pieces with notches',
        'Mounted sleeve toile photo',
      ],
    });
    setNewTitle('');
    setNewDesc('');
    setCreateOpen(false);
    setCreatedBanner('Demo saved: New assignment brief published to students.');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        title="Assignments Inbox"
        subtitle={`${assignments.length} Active Briefs · ${submissions.length} Submissions`}
        rightAction={
          <TouchableOpacity
            onPress={() => setCreateOpen(true)}
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="Create assignment"
          >
            <Ionicons name="add" size={22} color={Colors.warmIvory} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {createdBanner ? (
          <View style={styles.banner}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={Colors.successGreen}
            />
            <Text style={styles.bannerText}>{createdBanner}</Text>
          </View>
        ) : null}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsScroll}
        >
          {(
            [
              'All',
              'Needs Grading',
              'Late',
              'Approved',
              'Resubmit Requested',
              'Returned',
            ] as InboxFilter[]
          ).map((f) => {
            const active = filter === f;
            return (
              <TouchableOpacity
                key={f}
                onPress={() => setFilter(f)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {f}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.list}>
          {filteredSubmissions.length === 0 ? (
            <View style={[styles.emptyCard, Shadows.subtle]}>
              <Text style={styles.emptyTitle}>No submissions in this queue</Text>
              <Text style={styles.emptySub}>
                Switch filters above or create a new assignment brief.
              </Text>
            </View>
          ) : (
            filteredSubmissions.map((sub) => {
              const tone =
                sub.status === 'Approved'
                  ? 'success'
                  : sub.status === 'Needs Grading'
                  ? 'burgundy'
                  : 'gold';
              return (
                <TouchableOpacity
                  key={sub.id}
                  activeOpacity={0.88}
                  onPress={() =>
                    navigation.navigate('GradeSubmission', {
                      submissionId: sub.id,
                    })
                  }
                  style={[styles.subCard, Shadows.card]}
                >
                  <Image
                    source={sub.image}
                    style={styles.subThumb}
                    resizeMode="cover"
                  />
                  <View style={styles.subBody}>
                    <View style={styles.subTop}>
                      <StatusBadge label={sub.status} tone={tone} />
                      {sub.isLate ? (
                        <StatusBadge label="Late" tone="gold" />
                      ) : null}
                    </View>
                    <Text style={styles.studentName}>{sub.studentName}</Text>
                    <Text style={styles.assignTitle} numberOfLines={2}>
                      {sub.assignmentTitle}
                    </Text>
                    <Text style={styles.subMeta}>
                      {sub.courseTitle} · {sub.submittedAt}
                      {sub.grade !== undefined
                        ? ` · ${sub.grade}/${sub.maxMarks}`
                        : ''}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </View>
      </ScrollView>

      {/* Create Assignment Modal */}
      <Modal
        visible={createOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setCreateOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Create Assignment</Text>
                <TouchableOpacity
                  onPress={() => setCreateOpen(false)}
                  style={styles.closeBtn}
                >
                  <Ionicons name="close" size={22} color={Colors.charcoal} />
                </TouchableOpacity>
              </View>

              <Text style={styles.fieldLabel}>Course</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {courses.slice(0, 5).map((c) => {
                  const active = c.id === selectedCourseId;
                  return (
                    <TouchableOpacity
                      key={c.id}
                      onPress={() => setSelectedCourseId(c.id)}
                      style={[styles.miniChip, active && styles.miniChipActive]}
                    >
                      <Text
                        style={[
                          styles.miniChipText,
                          active && styles.miniChipTextActive,
                        ]}
                      >
                        {c.title}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <Text style={styles.fieldLabel}>Assignment Title</Text>
              <TextInput
                value={newTitle}
                onChangeText={setNewTitle}
                placeholder="e.g., Sleeve Cap & Armscye Fitting"
                placeholderTextColor={Colors.textSubtle}
                style={styles.input}
              />

              <Text style={styles.fieldLabel}>Instructions & Deliverables</Text>
              <TextInput
                value={newDesc}
                onChangeText={setNewDesc}
                multiline
                placeholder="Describe required muslin photos and pattern files..."
                placeholderTextColor={Colors.textSubtle}
                style={[styles.input, { minHeight: 74, textAlignVertical: 'top' }]}
              />

              <View style={styles.rowInputs}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.fieldLabel}>Due Date</Text>
                  <TextInput
                    value={newDue}
                    onChangeText={setNewDue}
                    style={styles.input}
                  />
                </View>
                <View style={{ width: 96 }}>
                  <Text style={styles.fieldLabel}>Max Marks</Text>
                  <TextInput
                    value={newMarks}
                    onChangeText={setNewMarks}
                    keyboardType="numeric"
                    style={styles.input}
                  />
                </View>
              </View>

              <PillButton
                label="Publish Assignment (Demo)"
                fullWidth
                onPress={handleCreateBrief}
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
    paddingBottom: 32,
  },
  banner: {
    marginHorizontal: Layout.screenMargin,
    marginBottom: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: Colors.successTint,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bannerText: {
    flex: 1,
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.successGreen,
  },
  chipsScroll: {
    paddingHorizontal: Layout.screenMargin,
    marginBottom: 16,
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
  list: {
    paddingHorizontal: Layout.screenMargin,
  },
  subCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: 14,
  },
  subThumb: {
    width: 102,
    minHeight: 120,
    backgroundColor: Colors.softBlush,
  },
  subBody: {
    flex: 1,
    padding: 14,
  },
  subTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  studentName: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
    marginTop: 8,
  },
  assignTitle: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.charcoal,
    marginTop: 2,
  },
  subMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textMuted,
    marginTop: 6,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 24,
    alignItems: 'center',
  },
  emptyTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 18,
    color: Colors.charcoal,
  },
  emptySub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 6,
    textAlign: 'center',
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
    fontSize: 22,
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
  miniChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
  },
  miniChipActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  miniChipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
  },
  miniChipTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.burgundy,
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
  rowInputs: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
});
