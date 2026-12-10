import React, { useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { IMAGES } from '../../data/mockData';
import { useAppState } from '../../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

export const InstructorProfileScreen: React.FC = () => {
  const {
    currentAccount,
    courses,
    updateCurrentAccountProfile,
    logout,
  } = useAppState();

  const [editOpen, setEditOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState(
    currentAccount?.displayName ?? 'Abeba'
  );
  const [titleDraft, setTitleDraft] = useState(
    currentAccount?.title ?? 'Master Pattern Cutter & Creative Director'
  );
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [notifySubs, setNotifySubs] = useState(true);
  const [notifyQuestions, setNotifyQuestions] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const assignedCourses = courses.filter(
    (c) =>
      c.instructor.name === (currentAccount?.displayName ?? 'Abeba') ||
      c.instructor.id === 'inst-amara'
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        title="Instructor Profile"
        subtitle="VOGUE School of Fashion"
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

        <View style={[styles.profileCard, Shadows.card]}>
          <Image
            source={currentAccount?.avatar ?? IMAGES.instructorAmara}
            style={styles.avatar}
            resizeMode="cover"
          />
          <StatusBadge
            label="INSTRUCTOR / LECTURER"
            tone="burgundy"
            style={{ marginTop: 12 }}
          />
          <Text style={styles.name}>
            {currentAccount?.displayName ?? 'Abeba'}
          </Text>
          <Text style={styles.roleTitle}>
            {currentAccount?.title ??
              'Master Pattern Cutter & Creative Director'}
          </Text>
          <Text style={styles.emailText}>
            {currentAccount?.email ?? 'abeba@vogue.edu'}
          </Text>

          <PillButton
            label="Edit Profile"
            variant="secondary"
            compact
            onPress={() => setEditOpen(true)}
            style={{ marginTop: 14 }}
          />
        </View>

        {/* Assigned Subjects */}
        <Text style={styles.sectionTitle}>Assigned Subjects & Courses</Text>
        <View style={[styles.card, Shadows.subtle]}>
          {assignedCourses.map((course, idx) => (
            <View
              key={course.id}
              style={[
                styles.subjectRow,
                idx > 0 && {
                  borderTopWidth: 1,
                  borderTopColor: Colors.border,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.subjectTitle}>{course.title}</Text>
                <Text style={styles.subjectMeta}>
                  {course.category} · {course.level} · {course.lessons.length}{' '}
                  lessons
                </Text>
              </View>
              <StatusBadge
                label={course.status ?? 'Published'}
                tone={course.status === 'Pending Approval' ? 'gold' : 'success'}
              />
            </View>
          ))}
        </View>

        {/* Notification Preferences */}
        <Text style={styles.sectionTitle}>Notification Preferences</Text>
        <View style={[styles.card, Shadows.subtle]}>
          <View style={styles.prefRow}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={styles.prefTitle}>New Submission Alerts</Text>
              <Text style={styles.prefSub}>
                Notify when students upload studio assignments
              </Text>
            </View>
            <Switch
              value={notifySubs}
              onValueChange={setNotifySubs}
              trackColor={{ false: Colors.border, true: Colors.burgundy }}
              thumbColor={Colors.warmIvory}
            />
          </View>
          <View
            style={[
              styles.prefRow,
              { borderTopWidth: 1, borderTopColor: Colors.border },
            ]}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text style={styles.prefTitle}>Student Q&A Alerts</Text>
              <Text style={styles.prefSub}>
                Notify on lesson discussion questions
              </Text>
            </View>
            <Switch
              value={notifyQuestions}
              onValueChange={setNotifyQuestions}
              trackColor={{ false: Colors.border, true: Colors.burgundy }}
              thumbColor={Colors.warmIvory}
            />
          </View>
        </View>

        {/* Account Actions */}
        <View style={styles.actionsWrap}>
          <PillButton
            label="Change Password (Demo)"
            variant="outline"
            fullWidth
            onPress={() => setPassOpen(true)}
          />
          <PillButton
            label="Log Out"
            variant="primary"
            fullWidth
            onPress={logout}
            icon={
              <Ionicons
                name="log-out-outline"
                size={18}
                color={Colors.warmIvory}
              />
            }
          />
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={editOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setEditOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Instructor Profile</Text>
              <TouchableOpacity
                onPress={() => setEditOpen(false)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>

            <Text style={styles.fieldLabel}>Display Name</Text>
            <TextInput
              value={nameDraft}
              onChangeText={setNameDraft}
              style={styles.input}
            />

            <Text style={styles.fieldLabel}>Academic Title</Text>
            <TextInput
              value={titleDraft}
              onChangeText={setTitleDraft}
              style={styles.input}
            />

            <PillButton
              label="Save Changes (Demo)"
              fullWidth
              onPress={() => {
                updateCurrentAccountProfile({
                  displayName: nameDraft.trim() || 'Abeba',
                  title: titleDraft.trim(),
                });
                setEditOpen(false);
                setNotice('Demo saved: Instructor profile updated.');
              }}
              style={{ marginTop: 18 }}
            />
          </View>
        </View>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        visible={passOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setPassOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Change Password</Text>
              <TouchableOpacity
                onPress={() => setPassOpen(false)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>
            <Text style={styles.fieldLabel}>New Password</Text>
            <TextInput
              value={newPass}
              onChangeText={setNewPass}
              secureTextEntry
              placeholder="Enter new password"
              placeholderTextColor={Colors.textSubtle}
              style={styles.input}
            />
            <Text style={styles.fieldLabel}>Confirm Password</Text>
            <TextInput
              value={confirmPass}
              onChangeText={setConfirmPass}
              secureTextEntry
              placeholder="Confirm new password"
              placeholderTextColor={Colors.textSubtle}
              style={styles.input}
            />
            <PillButton
              label="Update Password (Demo)"
              fullWidth
              onPress={() => {
                setNewPass('');
                setConfirmPass('');
                setPassOpen(false);
                setNotice('Demo updated: Password change simulated.');
              }}
              style={{ marginTop: 18 }}
            />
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
  profileCard: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: Colors.mutedGold,
    backgroundColor: Colors.softBlush,
  },
  name: {
    fontFamily: Fonts.serifBold,
    fontSize: 24,
    color: Colors.charcoal,
    marginTop: 10,
  },
  roleTitle: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 3,
  },
  emailText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.burgundy,
    marginTop: 4,
  },
  sectionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
    marginTop: 22,
    marginBottom: 10,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  subjectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 10,
  },
  subjectTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15.5,
    color: Colors.charcoal,
  },
  subjectMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  prefTitle: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 14,
    color: Colors.charcoal,
  },
  prefSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  actionsWrap: {
    marginTop: 22,
    gap: 10,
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
  fieldLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
    marginTop: 14,
    marginBottom: 6,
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
});
