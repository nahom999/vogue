import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Course } from '../types';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { StatusBadge } from './StatusBadge';

interface CourseCardProps {
  course: Course;
  onPress: () => void;
  variant?: 'featured' | 'horizontal' | 'list';
  isEnrolled?: boolean;
  style?: ViewStyle;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onPress,
  variant = 'list',
  isEnrolled = false,
  style,
}) => {
  if (variant === 'featured') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        style={[styles.featuredCard, Shadows.card, style]}
        accessibilityRole="button"
        accessibilityLabel={`Open featured course ${course.title}`}
      >
        <Image source={course.image} style={styles.featuredImage} resizeMode="cover" />
        <View style={styles.featuredBody}>
          <View style={styles.metaTopRow}>
            <StatusBadge label={course.category.toUpperCase()} tone="blush" />
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={13} color={Colors.mutedGold} />
              <Text style={styles.ratingText}>
                {course.rating.toFixed(1)} ({course.reviewCount})
              </Text>
            </View>
          </View>
          <Text style={styles.featuredTitle}>{course.title}</Text>
          <Text style={styles.featuredSubtitle} numberOfLines={2}>
            {course.subtitle}
          </Text>
          <View style={styles.featuredFooter}>
            <View style={styles.instructorMini}>
              <Image
                source={course.instructor.avatar}
                style={styles.miniAvatar}
                resizeMode="cover"
              />
              <Text style={styles.instructorName}>{course.instructor.name}</Text>
            </View>
            <Text style={styles.metaText}>
              {course.lessonCount} lessons · {course.duration}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  if (variant === 'horizontal') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        style={[styles.horizontalCard, Shadows.subtle, style]}
        accessibilityRole="button"
        accessibilityLabel={`Open course ${course.title}`}
      >
        <Image source={course.image} style={styles.horizontalImage} resizeMode="cover" />
        <View style={styles.horizontalBody}>
          <View style={styles.metaTopRow}>
            <Text style={styles.categoryOverline}>{course.category}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={12} color={Colors.mutedGold} />
              <Text style={styles.ratingTextSmall}>{course.rating.toFixed(1)}</Text>
            </View>
          </View>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {course.title}
          </Text>
          <Text style={styles.instructorSmall} numberOfLines={1}>
            with {course.instructor.name}
          </Text>
          <View style={styles.divider} />
          <View style={styles.bottomRow}>
            <Text style={styles.metaText}>
              {course.lessonCount} lessons · {course.duration}
            </Text>
            {isEnrolled ? <StatusBadge label="Enrolled" tone="success" /> : null}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[styles.listCard, Shadows.subtle, style]}
      accessibilityRole="button"
      accessibilityLabel={`Open course ${course.title}`}
    >
      <Image source={course.image} style={styles.listImage} resizeMode="cover" />
      <View style={styles.listBody}>
        <View style={styles.metaTopRow}>
          <Text style={styles.categoryOverline}>{course.category}</Text>
          <StatusBadge label={course.level} tone="neutral" />
        </View>
        <Text style={styles.listTitle} numberOfLines={2}>
          {course.title}
        </Text>
        <Text style={styles.instructorSmall}>
          {course.instructor.name} · {course.instructor.title}
        </Text>
        <View style={styles.listFooter}>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={13} color={Colors.mutedGold} />
            <Text style={styles.ratingTextSmall}>{course.rating.toFixed(1)}</Text>
            <Text style={styles.dot}>·</Text>
            <Text style={styles.metaText}>{course.lessonCount} lessons</Text>
            <Text style={styles.dot}>·</Text>
            <Text style={styles.metaText}>{course.duration}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  featuredCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: 196,
    backgroundColor: Colors.softBlush,
  },
  featuredBody: {
    padding: 16,
  },
  featuredTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 21,
    color: Colors.charcoal,
    marginTop: 10,
  },
  featuredSubtitle: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textMuted,
    marginTop: 4,
  },
  featuredFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  instructorMini: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    marginRight: 8,
    backgroundColor: Colors.softBlush,
  },
  instructorName: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.charcoal,
  },
  horizontalCard: {
    width: 244,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginRight: 14,
  },
  horizontalImage: {
    width: '100%',
    height: 138,
    backgroundColor: Colors.softBlush,
  },
  horizontalBody: {
    padding: 14,
  },
  categoryOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: Colors.burgundy,
  },
  cardTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    lineHeight: 22,
    color: Colors.charcoal,
    marginTop: 6,
  },
  instructorSmall: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 10,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: 14,
  },
  listImage: {
    width: '100%',
    height: 172,
    backgroundColor: Colors.softBlush,
  },
  listBody: {
    padding: 16,
  },
  listTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    lineHeight: 24,
    color: Colors.charcoal,
    marginTop: 8,
  },
  listFooter: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  metaTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.charcoal,
    marginLeft: 4,
  },
  ratingTextSmall: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
    marginLeft: 4,
  },
  metaText: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
  },
  dot: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textSubtle,
    marginHorizontal: 6,
  },
});
