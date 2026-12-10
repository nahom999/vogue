import React, { useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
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

export const AdminProfileScreen: React.FC = () => {
  const {
    currentAccount,
    auditLogs,
    updateCurrentAccountProfile,
    logout,
  } = useAppState();

  const [editOpen, setEditOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState(
    currentAccount?.displayName ?? 'Helena'
  );
  const [titleDraft, setTitleDraft] = useState(
    currentAccount?.title ?? 'Dean of Academic Operations · VOGUE'
  );
  const [newPass, setNewPass] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        title="Administrator Profile"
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
            label="ADMINISTRATOR"
            tone="gold"
            style={{ marginTop: 12 }}
          />
          <Text style={styles.name}>
            {currentAccount?.displayName ?? 'Helena'}
          </Text>
          <Text style={styles.roleTitle}>
            {currentAccount?.title ?? 'Dean of Academic Operations · VOGUE'}
          </Text>
          <Text style={styles.email}>
            {currentAccount?.email ?? 'admin@vogue.edu'}
          </Text>

          <PillButton
            label="Edit Profile"
            variant="secondary"
            compact
            onPress={() => setEditOpen(true)}
            style={{ marginTop: 14 }}
          />
        </View>

        <Text style={styles.sectionTitle}>Recent Account Activity</Text>
        <View style={[styles.card, Shadows.subtle]}>
          {auditLogs.slice(0, 4).map((log, idx) => (
            <View
              key={log.id}
              style={[
                styles.logRow,
                idx > 0 && {
                  borderTopWidth: 1,
                  borderTopColor: Colors.border,
                },
              ]}
            >
              <Text style={styles.logAction}>
                {log.action} · {log.target}
              </Text>
              <Text style={styles.logTime}>
                {log.actor} · {log.timestamp}
              </Text>
            </View>
          ))}
        </View>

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

      {/* Edit Modal */}
      <Modal
        visible={editOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setEditOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Administrator</Text>
              <TouchableOpacity
                onPress={() => setEditOpen(false)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>
            <Text style={styles.fieldLabel}>Full Name</Text>
            <TextInput
              value={nameDraft}
              onChangeText={setNameDraft}
              style={styles.input}
            />
            <Text style={styles.fieldLabel}>Role Title</Text>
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
                  displayName: nameDraft.trim() || 'Helena',
                  title: titleDraft.trim(),
                });
                setEditOpen(false);
                setNotice('Demo saved: Administrator profile updated.');
              }}
              style={{ marginTop: 18 }}
            />
          </View>
        </View>
      </Modal>

      {/* Password Modal */}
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
            <PillButton
              label="Update Password (Demo)"
              fullWidth
              onPress={() => {
                setNewPass('');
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
  email: {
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
  logRow: {
    paddingVertical: 11,
  },
  logAction: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.charcoal,
  },
  logTime: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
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
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    color: Colors.charcoal,
  },
});
