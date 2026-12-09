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
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import {
  CATEGORIES,
  COURSES,
  STUDENT_PROFILE,
} from '../data/mockData';
import { useAppState } from '../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';
import { ProgressBar } from '../components/ProgressBar';
import { ProgressRing } from '../components/ProgressRing';
import { CourseCard } from '../components/CourseCard';
import { StatusBadge } from '../components/StatusBadge';
import { PillButton } from '../components/PillButton';

type HomeNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'HomeTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeNavProp>();
  const {
    assignments,
    enrolledCourseIds,
    getCourseProgress,
    unreadNotificationCount,
  } = useAppState();
  const [searchDraft, setSearchDraft] = useState('');

  const activeCourse =
    COURSES.find((c) => c.id === 'course-pattern-101') ?? COURSES[0];
  const activeProgress = getCourseProgress(activeCourse.id);
  const currentLesson =
    activeCourse.lessons.find((l) => l.id === activeProgress.nextLessonId) ??
    activeCourse.lessons[0];

  const featuredCourse = COURSES.find((c) => c.featured) ?? COURSES[0];
  const recommendedCourses = COURSES.filter((c) => c.id !== featuredCourse.id);
  const upcomingAssignment = assignments[0];

  const handleSearchSubmit = () => {
    navigation.navigate('ExploreTab', {
      initialQuery: searchDraft.trim() || undefined,
    });
  };

  const assignmentTone =
    upcomingAssignment.status === 'Approved'
      ? 'success'
      : upcomingAssignment.status === 'In Review'
      ? 'gold'
      : 'burgundy';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        showBrand
        rightAction={
          <TouchableOpacity
            onPress={() => navigation.navigate('Notifications')}
            style={styles.bellButton}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons
              name="notifications-outline"
              size={21}
              color={Colors.charcoal}
            />
            {unreadNotificationCount > 0 ? (
              <View style={styles.badgeDot}>
                <Text style={styles.badgeCount}>
                  {unreadNotificationCount}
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
        {/* Personalized Greeting */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingOverline}>
            {STUDENT_PROFILE.cohort.toUpperCase()}
          </Text>
          <Text style={styles.greetingTitle}>
            Welcome, {STUDENT_PROFILE.firstName}
          </Text>
          <Text style={styles.greetingSub}>
            Continue refining your silhouette & pattern craft today.
          </Text>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, Shadows.subtle]}>
          <Ionicons name="search-outline" size={19} color={Colors.textMuted} />
          <TextInput
            value={searchDraft}
            onChangeText={setSearchDraft}
            onSubmitEditing={handleSearchSubmit}
            placeholder="Search pattern making, draping, textiles..."
            placeholderTextColor={Colors.textSubtle}
            returnKeyType="search"
            style={styles.searchInput}
          />
          <TouchableOpacity
            onPress={handleSearchSubmit}
            style={styles.searchGoButton}
            accessibilityRole="button"
            accessibilityLabel="Search courses"
          >
            <Ionicons name="arrow-forward" size={16} color={Colors.warmIvory} />
          </TouchableOpacity>
        </View>

        {/* Continue Learning Card */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Continue Learning</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('LearningTab')}
              style={styles.linkTouch}
            >
              <Text style={styles.linkText}>My Learning</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate('LessonPlayer', {
                courseId: activeCourse.id,
                lessonId: currentLesson.id,
              })
            }
            style={[styles.continueCard, Shadows.card]}
          >
            <View style={styles.continueTopRow}>
              <Image
                source={activeCourse.image}
                style={styles.continueThumb}
                resizeMode="cover"
              />
              <View style={styles.continueMeta}>
                <Text style={styles.continueCourseLabel}>
                  {activeCourse.title}
                </Text>
                <Text style={styles.continueLessonTitle} numberOfLines={2}>
                  Lesson {currentLesson.number}: {currentLesson.title}
                </Text>
                <Text style={styles.continueSubMeta}>
                  {activeProgress.completed} of {activeProgress.total} lessons ·{' '}
                  {currentLesson.duration}
                </Text>
              </View>
              <ProgressRing progress={activeProgress.percent} size={52} />
            </View>

            <ProgressBar
              progress={activeProgress.percent}
              style={styles.continueBar}
            />

            <View style={styles.continueFooter}>
              <Text style={styles.resumeCaption}>
                With {activeCourse.instructor.name}
              </Text>
              <PillButton
                label="Resume Lesson"
                compact
                onPress={() =>
                  navigation.navigate('LessonPlayer', {
                    courseId: activeCourse.id,
                    lessonId: currentLesson.id,
                  })
                }
                icon={
                  <Ionicons name="play" size={13} color={Colors.warmIvory} />
                }
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* Category Chips */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Disciplines</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('ExploreTab')}
              style={styles.linkTouch}
            >
              <Text style={styles.linkText}>Explore all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsScroll}
          >
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category}
                onPress={() =>
                  navigation.navigate('ExploreTab', { initialCategory: category })
                }
                style={[
                  styles.categoryChip,
                  category === 'Pattern Making' && styles.categoryChipHighlight,
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    category === 'Pattern Making' &&
                      styles.categoryChipTextHighlight,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Course */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Course</Text>
            <Text style={styles.overlineTag}>EDITOR’S PICK</Text>
          </View>
          <CourseCard
            course={featuredCourse}
            variant="featured"
            isEnrolled={enrolledCourseIds.includes(featuredCourse.id)}
            onPress={() =>
              navigation.navigate('CourseDetails', {
                courseId: featuredCourse.id,
              })
            }
          />
        </View>

        {/* Upcoming Assignment Preview */}
        {upcomingAssignment ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Upcoming Assignment</Text>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('Assignment', {
                    assignmentId: upcomingAssignment.id,
                  })
                }
                style={styles.linkTouch}
              >
                <Text style={styles.linkText}>Open brief</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate('Assignment', {
                  assignmentId: upcomingAssignment.id,
                })
              }
              style={[styles.assignmentCard, Shadows.subtle]}
            >
              <Image
                source={
                  upcomingAssignment.uploadedImageUri ?? upcomingAssignment.image
                }
                style={styles.assignmentImage}
                resizeMode="cover"
              />
              <View style={styles.assignmentBody}>
                <View style={styles.assignmentTop}>
                  <StatusBadge
                    label={upcomingAssignment.status}
                    tone={assignmentTone}
                  />
                  <Text style={styles.dueText}>
                    {upcomingAssignment.dueDate}
                  </Text>
                </View>
                <Text style={styles.assignmentTitle}>
                  {upcomingAssignment.title}
                </Text>
                <Text style={styles.assignmentCourse}>
                  {upcomingAssignment.courseTitle} · Studio Critique by{' '}
                  {upcomingAssignment.instructorName}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ) : null}

        {/* Recommended Courses */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended for You</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('ExploreTab')}
              style={styles.linkTouch}
            >
              <Text style={styles.linkText}>See all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {recommendedCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                variant="horizontal"
                isEnrolled={enrolledCourseIds.includes(course.id)}
                onPress={() =>
                  navigation.navigate('CourseDetails', { courseId: course.id })
                }
              />
            ))}
          </ScrollView>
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
  greetingSection: {
    paddingHorizontal: Layout.screenMargin,
    marginTop: 4,
  },
  greetingOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.5,
    color: Colors.burgundy,
  },
  greetingTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 30,
    color: Colors.charcoal,
    marginTop: 4,
  },
  greetingSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 4,
  },
  searchContainer: {
    marginHorizontal: Layout.screenMargin,
    marginTop: 18,
    minHeight: 48,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 6,
  },
  searchInput: {
    flex: 1,
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    color: Colors.charcoal,
    marginHorizontal: 10,
    paddingVertical: 10,
  },
  searchGoButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.burgundy,
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    marginTop: Layout.sectionGap,
  },
  sectionHeader: {
    paddingHorizontal: Layout.screenMargin,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 21,
    color: Colors.charcoal,
  },
  overlineTag: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    letterSpacing: 1.4,
    color: Colors.mutedGold,
  },
  linkTouch: {
    minHeight: 36,
    justifyContent: 'center',
    paddingLeft: 8,
  },
  linkText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.burgundy,
  },
  continueCard: {
    marginHorizontal: Layout.screenMargin,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  continueTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  continueThumb: {
    width: 62,
    height: 62,
    borderRadius: 12,
    backgroundColor: Colors.softBlush,
  },
  continueMeta: {
    flex: 1,
    marginHorizontal: 12,
  },
  continueCourseLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.9,
    textTransform: 'uppercase',
    color: Colors.burgundy,
  },
  continueLessonTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    lineHeight: 21,
    color: Colors.charcoal,
    marginTop: 2,
  },
  continueSubMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 3,
  },
  continueBar: {
    marginTop: 14,
  },
  continueFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  resumeCaption: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.textMuted,
  },
  chipsScroll: {
    paddingHorizontal: Layout.screenMargin,
  },
  categoryChip: {
    minHeight: 40,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    marginRight: 10,
  },
  categoryChipHighlight: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.softBlush,
  },
  categoryChipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.charcoal,
  },
  categoryChipTextHighlight: {
    color: Colors.burgundy,
    fontFamily: Fonts.sansSemiBold,
  },
  assignmentCard: {
    marginHorizontal: Layout.screenMargin,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  assignmentImage: {
    width: 104,
    height: '100%',
    minHeight: 118,
    backgroundColor: Colors.softBlush,
  },
  assignmentBody: {
    flex: 1,
    padding: 14,
  },
  assignmentTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  dueText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11,
    color: Colors.textMuted,
    flexShrink: 1,
    textAlign: 'right',
  },
  assignmentTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    lineHeight: 21,
    color: Colors.charcoal,
    marginTop: 8,
  },
  assignmentCourse: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 6,
  },
  horizontalList: {
    paddingLeft: Layout.screenMargin,
    paddingRight: 6,
  },
});
