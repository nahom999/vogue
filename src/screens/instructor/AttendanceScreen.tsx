import React, { useState } from 'react';
import {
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
import { AttendanceMark } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { PillButton } from '../../components/PillButton';
import { StatusBadge } from '../../components/StatusBadge';

type Props = NativeStackScreenProps<RootStackParamList, 'Attendance'>;

export const AttendanceScreen: React.FC<Props> = ({ navigation }) => {
  const {
    classSessions,
    students,
    courses,
    createClassSession,
    markSessionAttendance,
    sendAnnouncement,
  } = useAppState();

  const [selectedSessionId, setSelectedSessionId] = useState(
    classSessions[0]?.id ?? ''
  );
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('Mon, Dec 15');
  const [newTime, setNewTime] = useState('11:00 – 13:00');
  const [newRoom, setNewRoom] = useState('Paris Atelier Studio 2B');
  const [notice, setNotice] = useState<string | null>(null);

  const activeSession =
    classSessions.find((s) => s.id === selectedSessionId) ?? classSessions[0];

  const sessionStudents = students.filter((s) =>
    s.enrolledCourseIds.includes(activeSession?.courseId ?? '')
  );

  const handleCreateSession = () => {
    createClassSession({
      courseId: courses[0]?.id ?? 'course-pattern-101',
      title: newTitle.trim() || 'Muslin Drape & Seam Critique',
      date: newDate.trim() || 'Mon, Dec 15',
      time: newTime.trim() || '11:00 – 13:00',
      room: newRoom.trim() || 'Studio 2B',
    });
    setNewTitle('');
    setCreateOpen(false);
    setNotice('Demo saved: New class session scheduled.');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Classes & Attendance"
        subtitle="Schedule & Roll Call"
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            onPress={() => setCreateOpen(true)}
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="Schedule new class"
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

        <Text style={styles.sectionTitle}>Scheduled Sessions</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 18 }}
        >
          {classSessions.map((sess) => {
            const active = sess.id === activeSession?.id;
            return (
              <TouchableOpacity
                key={sess.id}
                onPress={() => setSelectedSessionId(sess.id)}
                style={[
                  styles.sessionPillCard,
                  Shadows.subtle,
                  active && styles.sessionPillActive,
                ]}
              >
                <Text
                  style={[
                    styles.sessDate,
                    active && { color: Colors.warmIvory },
                  ]}
                >
                  {sess.date} · {sess.time}
                </Text>
                <Text
                  style={[
                    styles.sessTitle,
                    active && { color: Colors.warmIvory },
                  ]}
                  numberOfLines={2}
                >
                  {sess.title}
                </Text>
                <Text
                  style={[
                    styles.sessRoom,
                    active && { color: Colors.softBlush },
                  ]}
                >
                  {sess.room}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {activeSession ? (
          <View style={[styles.rollCard, Shadows.card]}>
            <View style={styles.rollHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.rollOverline}>
                  {activeSession.courseTitle.toUpperCase()}
                </Text>
                <Text style={styles.rollTitle}>{activeSession.title}</Text>
              </View>
              <StatusBadge label="Roll Call" tone="blush" />
            </View>

            {sessionStudents.map((stu) => {
              const mark = activeSession.attendance[stu.id] ?? 'Present';
              return (
                <View key={stu.id} style={styles.studentRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.stuName}>{stu.name}</Text>
                    <Text style={styles.stuHistory}>
                      History: {stu.attendanceRate}% attendance
                    </Text>
                  </View>
                  <View style={styles.marksRow}>
                    {(['Present', 'Late', 'Absent'] as AttendanceMark[]).map(
                      (option) => {
                        const selected = mark === option;
                        return (
                          <TouchableOpacity
                            key={option}
                            onPress={() =>
                              markSessionAttendance(
                                activeSession.id,
                                stu.id,
                                option
                              )
                            }
                            style={[
                              styles.markBtn,
                              selected &&
                                (option === 'Present'
                                  ? styles.markPresent
                                  : option === 'Late'
                                  ? styles.markLate
                                  : styles.markAbsent),
                            ]}
                          >
                            <Text
                              style={[
                                styles.markText,
                                selected && { color: Colors.warmIvory },
                              ]}
                            >
                              {option}
                            </Text>
                          </TouchableOpacity>
                        );
                      }
                    )}
                  </View>
                </View>
              );
            })}

            <View style={styles.rollActions}>
              <PillButton
                label="Send Class Reminder (Demo)"
                variant="secondary"
                fullWidth
                onPress={() => {
                  sendAnnouncement({
                    title: `Reminder: ${activeSession.title}`,
                    body: `Session meets ${activeSession.date} (${activeSession.time}) in ${activeSession.room}.`,
                    audience: 'Selected Course',
                    category: 'Deadline Reminder',
                    courseTitle: activeSession.courseTitle,
                  });
                  setNotice(
                    'Demo sent: Class reminder delivered to enrolled students.'
                  );
                }}
              />
            </View>
          </View>
        ) : null}
      </ScrollView>

      {/* Create Session Modal */}
      <Modal
        visible={createOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setCreateOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Schedule Class Session</Text>
              <TouchableOpacity
                onPress={() => setCreateOpen(false)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>

            <Text style={styles.fieldLabel}>Session Title</Text>
            <TextInput
              value={newTitle}
              onChangeText={setNewTitle}
              placeholder="e.g., Sleeve Cap Fitting Workshop"
              placeholderTextColor={Colors.textSubtle}
              style={styles.input}
            />

            <Text style={styles.fieldLabel}>Date</Text>
            <TextInput
              value={newDate}
              onChangeText={setNewDate}
              style={styles.input}
            />

            <Text style={styles.fieldLabel}>Time</Text>
            <TextInput
              value={newTime}
              onChangeText={setNewTime}
              style={styles.input}
            />

            <Text style={styles.fieldLabel}>Studio / Room</Text>
            <TextInput
              value={newRoom}
              onChangeText={setNewRoom}
              style={styles.input}
            />

            <PillButton
              label="Create Session (Demo)"
              fullWidth
              onPress={handleCreateSession}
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
  sectionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
    marginBottom: 10,
  },
  sessionPillCard: {
    width: 230,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginRight: 10,
  },
  sessionPillActive: {
    backgroundColor: Colors.burgundy,
    borderColor: Colors.burgundy,
  },
  sessDate: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11,
    color: Colors.burgundy,
  },
  sessTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15.5,
    color: Colors.charcoal,
    marginTop: 5,
  },
  sessRoom: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 6,
  },
  rollCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  rollHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  rollOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    letterSpacing: 1.1,
    color: Colors.burgundy,
  },
  rollTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 18,
    color: Colors.charcoal,
    marginTop: 2,
  },
  studentRow: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  stuName: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    color: Colors.charcoal,
  },
  stuHistory: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  marksRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  markBtn: {
    flex: 1,
    minHeight: 36,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  markPresent: {
    backgroundColor: Colors.successGreen,
    borderColor: Colors.successGreen,
  },
  markLate: {
    backgroundColor: Colors.mutedGold,
    borderColor: Colors.mutedGold,
  },
  markAbsent: {
    backgroundColor: Colors.burgundy,
    borderColor: Colors.burgundy,
  },
  markText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
  },
  rollActions: {
    marginTop: 14,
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
    paddingVertical: 10,
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    color: Colors.charcoal,
  },
});
