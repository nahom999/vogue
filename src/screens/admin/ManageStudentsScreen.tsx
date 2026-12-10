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
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import {
  AdminTabParamList,
  RootStackParamList,
} from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { StudentAccountRecord } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type NavProp = CompositeNavigationProp<
  BottomTabNavigationProp<AdminTabParamList, 'ManageStudentsTab'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type AccountFilter = 'All' | 'Active' | 'Pending' | 'Inactive';

export const ManageStudentsScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const {
    students,
    courses,
    updateStudentAccount,
    toggleStudentStatus,
    addEnrollment,
  } = useAppState();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<AccountFilter>('All');
  const [selected, setSelected] = useState<StudentAccountRecord | null>(null);
  const [editName, setEditName] = useState('');
  const [editProgram, setEditProgram] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      const matchesStatus = filter === 'All' || s.status === filter;
      const matchesQ =
        q.length === 0 ||
        s.name.toLowerCase().includes(q) ||
        s.username.toLowerCase().includes(q) ||
        s.program.toLowerCase().includes(q);
      return matchesStatus && matchesQ;
    });
  }, [filter, query, students]);

  const activeStu = students.find((s) => s.id === selected?.id) ?? selected;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <EditorialHeader
        title="Student Accounts"
        subtitle={`${students.length} Registered Students`}
        rightAction={
          <TouchableOpacity
            onPress={() => navigation.navigate('CreateStudent')}
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="Create student account"
          >
            <Ionicons name="person-add-outline" size={20} color={Colors.warmIvory} />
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
            placeholder="Search by name, username, program..."
            placeholderTextColor={Colors.textSubtle}
            style={styles.searchInput}
          />
        </View>

        <View style={styles.topBar}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {(['All', 'Active', 'Pending', 'Inactive'] as AccountFilter[]).map(
              (f) => {
                const active = filter === f;
                return (
                  <TouchableOpacity
                    key={f}
                    onPress={() => setFilter(f)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {f}
                    </Text>
                  </TouchableOpacity>
                );
              }
            )}
          </ScrollView>
        </View>

        <View style={styles.exportRow}>
          <PillButton
            label="Add Student"
            compact
            onPress={() => navigation.navigate('CreateStudent')}
            icon={
              <Ionicons name="add" size={16} color={Colors.warmIvory} />
            }
          />
          <PillButton
            label="Export List (Demo)"
            variant="outline"
            compact
            onPress={() =>
              setNotice(
                `Demo export ready: ${filtered.length} student records queued for CSV/Excel export.`
              )
            }
          />
        </View>

        {filtered.map((stu) => {
          const tone =
            stu.status === 'Active'
              ? 'success'
              : stu.status === 'Pending'
              ? 'gold'
              : 'neutral';
          return (
            <TouchableOpacity
              key={stu.id}
              activeOpacity={0.88}
              onPress={() => {
                setSelected(stu);
                setEditName(stu.name);
                setEditProgram(stu.program);
              }}
              style={[styles.card, Shadows.subtle]}
            >
              <View style={styles.cardRow}>
                <Image
                  source={stu.avatar}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <View style={styles.cardMeta}>
                  <Text style={styles.stuName}>{stu.name}</Text>
                  <Text style={styles.stuUser}>
                    @{stu.username} · {stu.program}
                  </Text>
                  <Text style={styles.stuStats}>
                    {stu.enrolledCourseIds.length} courses ·{' '}
                    {stu.averageProgress}% avg progress · {stu.portfolioCount}{' '}
                    portfolio
                  </Text>
                </View>
                <StatusBadge label={stu.status} tone={tone} />
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Edit & Account Actions Modal */}
      <Modal
        visible={Boolean(activeStu)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        {activeStu ? (
          <View style={styles.modalBackdrop}>
            <View style={styles.modalSheet}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Manage Student</Text>
                  <TouchableOpacity
                    onPress={() => setSelected(null)}
                    style={styles.closeBtn}
                  >
                    <Ionicons name="close" size={22} color={Colors.charcoal} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.fieldLabel}>Full Name</Text>
                <TextInput
                  value={editName}
                  onChangeText={setEditName}
                  style={styles.input}
                />

                <Text style={styles.fieldLabel}>Academic Program</Text>
                <TextInput
                  value={editProgram}
                  onChangeText={setEditProgram}
                  style={styles.input}
                />

                <Text style={styles.fieldLabel}>Quick Enroll in Course</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {courses.slice(0, 4).map((c) => {
                    const already = activeStu.enrolledCourseIds.includes(c.id);
                    return (
                      <TouchableOpacity
                        key={c.id}
                        onPress={() => {
                          if (!already) {
                            addEnrollment(activeStu.id, c.id);
                            setNotice(
                              `Demo enrolled ${activeStu.name} in ${c.title}.`
                            );
                          }
                        }}
                        style={[
                          styles.enrollChip,
                          already && styles.enrollChipDone,
                        ]}
                      >
                        <Text
                          style={[
                            styles.enrollChipText,
                            already && { color: Colors.successGreen },
                          ]}
                        >
                          {already ? `✓ ${c.title}` : `+ ${c.title}`}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                <View style={styles.modalActions}>
                  <PillButton
                    label="Save Details (Demo)"
                    fullWidth
                    onPress={() => {
                      updateStudentAccount(activeStu.id, {
                        name: editName.trim() || activeStu.name,
                        program: editProgram.trim() || activeStu.program,
                      });
                      setNotice(`Demo saved: Updated ${editName}.`);
                      setSelected(null);
                    }}
                  />
                  <PillButton
                    label={
                      activeStu.status === 'Active'
                        ? 'Deactivate Account (Demo)'
                        : 'Activate Account (Demo)'
                    }
                    variant="secondary"
                    fullWidth
                    onPress={() => {
                      toggleStudentStatus(activeStu.id);
                      setNotice(
                        `Demo updated: ${activeStu.name} account status toggled.`
                      );
                    }}
                  />
                  <PillButton
                    label="Reset Password (Demo)"
                    variant="outline"
                    fullWidth
                    onPress={() => {
                      setNotice(
                        `Demo reset: Temporary password issued for @${activeStu.username}.`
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
  topBar: {
    marginTop: 14,
  },
  chip: {
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: Colors.burgundy,
    borderColor: Colors.burgundy,
  },
  chipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.charcoal,
  },
  chipTextActive: {
    color: Colors.warmIvory,
    fontFamily: Fonts.sansSemiBold,
  },
  exportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 14,
    gap: 10,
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
  stuName: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
  },
  stuUser: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  stuStats: {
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
  enrollChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.softBlush,
    marginRight: 8,
  },
  enrollChipDone: {
    backgroundColor: Colors.successTint,
  },
  enrollChipText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.burgundy,
  },
  modalActions: {
    marginTop: 18,
    gap: 10,
  },
});
