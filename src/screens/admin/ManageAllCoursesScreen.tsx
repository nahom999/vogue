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
  AdminTabParamList,
  RootStackParamList,
} from '../../navigation/types';
import { CATEGORIES, IMAGES, LEVELS } from '../../data/mockData';
import { useAppState } from '../../context/AppContext';
import { Course, CourseStatus } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type NavProp = CompositeNavigationProp<
  BottomTabNavigationProp<AdminTabParamList, 'ManageAllCoursesTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const ManageAllCoursesScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const {
    courses,
    instructors,
    updateCourseStatus,
    assignInstructorToCourse,
    createOrUpdateCourse,
  } = useAppState();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | CourseStatus>('All');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] =
    useState<Course['category']>('Pattern Making');
  const [newLevel, setNewLevel] = useState<Course['level']>('Beginner');
  const [capacityDraft, setCapacityDraft] = useState('32');
  const [notice, setNotice] = useState<string | null>(null);

  const pendingCount = courses.filter(
    (c) => c.status === 'Pending Approval'
  ).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      const st = c.status ?? 'Published';
      const matchSt = statusFilter === 'All' || st === statusFilter;
      const matchQ =
        q.length === 0 ||
        c.title.toLowerCase().includes(q) ||
        c.instructor.name.toLowerCase().includes(q);
      return matchSt && matchQ;
    });
  }, [courses, query, statusFilter]);

  const activeCourse =
    courses.find((c) => c.id === selectedCourse?.id) ?? selectedCourse;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        title="Curriculum Catalog"
        subtitle={`${courses.length} Total Courses`}
        rightAction={
          <TouchableOpacity
            onPress={() => setCreateOpen(true)}
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="Create course"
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

        {pendingCount > 0 ? (
          <TouchableOpacity
            onPress={() => navigation.navigate('CourseApprovals')}
            style={[styles.approvalCallout, Shadows.subtle]}
          >
            <Ionicons name="time-outline" size={20} color="#8A6B2F" />
            <Text style={styles.approvalText}>
              {pendingCount} instructor course awaiting approval
            </Text>
            <Text style={styles.approvalLink}>Review →</Text>
          </TouchableOpacity>
        ) : null}

        <View style={[styles.searchBox, Shadows.subtle]}>
          <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search courses or instructors..."
            placeholderTextColor={Colors.textSubtle}
            style={styles.searchInput}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 14, marginBottom: 14 }}
        >
          {(
            ['All', 'Published', 'Pending Approval', 'Draft', 'Archived'] as const
          ).map((st) => {
            const active = statusFilter === st;
            return (
              <TouchableOpacity
                key={st}
                onPress={() => setStatusFilter(st)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {st}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {filtered.map((course) => {
          const st = course.status ?? 'Published';
          return (
            <TouchableOpacity
              key={course.id}
              activeOpacity={0.88}
              onPress={() => {
                setSelectedCourse(course);
                setCapacityDraft(String(course.capacity ?? 32));
              }}
              style={[styles.courseCard, Shadows.subtle]}
            >
              <Image
                source={course.image}
                style={styles.thumb}
                resizeMode="cover"
              />
              <View style={styles.courseBody}>
                <View style={styles.topRow}>
                  <StatusBadge
                    label={st}
                    tone={
                      st === 'Published'
                        ? 'success'
                        : st === 'Pending Approval'
                        ? 'gold'
                        : 'neutral'
                    }
                  />
                  <Text style={styles.capText}>
                    Cap {course.capacity ?? 32}
                  </Text>
                </View>
                <Text style={styles.courseTitle} numberOfLines={2}>
                  {course.title}
                </Text>
                <Text style={styles.courseMeta}>
                  {course.instructor.name} · {course.category} · {course.level}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Manage Selected Course Modal */}
      <Modal
        visible={Boolean(activeCourse)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedCourse(null)}
      >
        {activeCourse ? (
          <View style={styles.modalBackdrop}>
            <View style={styles.modalSheet}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{activeCourse.title}</Text>
                  <TouchableOpacity
                    onPress={() => setSelectedCourse(null)}
                    style={styles.closeBtn}
                  >
                    <Ionicons name="close" size={22} color={Colors.charcoal} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.fieldLabel}>Assign Instructor</Text>
                <View style={styles.chipsWrap}>
                  {instructors.map((inst) => {
                    const active =
                      activeCourse.instructor.id === inst.id ||
                      activeCourse.instructor.name === inst.name;
                    return (
                      <TouchableOpacity
                        key={inst.id}
                        onPress={() => {
                          assignInstructorToCourse(activeCourse.id, inst.id);
                          setNotice(
                            `Demo assigned ${inst.name} to ${activeCourse.title}.`
                          );
                        }}
                        style={[
                          styles.miniChip,
                          active && styles.miniChipActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.miniChipText,
                            active && { color: Colors.burgundy },
                          ]}
                        >
                          {inst.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <Text style={styles.fieldLabel}>Enrollment Capacity</Text>
                <TextInput
                  value={capacityDraft}
                  onChangeText={setCapacityDraft}
                  keyboardType="numeric"
                  style={styles.input}
                />

                <View style={styles.modalActions}>
                  <PillButton
                    label="Publish Course (Demo)"
                    variant="success"
                    fullWidth
                    onPress={() => {
                      updateCourseStatus(activeCourse.id, 'Published');
                      setNotice(
                        `Demo updated: ${activeCourse.title} published.`
                      );
                      setSelectedCourse(null);
                    }}
                  />
                  <PillButton
                    label="View Course Enrollments"
                    variant="secondary"
                    fullWidth
                    onPress={() => {
                      setSelectedCourse(null);
                      navigation.navigate('Enrollments', {
                        courseId: activeCourse.id,
                      });
                    }}
                  />
                  <PillButton
                    label="Archive Course (Demo)"
                    variant="outline"
                    fullWidth
                    onPress={() => {
                      updateCourseStatus(activeCourse.id, 'Archived');
                      setNotice(
                        `Demo archived: ${activeCourse.title} moved to archive.`
                      );
                      setSelectedCourse(null);
                    }}
                  />
                </View>
              </ScrollView>
            </View>
          </View>
        ) : null}
      </Modal>

      {/* Admin Quick Create Course Modal */}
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
                <Text style={styles.modalTitle}>New Curriculum Course</Text>
                <TouchableOpacity
                  onPress={() => setCreateOpen(false)}
                  style={styles.closeBtn}
                >
                  <Ionicons name="close" size={22} color={Colors.charcoal} />
                </TouchableOpacity>
              </View>

              <Text style={styles.fieldLabel}>Course Title</Text>
              <TextInput
                value={newTitle}
                onChangeText={setNewTitle}
                placeholder="e.g., Atelier Bridal Corsetry"
                placeholderTextColor={Colors.textSubtle}
                style={styles.input}
              />

              <Text style={styles.fieldLabel}>Category</Text>
              <View style={styles.chipsWrap}>
                {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setNewCategory(cat as Course['category'])}
                    style={[
                      styles.miniChip,
                      newCategory === cat && styles.miniChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.miniChipText,
                        newCategory === cat && { color: Colors.burgundy },
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.fieldLabel}>Level</Text>
              <View style={styles.chipsWrap}>
                {LEVELS.filter((l) => l !== 'All Levels').map((lvl) => (
                  <TouchableOpacity
                    key={lvl}
                    onPress={() => setNewLevel(lvl as Course['level'])}
                    style={[
                      styles.miniChip,
                      newLevel === lvl && styles.miniChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.miniChipText,
                        newLevel === lvl && { color: Colors.burgundy },
                      ]}
                    >
                      {lvl}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <PillButton
                label="Create & Publish Course (Demo)"
                fullWidth
                onPress={() => {
                  createOrUpdateCourse({
                    title: newTitle.trim() || 'Atelier Bridal Corsetry',
                    subtitle: 'Structured boning, lacing & couture finishing.',
                    overview:
                      'Created by Academic Administration for VOGUE School of Fashion.',
                    category: newCategory,
                    level: newLevel,
                    outcomes: ['Construct balanced coutil corset foundations'],
                    image: IMAGES.couture,
                    status: 'Published',
                    instructorId: instructors[0]?.id,
                  });
                  setNewTitle('');
                  setCreateOpen(false);
                  setNotice('Demo saved: New course published to catalog.');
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
  approvalCallout: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.goldTint,
    borderRadius: Layout.cardRadiusSmall,
    padding: 14,
    marginBottom: 14,
    gap: 10,
  },
  approvalText: {
    flex: 1,
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.charcoal,
  },
  approvalLink: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.burgundy,
  },
  searchBox: {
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
  courseCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: 12,
  },
  thumb: {
    width: 96,
    minHeight: 102,
    backgroundColor: Colors.softBlush,
  },
  courseBody: {
    flex: 1,
    padding: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  capText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11.5,
    color: Colors.textMuted,
  },
  courseTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16.5,
    color: Colors.charcoal,
    marginTop: 6,
  },
  courseMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 3,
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
    flex: 1,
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
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  miniChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  miniChipActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  miniChipText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.textMuted,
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
    marginTop: 18,
    gap: 10,
  },
});
