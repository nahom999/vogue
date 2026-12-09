import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/types';
import { COURSES } from '../data/mockData';
import { useAppState } from '../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';
import { StatusBadge } from '../components/StatusBadge';
import { PillButton } from '../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'CourseDetails'>;

export const CourseDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { courseId } = route.params;
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];

  const {
    isCourseEnrolled,
    enrollInCourse,
    isLessonComplete,
    getCourseProgress,
  } = useAppState();

  const enrolled = isCourseEnrolled(course.id);
  const progress = getCourseProgress(course.id);
  const [justEnrolledBanner, setJustEnrolledBanner] = useState(false);

  const handlePrimaryAction = () => {
    if (!enrolled) {
      enrollInCourse(course.id);
      setJustEnrolledBanner(true);
      return;
    }
    navigation.navigate('LessonPlayer', {
      courseId: course.id,
      lessonId: progress.nextLessonId || course.lessons[0]?.id,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Course Dossier"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image */}
        <View style={[styles.heroWrap, Shadows.card]}>
          <Image
            source={course.image}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroBadgeOverlay}>
            <StatusBadge label={course.category.toUpperCase()} tone="blush" />
            <StatusBadge label={course.level} tone="neutral" />
          </View>
        </View>

        {/* Course Title & Metadata */}
        <View style={styles.headerBlock}>
          <Text style={styles.title}>{course.title}</Text>
          <Text style={styles.subtitle}>{course.subtitle}</Text>

          <View style={styles.metaStrip}>
            <View style={styles.metaPill}>
              <Ionicons name="star" size={14} color={Colors.mutedGold} />
              <Text style={styles.metaValue}>
                {course.rating.toFixed(1)} ({course.reviewCount})
              </Text>
            </View>
            <View style={styles.metaPill}>
              <Ionicons name="book-outline" size={14} color={Colors.burgundy} />
              <Text style={styles.metaValue}>{course.lessonCount} lessons</Text>
            </View>
            <View style={styles.metaPill}>
              <Ionicons name="time-outline" size={14} color={Colors.charcoal} />
              <Text style={styles.metaValue}>{course.duration}</Text>
            </View>
          </View>
        </View>

        {/* Instructor Card */}
        <View style={[styles.instructorCard, Shadows.subtle]}>
          <Image
            source={course.instructor.avatar}
            style={styles.instructorAvatar}
            resizeMode="cover"
          />
          <View style={styles.instructorInfo}>
            <Text style={styles.instructorOverline}>LEAD INSTRUCTOR</Text>
            <Text style={styles.instructorName}>{course.instructor.name}</Text>
            <Text style={styles.instructorTitle}>
              {course.instructor.title}
            </Text>
          </View>
        </View>

        {/* Enrollment Confirmation State */}
        {justEnrolledBanner ? (
          <View style={styles.confirmBanner}>
            <Ionicons
              name="checkmark-circle"
              size={20}
              color={Colors.successGreen}
            />
            <Text style={styles.confirmBannerText}>
              Enrolled in {course.title}. Ready to begin Lesson 1.
            </Text>
          </View>
        ) : null}

        {/* Overview */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Atelier Overview</Text>
          <Text style={styles.overviewText}>{course.overview}</Text>
        </View>

        {/* Learning Outcomes */}
        <View style={[styles.outcomesCard, Shadows.subtle]}>
          <Text style={styles.sectionTitle}>Learning Outcomes</Text>
          <View style={styles.outcomesList}>
            {course.outcomes.map((outcome, index) => (
              <View key={index} style={styles.outcomeRow}>
                <View style={styles.diamondBullet} />
                <Text style={styles.outcomeText}>{outcome}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Curriculum Preview */}
        <View style={styles.sectionBlock}>
          <View style={styles.curriculumHeader}>
            <Text style={styles.sectionTitle}>Curriculum Preview</Text>
            <Text style={styles.curriculumCount}>
              {progress.completed}/{course.lessons.length} completed
            </Text>
          </View>

          {course.lessons.map((lesson) => {
            const done = isLessonComplete(lesson.id);
            return (
              <TouchableOpacity
                key={lesson.id}
                activeOpacity={0.86}
                onPress={() => {
                  if (!enrolled) {
                    enrollInCourse(course.id);
                  }
                  navigation.navigate('LessonPlayer', {
                    courseId: course.id,
                    lessonId: lesson.id,
                  });
                }}
                style={[styles.lessonRow, Shadows.subtle]}
              >
                <View
                  style={[
                    styles.lessonIndex,
                    done && styles.lessonIndexDone,
                  ]}
                >
                  {done ? (
                    <Ionicons
                      name="checkmark"
                      size={16}
                      color={Colors.warmIvory}
                    />
                  ) : (
                    <Text style={styles.lessonIndexText}>{lesson.number}</Text>
                  )}
                </View>

                <View style={styles.lessonInfo}>
                  <Text style={styles.lessonTitle}>{lesson.title}</Text>
                  <View style={styles.lessonMetaRow}>
                    <Text style={styles.lessonDuration}>{lesson.duration}</Text>
                    {lesson.hasAssignment ? (
                      <Text style={styles.lessonTag}>· Assignment</Text>
                    ) : null}
                    {lesson.hasQuiz ? (
                      <Text style={styles.lessonTag}>· Quiz</Text>
                    ) : null}
                  </View>
                </View>

                <Ionicons
                  name="play-circle-outline"
                  size={24}
                  color={done ? Colors.successGreen : Colors.burgundy}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Sticky CTA */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomMeta}>
          <Text style={styles.bottomLabel}>
            {enrolled ? 'ENROLLED COURSE' : 'OPEN ENROLLMENT'}
          </Text>
          <Text style={styles.bottomSub}>
            {enrolled
              ? `${progress.percent}% complete`
              : `${course.lessonCount} guided lessons`}
          </Text>
        </View>
        <PillButton
          label={
            !enrolled
              ? 'Enrol Now'
              : progress.completed > 0
              ? 'Continue Learning'
              : 'Start Learning'
          }
          onPress={handlePrimaryAction}
          icon={
            <Ionicons
              name={enrolled ? 'play' : 'sparkles-outline'}
              size={16}
              color={Colors.warmIvory}
            />
          }
        />
      </View>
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
  heroWrap: {
    marginHorizontal: Layout.screenMargin,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heroImage: {
    width: '100%',
    height: 230,
    backgroundColor: Colors.softBlush,
  },
  heroBadgeOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerBlock: {
    paddingHorizontal: Layout.screenMargin,
    marginTop: 18,
  },
  title: {
    fontFamily: Fonts.serifBold,
    fontSize: 28,
    lineHeight: 34,
    color: Colors.charcoal,
  },
  subtitle: {
    fontFamily: Fonts.sansRegular,
    fontSize: 14.5,
    lineHeight: 21,
    color: Colors.textMuted,
    marginTop: 6,
  },
  metaStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 14,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  metaValue: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.charcoal,
    marginLeft: 5,
  },
  instructorCard: {
    marginHorizontal: Layout.screenMargin,
    marginTop: 18,
    padding: 14,
    borderRadius: Layout.cardRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  instructorAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: Colors.softBlush,
  },
  instructorInfo: {
    flex: 1,
    marginLeft: 14,
  },
  instructorOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    letterSpacing: 1.2,
    color: Colors.burgundy,
  },
  instructorName: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
    marginTop: 2,
  },
  instructorTitle: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  confirmBanner: {
    marginHorizontal: Layout.screenMargin,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: Colors.successTint,
    flexDirection: 'row',
    alignItems: 'center',
  },
  confirmBannerText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.successGreen,
    marginLeft: 8,
    flex: 1,
  },
  sectionBlock: {
    paddingHorizontal: Layout.screenMargin,
    marginTop: 24,
  },
  sectionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 20,
    color: Colors.charcoal,
  },
  overviewText: {
    fontFamily: Fonts.sansRegular,
    fontSize: 14.5,
    lineHeight: 22,
    color: Colors.textMuted,
    marginTop: 8,
  },
  outcomesCard: {
    marginHorizontal: Layout.screenMargin,
    marginTop: 22,
    padding: 18,
    borderRadius: Layout.cardRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  outcomesList: {
    marginTop: 12,
  },
  outcomeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  diamondBullet: {
    width: 7,
    height: 7,
    backgroundColor: Colors.mutedGold,
    transform: [{ rotate: '45deg' }],
    marginTop: 7,
    marginRight: 12,
  },
  outcomeText: {
    flex: 1,
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.charcoal,
  },
  curriculumHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  curriculumCount: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.burgundy,
  },
  lessonRow: {
    minHeight: 64,
    padding: 14,
    borderRadius: Layout.cardRadiusSmall,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  lessonIndex: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.softBlush,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lessonIndexDone: {
    backgroundColor: Colors.successGreen,
  },
  lessonIndexText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.burgundy,
  },
  lessonInfo: {
    flex: 1,
    marginHorizontal: 12,
  },
  lessonTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15.5,
    color: Colors.charcoal,
  },
  lessonMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  lessonDuration: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
  },
  lessonTag: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11.5,
    color: Colors.burgundy,
    marginLeft: 6,
  },
  bottomBar: {
    paddingHorizontal: Layout.screenMargin,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomMeta: {
    flex: 1,
    paddingRight: 12,
  },
  bottomLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    letterSpacing: 1.2,
    color: Colors.textMuted,
  },
  bottomSub: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15,
    color: Colors.charcoal,
    marginTop: 2,
  },
});
