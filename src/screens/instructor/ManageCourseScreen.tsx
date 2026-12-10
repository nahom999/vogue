import React, { useState } from 'react';
import {
  Image,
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
import { CATEGORIES, IMAGES, LEVELS } from '../../data/mockData';
import { useAppState } from '../../context/AppContext';
import { Course, CourseStatus } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { PillButton } from '../../components/PillButton';
import { StatusBadge } from '../../components/StatusBadge';
import { RoleActionRow } from '../../components/RoleActionRow';

type Props = NativeStackScreenProps<RootStackParamList, 'ManageCourse'>;

const COVER_PRESETS = [
  { label: 'Pattern Making', image: IMAGES.patternMaking },
  { label: 'Draping', image: IMAGES.draping },
  { label: 'Textiles', image: IMAGES.textiles },
  { label: 'Couture', image: IMAGES.couture },
];

export const ManageCourseScreen: React.FC<Props> = ({ route, navigation }) => {
  const {
    courses,
    students,
    createOrUpdateCourse,
    updateCourseStatus,
    currentAccount,
  } = useAppState();

  const existing = route.params?.courseId
    ? courses.find((c) => c.id === route.params?.courseId)
    : undefined;

  const [title, setTitle] = useState(existing?.title ?? '');
  const [subtitle, setSubtitle] = useState(existing?.subtitle ?? '');
  const [overview, setOverview] = useState(existing?.overview ?? '');
  const [category, setCategory] = useState<Course['category']>(
    existing?.category ?? 'Pattern Making'
  );
  const [level, setLevel] = useState<Course['level']>(
    existing?.level ?? 'Beginner'
  );
  const [objectivesText, setObjectivesText] = useState(
    existing?.outcomes.join('\n') ??
      'Master studio proportions and precision seam finishing\nPrepare muslin fittings for live critique'
  );
  const [selectedCoverIdx, setSelectedCoverIdx] = useState(0);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const enrolledCount = existing
    ? students.filter((s) => s.enrolledCourseIds.includes(existing.id)).length
    : 0;

  const handleSave = (nextStatus: CourseStatus) => {
    const outcomes = objectivesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const saved = createOrUpdateCourse({
      id: existing?.id,
      title: title || 'New VOGUE Atelier Course',
      subtitle: subtitle || 'Practical studio module for fashion students.',
      overview:
        overview ||
        'Guided lessons, practical assignments, and portfolio-ready outcomes.',
      category,
      level,
      outcomes,
      image: existing?.image ?? COVER_PRESETS[selectedCoverIdx].image,
      status: nextStatus,
      instructorId: currentAccount?.id === 'acc-instructor-1' ? 'inst-amara' : undefined,
    });

    setSavedNotice(
      `Demo saved: "${saved.title}" marked as ${nextStatus}.`
    );
    if (!existing) {
      navigation.replace('ManageCourse', { courseId: saved.id });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title={existing ? 'Edit Course' : 'Create Course'}
        subtitle={existing ? existing.status ?? 'Published' : 'New Course Draft'}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {savedNotice ? (
          <View style={styles.noticeBanner}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={Colors.successGreen}
            />
            <Text style={styles.noticeText}>{savedNotice}</Text>
          </View>
        ) : null}

        {existing ? (
          <View style={[styles.summaryCard, Shadows.subtle]}>
            <View style={styles.summaryTop}>
              <StatusBadge
                label={existing.status ?? 'Published'}
                tone={
                  existing.status === 'Pending Approval'
                    ? 'gold'
                    : existing.status === 'Draft'
                    ? 'neutral'
                    : 'success'
                }
              />
              <Text style={styles.summaryMeta}>
                {enrolledCount} students · {existing.lessons.length} lessons
              </Text>
            </View>
            <Text style={styles.approvalNote}>
              Note: Submitting a course for publication routes to Administrator
              review when approval policy is enabled.
            </Text>
          </View>
        ) : null}

        <View style={[styles.formCard, Shadows.card]}>
          <Text style={styles.fieldLabel}>Cover Image</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 8 }}
          >
            {COVER_PRESETS.map((preset, idx) => {
              const selected = selectedCoverIdx === idx;
              return (
                <TouchableOpacity
                  key={preset.label}
                  onPress={() => setSelectedCoverIdx(idx)}
                  style={[
                    styles.coverOption,
                    selected && styles.coverOptionSelected,
                  ]}
                >
                  <Image
                    source={preset.image}
                    style={styles.coverThumb}
                    resizeMode="cover"
                  />
                  <Text style={styles.coverLabel}>{preset.label}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.fieldLabel}>Course Title</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="e.g., Architectural Bias Draping"
            placeholderTextColor={Colors.textSubtle}
            style={styles.input}
          />

          <Text style={styles.fieldLabel}>Editorial Subtitle</Text>
          <TextInput
            value={subtitle}
            onChangeText={setSubtitle}
            placeholder="Short 1-line summary..."
            placeholderTextColor={Colors.textSubtle}
            style={styles.input}
          />

          <Text style={styles.fieldLabel}>Category</Text>
          <View style={styles.chipsWrap}>
            {CATEGORIES.filter((c) => c !== 'All').map((cat) => {
              const active = category === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() =>
                    setCategory(cat as Course['category'])
                  }
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.fieldLabel}>Skill Level</Text>
          <View style={styles.chipsWrap}>
            {LEVELS.filter((l) => l !== 'All Levels').map((lvl) => {
              const active = level === lvl;
              return (
                <TouchableOpacity
                  key={lvl}
                  onPress={() => setLevel(lvl as Course['level'])}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {lvl}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.fieldLabel}>Description / Overview</Text>
          <TextInput
            value={overview}
            onChangeText={setOverview}
            placeholder="Describe garment techniques, materials, and studio outcomes..."
            placeholderTextColor={Colors.textSubtle}
            multiline
            style={[styles.input, styles.multiline]}
          />

          <Text style={styles.fieldLabel}>
            Learning Objectives (one per line)
          </Text>
          <TextInput
            value={objectivesText}
            onChangeText={setObjectivesText}
            multiline
            style={[styles.input, styles.multiline]}
          />

          <View style={styles.buttonsStack}>
            <PillButton
              label="Save & Request Publication (Demo)"
              fullWidth
              onPress={() => handleSave('Pending Approval')}
            />
            <PillButton
              label="Save as Draft (Demo)"
              variant="outline"
              fullWidth
              onPress={() => handleSave('Draft')}
            />
            {existing && existing.status === 'Published' ? (
              <PillButton
                label="Unpublish Course (Demo)"
                variant="secondary"
                fullWidth
                onPress={() => {
                  updateCourseStatus(existing.id, 'Draft');
                  setSavedNotice('Demo updated: Course unpublished to Draft.');
                }}
              />
            ) : null}
          </View>
        </View>

        {existing ? (
          <View style={styles.linkedTools}>
            <Text style={styles.sectionTitle}>Course Modules & Students</Text>
            <RoleActionRow
              icon="layers-outline"
              title="Manage Lessons & Materials"
              subtitle={`${existing.lessons.length} lessons · Reorder, attach PDFs & publish`}
              onPress={() =>
                navigation.navigate('ManageLessons', { courseId: existing.id })
              }
            />
            <RoleActionRow
              icon="document-text-outline"
              title="Quiz & Exam Builder"
              subtitle="Edit questions, marks, passing score & inspect attempts"
              tone="gold"
              onPress={() =>
                navigation.navigate('ManageQuiz', { courseId: existing.id })
              }
            />
            <RoleActionRow
              icon="people-outline"
              title="Enrolled Students & Progress"
              subtitle={`${enrolledCount} active students · View completion & portfolios`}
              tone="success"
              onPress={() =>
                navigation.navigate('CourseStudents', { courseId: existing.id })
              }
            />
          </View>
        ) : null}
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
  summaryCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 14,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryMeta: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.textMuted,
  },
  approvalNote: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.textMuted,
    marginTop: 8,
  },
  formCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  fieldLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
    marginTop: 14,
    marginBottom: 6,
  },
  coverOption: {
    marginRight: 10,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
    backgroundColor: Colors.warmIvory,
    paddingBottom: 4,
    alignItems: 'center',
  },
  coverOptionSelected: {
    borderColor: Colors.burgundy,
  },
  coverThumb: {
    width: 84,
    height: 60,
  },
  coverLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 10.5,
    color: Colors.charcoal,
    marginTop: 3,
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
  multiline: {
    minHeight: 82,
    textAlignVertical: 'top',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  chipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
  },
  chipTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.burgundy,
  },
  buttonsStack: {
    marginTop: 20,
    gap: 10,
  },
  linkedTools: {
    marginTop: 22,
  },
  sectionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
    marginBottom: 12,
  },
});
