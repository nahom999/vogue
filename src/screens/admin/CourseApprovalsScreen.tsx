import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'CourseApprovals'>;

export const CourseApprovalsScreen: React.FC<Props> = ({ navigation }) => {
  const { courses, updateCourseStatus } = useAppState();
  const [notice, setNotice] = useState<string | null>(null);

  const pendingCourses = courses.filter(
    (c) => c.status === 'Pending Approval'
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Course Approvals"
        subtitle={`${pendingCourses.length} Awaiting Review`}
        onBack={() => navigation.goBack()}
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

        {pendingCourses.length === 0 ? (
          <View style={[styles.emptyCard, Shadows.subtle]}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="checkmark-done-outline"
                size={28}
                color={Colors.successGreen}
              />
            </View>
            <Text style={styles.emptyTitle}>All course submissions reviewed</Text>
            <Text style={styles.emptyBody}>
              When an instructor submits a new syllabus or update for
              publication, it will appear here for Dean approval.
            </Text>
          </View>
        ) : (
          pendingCourses.map((course) => (
            <View key={course.id} style={[styles.card, Shadows.card]}>
              <Image
                source={course.image}
                style={styles.hero}
                resizeMode="cover"
              />
              <View style={styles.body}>
                <View style={styles.topRow}>
                  <StatusBadge label="Pending Approval" tone="gold" />
                  <Text style={styles.meta}>
                    {course.category} · {course.level}
                  </Text>
                </View>

                <Text style={styles.title}>{course.title}</Text>
                <Text style={styles.instructor}>
                  Submitted by {course.instructor.name} ·{' '}
                  {course.lessons.length} lessons ({course.duration})
                </Text>
                <Text style={styles.overview}>{course.overview}</Text>

                <Text style={styles.outcomesLabel}>LEARNING OBJECTIVES</Text>
                {course.outcomes.map((o, idx) => (
                  <Text key={idx} style={styles.outcomeItem}>
                    • {o}
                  </Text>
                ))}

                <View style={styles.actions}>
                  <PillButton
                    label="Approve & Publish (Demo)"
                    variant="success"
                    fullWidth
                    onPress={() => {
                      updateCourseStatus(course.id, 'Published');
                      setNotice(
                        `Demo approved: "${course.title}" is now Published to students.`
                      );
                    }}
                  />
                  <PillButton
                    label="Return to Draft (Demo)"
                    variant="outline"
                    fullWidth
                    onPress={() => {
                      updateCourseStatus(course.id, 'Draft');
                      setNotice(
                        `Demo returned: "${course.title}" moved back to Draft.`
                      );
                    }}
                  />
                </View>
              </View>
            </View>
          ))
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
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 28,
    alignItems: 'center',
    marginTop: 12,
  },
  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: Colors.successTint,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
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
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: 16,
  },
  hero: {
    width: '100%',
    height: 170,
    backgroundColor: Colors.softBlush,
  },
  body: {
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  meta: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
  },
  title: {
    fontFamily: Fonts.serifBold,
    fontSize: 21,
    color: Colors.charcoal,
    marginTop: 10,
  },
  instructor: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.burgundy,
    marginTop: 4,
  },
  overview: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textMuted,
    marginTop: 8,
  },
  outcomesLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.2,
    color: Colors.burgundy,
    marginTop: 14,
    marginBottom: 6,
  },
  outcomeItem: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.charcoal,
    marginBottom: 3,
  },
  actions: {
    marginTop: 16,
    gap: 10,
  },
});
