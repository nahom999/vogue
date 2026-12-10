import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/types';
import { ROLE_PERMISSION_MATRIX } from '../../data/roleMockData';
import { useAppState } from '../../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { PillButton } from '../../components/PillButton';
import { StatusBadge } from '../../components/StatusBadge';

type Props = NativeStackScreenProps<RootStackParamList, 'AdminSettings'>;

export const AdminSettingsScreen: React.FC<Props> = ({ navigation }) => {
  const { platformSettings, updatePlatformSettings, auditLogs } = useAppState();
  const [schoolName, setSchoolName] = useState(platformSettings.schoolName);
  const [tagline, setTagline] = useState(platformSettings.tagline);
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Platform Settings"
        subtitle="Branding, Policies & Audit Logs"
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

        {/* Branding */}
        <View style={[styles.card, Shadows.subtle]}>
          <Text style={styles.cardTitle}>School Branding</Text>
          <Text style={styles.fieldLabel}>School Display Name</Text>
          <TextInput
            value={schoolName}
            onChangeText={setSchoolName}
            style={styles.input}
          />
          <Text style={styles.fieldLabel}>Editorial Subtitle</Text>
          <TextInput
            value={tagline}
            onChangeText={setTagline}
            style={styles.input}
          />
          <PillButton
            label="Save Branding (Demo)"
            compact
            onPress={() => {
              updatePlatformSettings({ schoolName, tagline });
              setNotice('Demo saved: Platform branding updated.');
            }}
            style={{ marginTop: 14, alignSelf: 'flex-start' }}
          />
        </View>

        {/* Policies */}
        <View style={[styles.card, Shadows.subtle]}>
          <Text style={styles.cardTitle}>Governance & Security Policies</Text>

          <View style={styles.switchRow}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.switchTitle}>
                Require Admin Approval for Courses
              </Text>
              <Text style={styles.switchSub}>
                Instructor courses stay Pending Approval until reviewed
              </Text>
            </View>
            <Switch
              value={platformSettings.requireCourseApproval}
              onValueChange={(v) =>
                updatePlatformSettings({ requireCourseApproval: v })
              }
              trackColor={{ false: Colors.border, true: Colors.burgundy }}
              thumbColor={Colors.warmIvory}
            />
          </View>

          <View style={styles.switchRow}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.switchTitle}>Allow Student Quiz Retakes</Text>
              <Text style={styles.switchSub}>
                Default assessment retake policy across courses
              </Text>
            </View>
            <Switch
              value={platformSettings.allowQuizRetakes}
              onValueChange={(v) =>
                updatePlatformSettings({ allowQuizRetakes: v })
              }
              trackColor={{ false: Colors.border, true: Colors.burgundy }}
              thumbColor={Colors.warmIvory}
            />
          </View>

          <View style={[styles.switchRow, { borderBottomWidth: 0 }]}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.switchTitle}>Daily Automated Backups</Text>
              <Text style={styles.switchSub}>
                Snapshot academic & portfolio records at 02:00 UTC
              </Text>
            </View>
            <Switch
              value={platformSettings.autoBackupEnabled}
              onValueChange={(v) =>
                updatePlatformSettings({ autoBackupEnabled: v })
              }
              trackColor={{ false: Colors.border, true: Colors.burgundy }}
              thumbColor={Colors.warmIvory}
            />
          </View>
        </View>

        {/* Role Permissions Matrix */}
        <View style={[styles.card, Shadows.subtle]}>
          <Text style={styles.cardTitle}>Role Permissions Matrix</Text>
          <Text style={styles.cardSub}>
            Enforced at route level in prototype; backend verification in next
            phase.
          </Text>
          {ROLE_PERMISSION_MATRIX.map((row, idx) => (
            <View key={idx} style={styles.permRow}>
              <Text style={styles.permCap}>{row.capability}</Text>
              <View style={styles.permBadges}>
                <StatusBadge label={`Student: ${row.student}`} tone="neutral" />
                <StatusBadge
                  label={`Instructor: ${row.instructor}`}
                  tone="blush"
                />
                <StatusBadge label={`Admin: ${row.admin}`} tone="gold" />
              </View>
            </View>
          ))}
        </View>

        {/* Login & Audit Logs */}
        <View style={[styles.card, Shadows.subtle]}>
          <Text style={styles.cardTitle}>
            Login Activity & Administrative Audit Logs
          </Text>
          {auditLogs.map((log, idx) => (
            <View
              key={log.id}
              style={[
                styles.logRow,
                idx === 0 && { borderTopWidth: 0, marginTop: 6 },
              ]}
            >
              <View style={styles.logTop}>
                <Text style={styles.logActor}>
                  {log.actor} ({log.role})
                </Text>
                <Text style={styles.logTime}>{log.timestamp}</Text>
              </View>
              <Text style={styles.logDetail}>
                {log.action} — {log.target}
              </Text>
            </View>
          ))}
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
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 14,
  },
  cardTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 18,
    color: Colors.charcoal,
  },
  cardSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 4,
    marginBottom: 8,
  },
  fieldLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
    marginTop: 12,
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
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  switchTitle: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
  switchSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  permRow: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  permCap: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.charcoal,
    marginBottom: 6,
  },
  permBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  logRow: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  logTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  logActor: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.charcoal,
  },
  logTime: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
  },
  logDetail: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
