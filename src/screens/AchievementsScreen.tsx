import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/types';
import { BADGES, CERTIFICATES, COURSES } from '../data/mockData';
import { useAppState } from '../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';
import { ProgressBar } from '../components/ProgressBar';
import { PillButton } from '../components/PillButton';
import { StatusBadge } from '../components/StatusBadge';

type Props = NativeStackScreenProps<RootStackParamList, 'Achievements'>;

export const AchievementsScreen: React.FC<Props> = ({ navigation }) => {
  const { completedLessonIds, getCourseProgress, enrolledCourseIds } =
    useAppState();
  const [downloadedCertIds, setDownloadedCertIds] = useState<string[]>([]);

  const completedCourses = COURSES.filter(
    (c) =>
      enrolledCourseIds.includes(c.id) &&
      getCourseProgress(c.id).percent === 100
  );

  const totalLessonsMilestone = 10;
  const lessonMilestonePercent = Math.min(
    100,
    Math.round((completedLessonIds.length / totalLessonsMilestone) * 100)
  );

  const handleDownloadCert = (certId: string) => {
    setDownloadedCertIds((prev) =>
      prev.includes(certId) ? prev : [...prev, certId]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Achievements"
        subtitle="Milestones & Certificates"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Completion Milestones */}
        <View style={[styles.milestoneCard, Shadows.subtle]}>
          <View style={styles.milestoneTop}>
            <View>
              <Text style={styles.overline}>COMPLETION MILESTONE</Text>
              <Text style={styles.milestoneTitle}>
                VOGUE Honors Track
              </Text>
            </View>
            <StatusBadge
              label={`${completedLessonIds.length}/${totalLessonsMilestone} Lessons`}
              tone="gold"
            />
          </View>
          <ProgressBar
            progress={lessonMilestonePercent}
            color={Colors.mutedGold}
            style={{ marginTop: 14 }}
          />
          <Text style={styles.milestoneCaption}>
            Complete {Math.max(0, totalLessonsMilestone - completedLessonIds.length)}{' '}
            more studio lessons to unlock the Senior Atelier Distinction seal.
          </Text>
        </View>

        {/* Badge Cards */}
        <Text style={styles.sectionTitle}>School Badges</Text>
        <View style={styles.badgesGrid}>
          {BADGES.map((badge) => (
            <View
              key={badge.id}
              style={[
                styles.badgeCard,
                Shadows.subtle,
                !badge.unlocked && styles.badgeLocked,
              ]}
            >
              <View
                style={[
                  styles.badgeIconCircle,
                  badge.unlocked
                    ? { backgroundColor: Colors.goldTint }
                    : { backgroundColor: Colors.surfaceAlt },
                ]}
              >
                <Ionicons
                  name={
                    badge.icon === 'scissors'
                      ? 'cut-outline'
                      : badge.icon === 'award'
                      ? 'ribbon-outline'
                      : badge.icon === 'layers'
                      ? 'layers-outline'
                      : 'sparkles-outline'
                  }
                  size={22}
                  color={badge.unlocked ? '#8A6B2F' : Colors.textSubtle}
                />
              </View>
              <Text style={styles.badgeTitle}>{badge.title}</Text>
              <Text style={styles.badgeDesc}>{badge.description}</Text>
              <Text
                style={[
                  styles.badgeDate,
                  {
                    color: badge.unlocked ? Colors.successGreen : Colors.textSubtle,
                  },
                ]}
              >
                {badge.unlocked ? `Earned ${badge.earnedDate}` : 'In Progress'}
              </Text>
            </View>
          ))}
        </View>

        {/* Certificate Preview */}
        <Text style={styles.sectionTitle}>Certificate Preview</Text>
        {CERTIFICATES.map((cert) => {
          const isSaved = downloadedCertIds.includes(cert.id);
          return (
            <View key={cert.id} style={[styles.certOuter, Shadows.card]}>
              <View style={styles.certInner}>
                <View style={styles.certTopRow}>
                  <Text style={styles.certBrand}>VOGUE</Text>
                  <Ionicons
                    name="ribbon"
                    size={22}
                    color={Colors.mutedGold}
                  />
                </View>
                <Text style={styles.certSubBrand}>
                  SCHOOL OF FASHION · CERTIFICATE OF COMPLETION
                </Text>

                <Text style={styles.certPresented}>PROUDLY PRESENTED TO</Text>
                <Text style={styles.certStudent}>{cert.studentName}</Text>

                <Text style={styles.certBody}>
                  for successfully completing the studio curriculum in
                </Text>
                <Text style={styles.certCourse}>{cert.courseTitle}</Text>
                <Text style={styles.certHours}>{cert.hours}</Text>

                <View style={styles.certFooter}>
                  <View>
                    <Text style={styles.certSig}>{cert.instructorName}</Text>
                    <Text style={styles.certSigLabel}>Lead Instructor</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.certSig}>{cert.completedDate}</Text>
                    <Text style={styles.certSigLabel}>
                      ID: {cert.certificateCode}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.certActionBar}>
                <PillButton
                  label={
                    isSaved
                      ? 'Certificate Saved to Device'
                      : 'Download Certificate'
                  }
                  variant={isSaved ? 'success' : 'primary'}
                  fullWidth
                  onPress={() => handleDownloadCert(cert.id)}
                  icon={
                    <Ionicons
                      name={isSaved ? 'checkmark-circle' : 'download-outline'}
                      size={17}
                      color={Colors.warmIvory}
                    />
                  }
                />
              </View>
            </View>
          );
        })}

        {/* Completed Course History */}
        <Text style={styles.sectionTitle}>Completed Course History</Text>
        {completedCourses.map((course) => (
          <View key={course.id} style={[styles.historyRow, Shadows.subtle]}>
            <View style={styles.historyCheck}>
              <Ionicons
                name="checkmark"
                size={16}
                color={Colors.warmIvory}
              />
            </View>
            <View style={styles.historyInfo}>
              <Text style={styles.historyTitle}>{course.title}</Text>
              <Text style={styles.historyMeta}>
                {course.instructor.name} · {course.lessonCount} lessons ·{' '}
                {course.duration}
              </Text>
            </View>
            <StatusBadge label="Approved" tone="success" />
          </View>
        ))}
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
  milestoneCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginTop: 6,
  },
  milestoneTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  overline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    letterSpacing: 1.3,
    color: Colors.burgundy,
  },
  milestoneTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
    marginTop: 2,
  },
  milestoneCaption: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.textMuted,
    marginTop: 10,
  },
  sectionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 20,
    color: Colors.charcoal,
    marginTop: 24,
    marginBottom: 12,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badgeCard: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  badgeLocked: {
    opacity: 0.65,
  },
  badgeIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  badgeTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15.5,
    color: Colors.charcoal,
  },
  badgeDesc: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.textMuted,
    marginTop: 4,
  },
  badgeDate: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11,
    marginTop: 10,
  },
  certOuter: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.mutedGold,
    padding: 12,
  },
  certInner: {
    borderWidth: 1.5,
    borderColor: Colors.mutedGold,
    borderRadius: 14,
    backgroundColor: Colors.warmIvory,
    padding: 18,
  },
  certTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  certBrand: {
    fontFamily: Fonts.serifBold,
    fontSize: 22,
    letterSpacing: 4,
    color: Colors.charcoal,
  },
  certSubBrand: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 9.5,
    letterSpacing: 1.5,
    color: '#8A6B2F',
    marginTop: 4,
  },
  certPresented: {
    fontFamily: Fonts.sansMedium,
    fontSize: 10,
    letterSpacing: 1.4,
    color: Colors.textMuted,
    marginTop: 18,
  },
  certStudent: {
    fontFamily: Fonts.serifBold,
    fontSize: 26,
    color: Colors.charcoal,
    marginTop: 4,
  },
  certBody: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 8,
  },
  certCourse: {
    fontFamily: Fonts.serifItalic,
    fontSize: 19,
    color: Colors.burgundy,
    marginTop: 4,
  },
  certHours: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 4,
  },
  certFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.borderStrong,
  },
  certSig: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
  certSigLabel: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  certActionBar: {
    marginTop: 12,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  historyCheck: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.successGreen,
    justifyContent: 'center',
    alignItems: 'center',
  },
  historyInfo: {
    flex: 1,
    marginHorizontal: 12,
  },
  historyTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15.5,
    color: Colors.charcoal,
  },
  historyMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
