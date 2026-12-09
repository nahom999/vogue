import React, { useEffect, useMemo, useState } from 'react';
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
import {
  CompositeNavigationProp,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import { CATEGORIES, COURSES, LEVELS } from '../data/mockData';
import { CourseCategory, CourseLevel } from '../types';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { useAppState } from '../context/AppContext';
import { EditorialHeader } from '../components/EditorialHeader';
import { CourseCard } from '../components/CourseCard';
import { PillButton } from '../components/PillButton';

type ExploreNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'ExploreTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type ExploreRouteProp = RouteProp<MainTabParamList, 'ExploreTab'>;

export const ExploreScreen: React.FC = () => {
  const navigation = useNavigation<ExploreNavProp>();
  const route = useRoute<ExploreRouteProp>();
  const { enrolledCourseIds } = useAppState();

  const [query, setQuery] = useState(route.params?.initialQuery ?? '');
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>(
    route.params?.initialCategory ?? 'All'
  );
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel>('All Levels');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  useEffect(() => {
    if (route.params?.initialCategory) {
      setSelectedCategory(route.params.initialCategory);
    }
    if (route.params?.initialQuery !== undefined) {
      setQuery(route.params.initialQuery);
    }
  }, [route.params?.initialCategory, route.params?.initialQuery]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All' || course.category === selectedCategory;
      const matchesLevel =
        selectedLevel === 'All Levels' || course.level === selectedLevel;
      const matchesQuery =
        q.length === 0 ||
        course.title.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.instructor.name.toLowerCase().includes(q);
      return matchesCategory && matchesLevel && matchesQuery;
    });
  }, [query, selectedCategory, selectedLevel]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedLevel('All Levels');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        title="Explore Courses"
        subtitle="VOGUE School of Fashion"
        rightAction={
          <TouchableOpacity
            onPress={() =>
              setViewMode((prev) => (prev === 'list' ? 'grid' : 'list'))
            }
            style={styles.toggleBtn}
            accessibilityRole="button"
            accessibilityLabel="Switch layout view"
          >
            <Ionicons
              name={viewMode === 'list' ? 'grid-outline' : 'list-outline'}
              size={20}
              color={Colors.charcoal}
            />
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Field */}
        <View style={[styles.searchField, Shadows.subtle]}>
          <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search courses, instructors, skills..."
            placeholderTextColor={Colors.textSubtle}
            style={styles.searchInput}
          />
          {query.length > 0 ? (
            <TouchableOpacity
              onPress={() => setQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              accessibilityLabel="Clear search"
            >
              <Ionicons
                name="close-circle"
                size={18}
                color={Colors.textSubtle}
              />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Category Filters */}
        <Text style={styles.filterHeading}>Category</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[styles.filterChip, active && styles.filterChipActive]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    active && styles.filterChipTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Level Filter */}
        <Text style={styles.filterHeading}>Skill Level</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {LEVELS.map((level) => {
            const active = selectedLevel === level;
            return (
              <TouchableOpacity
                key={level}
                onPress={() => setSelectedLevel(level)}
                style={[
                  styles.levelChip,
                  active && styles.levelChipActive,
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.levelChipText,
                    active && styles.levelChipTextActive,
                  ]}
                >
                  {level}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Results Metadata */}
        <View style={styles.resultsBar}>
          <Text style={styles.resultsCount}>
            {filteredCourses.length}{' '}
            {filteredCourses.length === 1 ? 'course' : 'courses'} available
          </Text>
          {selectedCategory !== 'All' ||
          selectedLevel !== 'All Levels' ||
          query.length > 0 ? (
            <TouchableOpacity onPress={resetFilters}>
              <Text style={styles.resetText}>Reset filters</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Courses Presentation */}
        {filteredCourses.length === 0 ? (
          <View style={[styles.emptyCard, Shadows.subtle]}>
            <View style={styles.emptyIconWrap}>
              <Ionicons name="sparkles-outline" size={26} color={Colors.burgundy} />
            </View>
            <Text style={styles.emptyTitle}>No matching courses found</Text>
            <Text style={styles.emptyBody}>
              Try clearing your search or selecting a broader atelier discipline.
            </Text>
            <PillButton
              label="Reset Filters"
              variant="secondary"
              compact
              onPress={resetFilters}
              style={styles.emptyBtn}
            />
          </View>
        ) : viewMode === 'list' ? (
          <View style={styles.listContainer}>
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                variant="list"
                isEnrolled={enrolledCourseIds.includes(course.id)}
                onPress={() =>
                  navigation.navigate('CourseDetails', { courseId: course.id })
                }
              />
            ))}
          </View>
        ) : (
          <View style={styles.gridContainer}>
            {filteredCourses.map((course) => (
              <TouchableOpacity
                key={course.id}
                activeOpacity={0.9}
                onPress={() =>
                  navigation.navigate('CourseDetails', { courseId: course.id })
                }
                style={[styles.gridCard, Shadows.subtle]}
              >
                <Image
                  source={course.image}
                  style={styles.gridImage}
                  resizeMode="cover"
                />
                <View style={styles.gridBody}>
                  <Text style={styles.gridCategory}>{course.category}</Text>
                  <Text style={styles.gridTitle} numberOfLines={2}>
                    {course.title}
                  </Text>
                  <Text style={styles.gridInstructor} numberOfLines={1}>
                    {course.instructor.name}
                  </Text>
                  <View style={styles.gridFooter}>
                    <View style={styles.gridRating}>
                      <Ionicons name="star" size={11} color={Colors.mutedGold} />
                      <Text style={styles.gridMeta}> {course.rating.toFixed(1)}</Text>
                    </View>
                    <Text style={styles.gridMeta}>
                      {course.lessonCount} lessons · {course.duration}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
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
  toggleBtn: {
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
    paddingBottom: 32,
  },
  searchField: {
    marginHorizontal: Layout.screenMargin,
    marginTop: 4,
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
    marginHorizontal: 10,
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    color: Colors.charcoal,
    paddingVertical: 10,
  },
  filterHeading: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: Colors.textMuted,
    paddingHorizontal: Layout.screenMargin,
    marginTop: 18,
    marginBottom: 8,
  },
  chipRow: {
    paddingHorizontal: Layout.screenMargin,
  },
  filterChip: {
    minHeight: 40,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: Colors.burgundy,
    borderColor: Colors.burgundy,
  },
  filterChipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.charcoal,
  },
  filterChipTextActive: {
    color: Colors.warmIvory,
    fontFamily: Fonts.sansSemiBold,
  },
  levelChip: {
    minHeight: 38,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    marginRight: 8,
  },
  levelChipActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  levelChipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.textMuted,
  },
  levelChipTextActive: {
    color: Colors.burgundy,
    fontFamily: Fonts.sansSemiBold,
  },
  resultsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenMargin,
    marginTop: 18,
    marginBottom: 12,
  },
  resultsCount: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.textMuted,
  },
  resetText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.burgundy,
  },
  listContainer: {
    paddingHorizontal: Layout.screenMargin,
  },
  gridContainer: {
    paddingHorizontal: Layout.screenMargin,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridCard: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: 14,
  },
  gridImage: {
    width: '100%',
    height: 118,
    backgroundColor: Colors.softBlush,
  },
  gridBody: {
    padding: 12,
  },
  gridCategory: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    color: Colors.burgundy,
  },
  gridTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15,
    lineHeight: 20,
    color: Colors.charcoal,
    marginTop: 4,
  },
  gridInstructor: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textMuted,
    marginTop: 4,
  },
  gridFooter: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  gridRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  gridMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11,
    color: Colors.textMuted,
  },
  emptyCard: {
    marginHorizontal: Layout.screenMargin,
    marginTop: 12,
    padding: 28,
    borderRadius: Layout.cardRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  emptyIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.softBlush,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
  },
  emptyBody: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 6,
  },
  emptyBtn: {
    marginTop: 18,
  },
});
