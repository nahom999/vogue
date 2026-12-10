import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { PlatformAnnouncement } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Announcements'>;

const AUDIENCES: PlatformAnnouncement['audience'][] = [
  'All Users',
  'Students',
  'Instructors',
  'Selected Course',
];

const CATEGORIES: PlatformAnnouncement['category'][] = [
  'Deadline Reminder',
  'Exam Notice',
  'New Course',
  'Account Activation',
  'Platform Update',
];

export const AnnouncementsScreen: React.FC<Props> = ({ navigation }) => {
  const { announcements, sendAnnouncement } = useAppState();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [audience, setAudience] =
    useState<PlatformAnnouncement['audience']>('All Users');
  const [category, setCategory] =
    useState<PlatformAnnouncement['category']>('Deadline Reminder');
  const [notice, setNotice] = useState<string | null>(null);

  const handleSend = () => {
    sendAnnouncement({
      title: title.trim() || 'VOGUE School Notice',
      body:
        body.trim() ||
        'Please review updated assessment deadlines in your course dashboard.',
      audience,
      category,
      courseTitle:
        audience === 'Selected Course' ? 'Pattern Making 101' : undefined,
    });
    setTitle('');
    setBody('');
    setNotice(`Demo broadcast sent to ${audience}.`);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Announcements"
        subtitle="Broadcasts & Notices"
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

        <View style={[styles.card, Shadows.card]}>
          <Text style={styles.cardTitle}>Compose Broadcast</Text>

          <Text style={styles.fieldLabel}>Audience</Text>
          <View style={styles.chipsWrap}>
            {AUDIENCES.map((aud) => (
              <TouchableOpacity
                key={aud}
                onPress={() => setAudience(aud)}
                style={[styles.chip, audience === aud && styles.chipActive]}
              >
                <Text
                  style={[
                    styles.chipText,
                    audience === aud && styles.chipTextActive,
                  ]}
                >
                  {aud}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.fieldLabel}>Notice Type</Text>
          <View style={styles.chipsWrap}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategory(cat)}
                style={[styles.chip, category === cat && styles.chipActive]}
              >
                <Text
                  style={[
                    styles.chipText,
                    category === cat && styles.chipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.fieldLabel}>Headline</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="e.g., Final Jury Review Schedule"
            placeholderTextColor={Colors.textSubtle}
            style={styles.input}
          />

          <Text style={styles.fieldLabel}>Message</Text>
          <TextInput
            value={body}
            onChangeText={setBody}
            multiline
            placeholder="Write announcement details..."
            placeholderTextColor={Colors.textSubtle}
            style={[styles.input, { minHeight: 82, textAlignVertical: 'top' }]}
          />

          <PillButton
            label="Send Announcement (Demo)"
            fullWidth
            onPress={handleSend}
            style={{ marginTop: 16 }}
          />
        </View>

        <Text style={styles.historyTitle}>Recent Broadcasts</Text>
        {announcements.map((ann) => (
          <View key={ann.id} style={[styles.historyCard, Shadows.subtle]}>
            <View style={styles.topRow}>
              <StatusBadge label={ann.audience} tone="blush" />
              <StatusBadge label={ann.category} tone="neutral" />
            </View>
            <Text style={styles.annTitle}>{ann.title}</Text>
            <Text style={styles.annBody}>{ann.body}</Text>
            <Text style={styles.annMeta}>
              {ann.sentBy} · {ann.sentAt}
            </Text>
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
  },
  cardTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
  },
  fieldLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
    marginTop: 14,
    marginBottom: 6,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  chipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
  },
  chipTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.burgundy,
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
  historyTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
    marginTop: 22,
    marginBottom: 10,
  },
  historyCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: 'row',
    gap: 8,
  },
  annTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16.5,
    color: Colors.charcoal,
    marginTop: 8,
  },
  annBody: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textMuted,
    marginTop: 4,
  },
  annMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
    marginTop: 8,
  },
});
