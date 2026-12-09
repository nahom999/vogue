import React, { useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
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
import { COURSES, STUDENT_PROFILE } from '../data/mockData';
import { useAppState } from '../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';
import { StatusBadge } from '../components/StatusBadge';

type ProfileNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'ProfileTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<ProfileNavProp>();
  const {
    enrolledCourseIds,
    getCourseProgress,
    portfolioProjects,
    unreadNotificationCount,
  } = useAppState();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [studyReminders, setStudyReminders] = useState(true);
  const [feedbackAlerts, setFeedbackAlerts] = useState(true);
  const [captionsDefault, setCaptionsDefault] = useState(false);

  const completedCoursesCount = COURSES.filter(
    (c) =>
      enrolledCourseIds.includes(c.id) &&
      getCourseProgress(c.id).percent === 100
  ).length;

  const menuItems = [
    {
      id: 'achievements',
      icon: 'ribbon-outline' as const,
      title: 'Achievements & Certificates',
      subtitle: 'Milestones, earned badges & diploma preview',
      accentBg: Colors.goldTint,
      accentColor: '#8A6B2F',
      onPress: () => navigation.navigate('Achievements'),
    },
    {
      id: 'portfolio',
      icon: 'images-outline' as const,
      title: 'Student Portfolio',
      subtitle: `${portfolioProjects.length} curated editorial projects`,
      accentBg: Colors.softBlush,
      accentColor: Colors.burgundy,
      onPress: () => navigation.navigate('Portfolio'),
    },
    {
      id: 'notifications',
      icon: 'notifications-outline' as const,
      title: 'Notifications',
      subtitle:
        unreadNotificationCount > 0
          ? `${unreadNotificationCount} unread studio alerts`
          : 'All atelier alerts reviewed',
      accentBg: Colors.surfaceAlt,
      accentColor: Colors.charcoal,
      badge: unreadNotificationCount,
      onPress: () => navigation.navigate('Notifications'),
    },
    {
      id: 'settings',
      icon: 'options-outline' as const,
      title: 'Atelier Preferences',
      subtitle: 'Reminders, feedback alerts & playback defaults',
      accentBg: Colors.surfaceAlt,
      accentColor: Colors.charcoal,
      onPress: () => setSettingsOpen(true),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        title="Student Profile"
        subtitle="VOGUE School of Fashion"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Student Identity Card */}
        <View style={[styles.profileCard, Shadows.card]}>
          <Image
            source={STUDENT_PROFILE.avatar}
            style={styles.avatar}
            resizeMode="cover"
          />
          <StatusBadge
            label={STUDENT_PROFILE.program}
            tone="blush"
            style={{ marginTop: 12 }}
          />
          <Text style={styles.studentName}>{STUDENT_PROFILE.name}</Text>
          <Text style={styles.studentHandle}>
            {STUDENT_PROFILE.handle} · {STUDENT_PROFILE.cohort}
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{completedCoursesCount}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{enrolledCourseIds.length}</Text>
              <Text style={styles.statLabel}>Enrolled</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {STUDENT_PROFILE.hoursStudied}h
              </Text>
              <Text style={styles.statLabel}>Studied</Text>
            </View>
          </View>
        </View>

        {/* Navigation Links */}
        <Text style={styles.sectionHeading}>Academic Records</Text>
        <View style={styles.menuList}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              onPress={item.onPress}
              style={[styles.menuRow, Shadows.subtle]}
            >
              <View
                style={[
                  styles.menuIconWrap,
                  { backgroundColor: item.accentBg },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={item.accentColor}
                />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSub}>{item.subtitle}</Text>
              </View>
              {item.badge && item.badge > 0 ? (
                <View style={styles.unreadPill}>
                  <Text style={styles.unreadPillText}>{item.badge}</Text>
                </View>
              ) : null}
              <Ionicons
                name="chevron-forward"
                size={19}
                color={Colors.textMuted}
              />
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.replace('Login')}
            style={[styles.menuRow, Shadows.subtle]}
          >
            <View
              style={[
                styles.menuIconWrap,
                { backgroundColor: Colors.softBlush },
              ]}
            >
              <Ionicons
                name="log-out-outline"
                size={20}
                color={Colors.burgundy}
              />
            </View>
            <View style={styles.menuText}>
              <Text style={[styles.menuTitle, { color: Colors.burgundy }]}>
                Sign Out
              </Text>
              <Text style={styles.menuSub}>
                Return to VOGUE School of Fashion login
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={19}
              color={Colors.burgundy}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Settings Sheet Modal */}
      <Modal
        visible={settingsOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setSettingsOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Student Preferences</Text>
              <TouchableOpacity
                onPress={() => setSettingsOpen(false)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>

            <View style={styles.prefRow}>
              <View style={styles.prefInfo}>
                <Text style={styles.prefTitle}>Studio Study Reminders</Text>
                <Text style={styles.prefSub}>
                  Receive scheduled reminders from VOGUE School of Fashion
                </Text>
              </View>
              <Switch
                value={studyReminders}
                onValueChange={setStudyReminders}
                trackColor={{ false: Colors.border, true: Colors.burgundy }}
                thumbColor={Colors.warmIvory}
              />
            </View>

            <View style={styles.prefRow}>
              <View style={styles.prefInfo}>
                <Text style={styles.prefTitle}>Instructor Critique Alerts</Text>
                <Text style={styles.prefSub}>
                  Notify when Amara K. reviews a submission
                </Text>
              </View>
              <Switch
                value={feedbackAlerts}
                onValueChange={setFeedbackAlerts}
                trackColor={{ false: Colors.border, true: Colors.burgundy }}
                thumbColor={Colors.warmIvory}
              />
            </View>

            <View style={[styles.prefRow, { borderBottomWidth: 0 }]}>
              <View style={styles.prefInfo}>
                <Text style={styles.prefTitle}>Lesson Captions by Default</Text>
                <Text style={styles.prefSub}>
                  Show English & French terminology subtitles
                </Text>
              </View>
              <Switch
                value={captionsDefault}
                onValueChange={setCaptionsDefault}
                trackColor={{ false: Colors.border, true: Colors.burgundy }}
                thumbColor={Colors.warmIvory}
              />
            </View>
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
  scrollContent: {
    paddingHorizontal: Layout.screenMargin,
    paddingBottom: 32,
  },
  profileCard: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 22,
    alignItems: 'center',
    marginTop: 6,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 2,
    borderColor: Colors.mutedGold,
    backgroundColor: Colors.softBlush,
  },
  studentName: {
    fontFamily: Fonts.serifBold,
    fontSize: 25,
    color: Colors.charcoal,
    marginTop: 10,
  },
  studentHandle: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 3,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontFamily: Fonts.serifBold,
    fontSize: 22,
    color: Colors.charcoal,
  },
  statLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.border,
  },
  sectionHeading: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 20,
    color: Colors.charcoal,
    marginTop: 24,
    marginBottom: 12,
  },
  menuList: {
    gap: 10,
  },
  menuRow: {
    minHeight: 70,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    flex: 1,
    marginHorizontal: 14,
  },
  menuTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    color: Colors.charcoal,
  },
  menuSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  unreadPill: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.burgundy,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginRight: 8,
  },
  unreadPillText: {
    fontFamily: Fonts.sansBold,
    fontSize: 11,
    color: Colors.warmIvory,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlayDark,
    justifyContent: 'flex-end',
  },
  modalSheet: {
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
    marginBottom: 12,
  },
  modalTitle: {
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
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  prefInfo: {
    flex: 1,
    paddingRight: 14,
  },
  prefTitle: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 14.5,
    color: Colors.charcoal,
  },
  prefSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
