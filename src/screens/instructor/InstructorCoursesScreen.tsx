import React, { useMemo, useState } from 'react';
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
import {
  InstructorTabParamList,
  RootStackParamList,
} from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { CourseStatus } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type NavProp = CompositeNavigationProp<
  BottomTabNavigationProp<InstructorTabParamList, 'InstructorCoursesTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type StatusFilter = 'All' | CourseStatus;

export const InstructorCoursesScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { currentAccount, courses, students, updateCourseStatus } =
    useAppState();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');

  const instructorName = currentAccount?.displayName ?? 'Abeba';
  const myCourses = useMemo(
    () =>
      courses.filter(
        (c) =>
          (c.instructor.name === instructorName ||
            c.instructor.id === 'inst-amara') &&
          (statusFilter === 'All' || (c.status ?? 'Published') === statusFilter) &&
          (query.trim().length === 0 ||
            c.title.toLowerCase().includes(query.trim().toLowerCase()) ||
            c.category.toLowerCase().includes(query.trim().toLowerCase()))
      ),
    [courses, instructorName, query, statusFilter]
  );

  const badgeTone = (status?: CourseStatus) => {
    switch (status) {
      case 'Draft':
        return 'neutral' as const;
      case 'Pending Approval':
        return 'gold' as const;
      case 'Archived':
        return 'neutral' as const;
      default:
        return 'success' as const;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        title="My Courses"
        subtitle="Faculty Course Management"
        rightAction={
          <TouchableOpacity
            onPress={() => navigation.navigate('ManageCourse')}
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="Create new course"
          >
            <Ionicons name="add" size={22} color={Colors.warmIvory} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search */}
        <View style={[styles.searchBox, Shadows.subtle]}>
          <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search assigned courses..."
            placeholderTextColor={Colors.textSubtle}
            style={styles.searchInput}
          />
        </View>

        {/* Status Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsScroll}
        >
          {(['All', 'Published', 'Pending Approval', 'Draft'] as StatusFilter[]).map(
            (item) => {
              const active = statusFilter === item;
              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setStatusFilter(item)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            }
          )}
        </ScrollView>

        <View style={styles.list}>
          {myCourses.length === 0 ? (
            <View style={[styles.emptyCard, Shadows.subtle]}>
              <Text style={styles.emptyTitle}>No courses match this filter</Text>
              <Text style={styles.emptySub}>
                Create a new VOGUE course draft or reset the status filter.
              </Text>
              <PillButton
                label="Create Course"
                compact
                onPress={() => navigation.navigate('ManageCourse')}
                style={{ marginTop: 14 }}
              />
            </View>
          ) : (
            myCourses.map((course) => {
              const status = course.status ?? 'Published';
              const enrolledCount = students.filter((s) =>
                s.enrolledCourseIds.includes(course.id)
              ).length;

              return (
                <View key={course.id} style={[styles.courseCard, Shadows.card]}>
                  <TouchableOpacity
                    activeOpacity={0.88}
                    onPress={() =>
                      navigation.navigate('ManageCourse', {
                        courseId: course.id,
                      })
                    }
                    style={styles.cardHeaderRow}
                  >
                    <Image
                      source={course.image}
                      style={styles.thumb}
                      resizeMode="cover"
                    />
                    <View style={styles.cardMeta}>
                      <View style={styles.topRow}>
                        <StatusBadge
                          label={status}
                          tone={badgeTone(status)}
                        />
                        <Text style={styles.levelText}>{course.level}</Text>
                      </View>
                      <Text style={styles.courseTitle}>{course.title}</Text>
                      <Text style={styles.courseStats}>
                        {course.lessons.length} lessons · {enrolledCount}{' '}
                        enrolled · {course.duration}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <View style={styles.actionsRow}>
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('ManageLessons', {
                          courseId: course.id,
                        })
                      }
                      style={styles.miniAction}
                    >
                      <Ionicons
                        name="layers-outline"
                        size={15}
                        color={Colors.burgundy}
                      />
                      <Text style={styles.miniActionText}>Lessons</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('CourseStudents', {
                          courseId: course.id,
                        })
                      }
                      style={styles.miniAction}
                    >
                      <Ionicons
                        name="people-outline"
                        size={15}
                        color={Colors.burgundy}
                      />
                      <Text style={styles.miniActionText}>Students</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() =>
                        updateCourseStatus(
                          course.id,
                          status === 'Published' ? 'Draft' : 'Pending Approval'
                        )
                      }
                      style={styles.miniAction}
                    >
                      <Ionicons
                        name={
                          status === 'Published'
                            ? 'eye-off-outline'
                            : 'paper-plane-outline'
                        }
                        size={15}
                        color={Colors.charcoal}
                      />
                      <Text
                        style={[
                          styles.miniActionText,
                          { color: Colors.charcoal },
                        ]}
                      >
                        {status === 'Published' ? 'Unpublish' : 'Submit'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}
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
  searchBox: {
    marginHorizontal: Layout.screenMargin,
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
  chipsScroll: {
    paddingHorizontal: Layout.screenMargin,
    marginTop: 14,
    marginBottom: 16,
  },
  chip: {
    minHeight: 38,
    paddingHorizontal: 15,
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
  courseCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 14,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: 12,
    backgroundColor: Colors.softBlush,
  },
  cardMeta: {
    flex: 1,
    marginLeft: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  levelText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11.5,
    color: Colors.textMuted,
  },
  courseTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
    marginTop: 5,
  },
  courseStats: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 3,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 8,
  },
  miniAction: {
    flex: 1,
    minHeight: 38,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  miniActionText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.burgundy,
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
    textAlign: 'center',
    marginTop: 6,
  },
});
