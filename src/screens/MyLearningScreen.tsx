import React, { useMemo, useState } from 'react';
import {
  Image,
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
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import { COURSES } from '../data/mockData';
import { useAppState } from '../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';
import { ProgressRing } from '../components/ProgressRing';
import { ProgressBar } from '../components/ProgressBar';
import { PillButton } from '../components/PillButton';
import { StatusBadge } from '../components/StatusBadge';

type LearningNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'LearningTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type FilterTab = 'All' | 'In Progress' | 'Completed';

export const MyLearningScreen: React.FC = () => {
  const navigation = useNavigation<LearningNavProp>();
  const { enrolledCourseIds, getCourseProgress } = useAppState();
  const [filter, setFilter] = useState<FilterTab>('All');

  const enrolledCourses = useMemo(() => {
    return COURSES.filter((c) => enrolledCourseIds.includes(c.id)).map((c) => ({
      course: c,
      progress: getCourseProgress(c.id),
    }));
  }, [enrolledCourseIds, getCourseProgress]);

  const inProgressCourses = enrolledCourses.filter(
    (item) => item.progress.percent < 100
  );
  const completedCourses = enrolledCourses.filter(
    (item) => item.progress.percent === 100
  );

  const visibleCourses =
    filter === 'In Progress'
      ? inProgressCourses
      : filter === 'Completed'
      ? completedCourses
      : enrolledCourses;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        title="My Learning"
        subtitle={`${enrolledCourses.length} Enrolled Atelier Courses`}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary Strip */}
        <View style={[styles.summaryCard, Shadows.subtle]}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{inProgressCourses.length}</Text>
            <Text style={styles.summaryLabel}>In Progress</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: Colors.successGreen }]}>
              {completedCourses.length}
            </Text>
            <Text style={styles.summaryLabel}>Completed</Text>
          </View>
        </View>

        {/* Filter Chips */}
        <View style={styles.filterRow}>
          {(['All', 'In Progress', 'Completed'] as FilterTab[]).map((tab) => {
            const active = filter === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setFilter(tab)}
                style={[styles.filterChip, active && styles.filterChipActive]}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.filterTextActive,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {visibleCourses.length === 0 ? (
          <View style={[styles.emptyCard, Shadows.subtle]}>
            <Ionicons
              name="book-outline"
              size={28}
              color={Colors.burgundy}
            />
            <Text style={styles.emptyTitle}>No courses in this view</Text>
            <Text style={styles.emptyBody}>
              Explore the VOGUE curriculum to enroll in pattern making, draping,
              or textile courses.
            </Text>
            <PillButton
              label="Explore Courses"
              variant="secondary"
              compact
              onPress={() => navigation.navigate('ExploreTab')}
              style={{ marginTop: 14 }}
            />
          </View>
        ) : (
          visibleCourses.map(({ course, progress }) => {
            const isComplete = progress.percent === 100;
            return (
              <View key={course.id} style={[styles.courseCard, Shadows.card]}>
                <View style={styles.cardTop}>
                  <Image
                    source={course.image}
                    style={styles.thumb}
                    resizeMode="cover"
                  />
                  <View style={styles.cardMeta}>
                    <View style={styles.badgeRow}>
                      <StatusBadge
                        label={isComplete ? 'Completed' : course.category}
                        tone={isComplete ? 'success' : 'blush'}
                      />
                    </View>
                    <Text style={styles.courseTitle}>{course.title}</Text>
                    <Text style={styles.lessonCount}>
                      {progress.completed} of {progress.total} lessons completed
                    </Text>
                  </View>
                  <ProgressRing progress={progress.percent} size={52} />
                </View>

                <ProgressBar
                  progress={progress.percent}
                  style={styles.bar}
                />

                <View style={styles.cardFooter}>
                  {isComplete ? (
                    <>
                      <TouchableOpacity
                        onPress={() => navigation.navigate('Achievements')}
                        style={styles.certLink}
                      >
                        <Ionicons
                          name="ribbon-outline"
                          size={16}
                          color="#8A6B2F"
                        />
                        <Text style={styles.certText}>View Certificate</Text>
                      </TouchableOpacity>
                      <PillButton
                        label="Review Course"
                        variant="outline"
                        compact
                        onPress={() =>
                          navigation.navigate('CourseDetails', {
                            courseId: course.id,
                          })
                        }
                      />
                    </>
                  ) : (
                    <>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate('CourseDetails', {
                            courseId: course.id,
                          })
                        }
                        style={styles.syllabusLink}
                      >
                        <Text style={styles.syllabusText}>Syllabus</Text>
                      </TouchableOpacity>
                      <PillButton
                        label="Continue Learning"
                        compact
                        onPress={() =>
                          navigation.navigate('LessonPlayer', {
                            courseId: course.id,
                            lessonId: progress.nextLessonId,
                          })
                        }
                        icon={
                          <Ionicons
                            name="play"
                            size={13}
                            color={Colors.warmIvory}
                          />
                        }
                      />
                    </>
                  )}
                </View>
              </View>
            );
          })
        )}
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
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingVertical: 16,
    marginTop: 6,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryValue: {
    fontFamily: Fonts.serifBold,
    fontSize: 26,
    color: Colors.burgundy,
  },
  summaryLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  summaryDivider: {
    width: 1,
    backgroundColor: Colors.border,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 18,
    marginBottom: 16,
  },
  filterChip: {
    minHeight: 40,
    paddingHorizontal: 16,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
  },
  filterChipActive: {
    backgroundColor: Colors.burgundy,
    borderColor: Colors.burgundy,
  },
  filterText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.charcoal,
  },
  filterTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.warmIvory,
  },
  courseCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 16,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumb: {
    width: 66,
    height: 66,
    borderRadius: 12,
    backgroundColor: Colors.softBlush,
  },
  cardMeta: {
    flex: 1,
    marginHorizontal: 12,
  },
  badgeRow: {
    marginBottom: 4,
  },
  courseTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
  },
  lessonCount: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 3,
  },
  bar: {
    marginTop: 14,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  syllabusLink: {
    minHeight: 44,
    justifyContent: 'center',
    paddingRight: 12,
  },
  syllabusText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
  certLink: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  certText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: '#8A6B2F',
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 28,
    alignItems: 'center',
  },
  emptyTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 18,
    color: Colors.charcoal,
    marginTop: 10,
  },
  emptyBody: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 6,
  },
});
