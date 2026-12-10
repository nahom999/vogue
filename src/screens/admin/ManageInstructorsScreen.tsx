import React, { useMemo, useState } from 'react';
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
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { InstructorAccountRecord } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'ManageInstructors'>;

export const ManageInstructorsScreen: React.FC<Props> = ({ navigation }) => {
  const {
    instructors,
    courses,
    updateInstructorAccount,
    toggleInstructorStatus,
    assignInstructorToCourse,
  } = useAppState();

  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<InstructorAccountRecord | null>(
    null
  );
  const [editTitle, setEditTitle] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return instructors.filter(
      (i) =>
        q.length === 0 ||
        i.name.toLowerCase().includes(q) ||
        i.title.toLowerCase().includes(q)
    );
  }, [instructors, query]);

  const activeInst =
    instructors.find((i) => i.id === selected?.id) ?? selected;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Instructor Accounts"
        subtitle={`${instructors.length} Faculty Lecturers`}
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            onPress={() => navigation.navigate('CreateInstructor')}
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="Create instructor account"
          >
            <Ionicons name="add" size={22} color={Colors.warmIvory} />
          </TouchableOpacity>
        }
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

        <View style={[styles.searchBox, Shadows.subtle]}>
          <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search faculty lecturers..."
            placeholderTextColor={Colors.textSubtle}
            style={styles.searchInput}
          />
        </View>

        <View style={{ marginTop: 14, marginBottom: 14 }}>
          <PillButton
            label="Add Instructor Account"
            compact
            onPress={() => navigation.navigate('CreateInstructor')}
            icon={
              <Ionicons
                name="person-add-outline"
                size={16}
                color={Colors.warmIvory}
              />
            }
          />
        </View>

        {filtered.map((inst) => (
          <TouchableOpacity
            key={inst.id}
            activeOpacity={0.88}
            onPress={() => {
              setSelected(inst);
              setEditTitle(inst.title);
            }}
            style={[styles.card, Shadows.subtle]}
          >
            <View style={styles.cardRow}>
              <Image
                source={inst.avatar}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.cardMeta}>
                <Text style={styles.name}>{inst.name}</Text>
                <Text style={styles.titleText}>{inst.title}</Text>
                <Text style={styles.subText}>
                  @{inst.username} · {inst.assignedCourseIds.length} assigned
                  courses · {inst.lastActive}
                </Text>
              </View>
              <StatusBadge
                label={inst.status}
                tone={inst.status === 'Active' ? 'success' : 'neutral'}
              />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Instructor Edit Modal */}
      <Modal
        visible={Boolean(activeInst)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        {activeInst ? (
          <View style={styles.modalBackdrop}>
            <View style={styles.modalSheet}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{activeInst.name}</Text>
                  <TouchableOpacity
                    onPress={() => setSelected(null)}
                    style={styles.closeBtn}
                  >
                    <Ionicons name="close" size={22} color={Colors.charcoal} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.fieldLabel}>Faculty Title</Text>
                <TextInput
                  value={editTitle}
                  onChangeText={setEditTitle}
                  style={styles.input}
                />

                <Text style={styles.fieldLabel}>Assign Courses</Text>
                <View style={styles.assignList}>
                  {courses.slice(0, 6).map((c) => {
                    const assigned = activeInst.assignedCourseIds.includes(c.id);
                    return (
                      <TouchableOpacity
                        key={c.id}
                        onPress={() =>
                          assignInstructorToCourse(c.id, activeInst.id)
                        }
                        style={[
                          styles.assignChip,
                          assigned && styles.assignChipActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.assignText,
                            assigned && { color: Colors.burgundy },
                          ]}
                        >
                          {assigned ? `✓ ${c.title}` : `+ Assign ${c.title}`}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <View style={styles.modalActions}>
                  <PillButton
                    label="Save Faculty Profile (Demo)"
                    fullWidth
                    onPress={() => {
                      updateInstructorAccount(activeInst.id, {
                        title: editTitle.trim() || activeInst.title,
                      });
                      setNotice(`Demo saved: Updated ${activeInst.name}.`);
                      setSelected(null);
                    }}
                  />
                  <PillButton
                    label={
                      activeInst.status === 'Active'
                        ? 'Deactivate Account (Demo)'
                        : 'Activate Account (Demo)'
                    }
                    variant="secondary"
                    fullWidth
                    onPress={() => {
                      toggleInstructorStatus(activeInst.id);
                      setNotice(
                        `Demo updated: ${activeInst.name} account status changed.`
                      );
                    }}
                  />
                  <PillButton
                    label="Reset Password (Demo)"
                    variant="outline"
                    fullWidth
                    onPress={() => {
                      setNotice(
                        `Demo reset: New temporary password generated for @${activeInst.username}.`
                      );
                      setSelected(null);
                    }}
                  />
                </View>
              </ScrollView>
            </View>
          </View>
        ) : null}
      </Modal>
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
  searchBox: {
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
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.softBlush,
  },
  cardMeta: {
    flex: 1,
    marginHorizontal: 12,
  },
  name: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
  },
  titleText: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  subText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11.5,
    color: Colors.burgundy,
    marginTop: 4,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlayDark,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: '88%',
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
    fontSize: 22,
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
  assignList: {
    gap: 8,
  },
  assignChip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  assignChipActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  assignText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.textMuted,
  },
  modalActions: {
    marginTop: 18,
    gap: 10,
  },
});
