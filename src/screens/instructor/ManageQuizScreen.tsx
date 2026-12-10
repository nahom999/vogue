import React, { useState } from 'react';
import {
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
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { QuizQuestion, QuizQuestionType } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { PillButton } from '../../components/PillButton';
import { StatusBadge } from '../../components/StatusBadge';

type Props = NativeStackScreenProps<RootStackParamList, 'ManageQuiz'>;

export const ManageQuizScreen: React.FC<Props> = ({ route, navigation }) => {
  const {
    quizzes,
    quizAttempts,
    courses,
    saveQuizConfig,
    addQuestionToQuiz,
    addAttemptFeedback,
  } = useAppState();

  const initialQuiz =
    quizzes.find((q) => q.id === route.params?.quizId) ??
    quizzes.find((q) => q.courseId === route.params?.courseId) ??
    quizzes[0];

  const [activeTab, setActiveTab] = useState<'Questions' | 'Settings' | 'Attempts'>(
    'Questions'
  );
  const [quizTitle, setQuizTitle] = useState(initialQuiz.title);
  const [passingScore, setPassingScore] = useState(
    String(initialQuiz.passingScore ?? 70)
  );
  const [timeLimit, setTimeLimit] = useState(
    String(initialQuiz.timeLimitMinutes ?? 15)
  );
  const [availDate, setAvailDate] = useState(
    initialQuiz.availableUntil ?? 'Dec 20, 2026'
  );
  const [allowRetakes, setAllowRetakes] = useState(
    initialQuiz.allowRetakes ?? true
  );
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // Add Question Modal
  const [qModalOpen, setQModalOpen] = useState(false);
  const [qType, setQType] = useState<QuizQuestionType>('multiple-choice');
  const [qPrompt, setQPrompt] = useState('');
  const [qMarks, setQMarks] = useState('10');
  const [qOpt1, setQOpt1] = useState('');
  const [qOpt2, setQOpt2] = useState('');
  const [qOpt3, setQOpt3] = useState('');
  const [qCorrectIdx, setQCorrectIdx] = useState(0);
  const [qShortAnswer, setQShortAnswer] = useState('');

  // Attempt Feedback Modal
  const [selectedAttemptId, setSelectedAttemptId] = useState<string | null>(null);
  const [attemptNote, setAttemptNote] = useState('');

  const liveQuiz = quizzes.find((q) => q.id === initialQuiz.id) ?? initialQuiz;
  const courseName =
    courses.find((c) => c.id === liveQuiz.courseId)?.title ??
    liveQuiz.courseTitle;

  const handleSaveSettings = () => {
    saveQuizConfig({
      ...liveQuiz,
      title: quizTitle.trim() || liveQuiz.title,
      passingScore: parseInt(passingScore, 10) || 70,
      timeLimitMinutes: parseInt(timeLimit, 10) || 15,
      availableUntil: availDate.trim() || 'Dec 20, 2026',
      allowRetakes,
    });
    setSavedNotice('Demo saved: Quiz rules and schedule updated.');
  };

  const handleAddQuestion = () => {
    const newQuestion: QuizQuestion =
      qType === 'true-false'
        ? {
            id: `qq-${Date.now()}`,
            type: 'true-false',
            prompt:
              qPrompt.trim() ||
              'True or False: The bust dart tip should stop 2.5 cm short of the apex.',
            options: ['True', 'False'],
            correctIndex: qCorrectIdx === 1 ? 1 : 0,
            marks: parseInt(qMarks, 10) || 10,
            explanation: 'Standard bodice sloper proportion rule.',
          }
        : qType === 'short-answer'
        ? {
            id: `qq-${Date.now()}`,
            type: 'short-answer',
            prompt:
              qPrompt.trim() ||
              'Explain how to true a waist seam across a folded dart.',
            options: [
              qShortAnswer.trim() ||
                'Fold dart toward center front and draw a continuous curve.',
            ],
            correctIndex: 0,
            marks: parseInt(qMarks, 10) || 15,
            sampleAnswer:
              qShortAnswer.trim() ||
              'Fold dart toward center front and draw a continuous curve.',
            explanation: 'Rubric checks dart direction and curve continuity.',
          }
        : {
            id: `qq-${Date.now()}`,
            type: 'multiple-choice',
            prompt:
              qPrompt.trim() ||
              'Which ruler creates smooth armscye and neckline curves?',
            options: [
              qOpt1.trim() || 'French Curve',
              qOpt2.trim() || 'Straight Yardstick',
              qOpt3.trim() || 'Awl',
            ],
            correctIndex: qCorrectIdx,
            marks: parseInt(qMarks, 10) || 10,
            explanation: 'French curves ensure consistent curved transitions.',
          };

    addQuestionToQuiz(liveQuiz.id, newQuestion);
    setQPrompt('');
    setQOpt1('');
    setQOpt2('');
    setQOpt3('');
    setQShortAnswer('');
    setQModalOpen(false);
    setSavedNotice('Demo saved: Question added to assessment.');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Quiz & Exam Manager"
        subtitle={courseName}
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            onPress={() => setQModalOpen(true)}
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="Add quiz question"
          >
            <Ionicons name="add" size={22} color={Colors.warmIvory} />
          </TouchableOpacity>
        }
      />

      <View style={styles.tabsRow}>
        {(['Questions', 'Settings', 'Attempts'] as const).map((tab) => {
          const active = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tabItem, active && styles.tabItemActive]}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {savedNotice ? (
          <View style={styles.noticeBanner}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={Colors.successGreen}
            />
            <Text style={styles.noticeText}>{savedNotice}</Text>
          </View>
        ) : null}

        {activeTab === 'Questions' ? (
          <View>
            <View style={styles.topRow}>
              <Text style={styles.quizHeaderTitle}>{liveQuiz.title}</Text>
              <PillButton
                label="Add Question"
                compact
                onPress={() => setQModalOpen(true)}
              />
            </View>

            {liveQuiz.questions.map((q, idx) => (
              <View key={q.id} style={[styles.card, Shadows.subtle]}>
                <View style={styles.qTop}>
                  <StatusBadge
                    label={(q.type ?? 'multiple-choice').toUpperCase()}
                    tone="blush"
                  />
                  <Text style={styles.marksText}>
                    Q{idx + 1} · {q.marks ?? 10} marks
                  </Text>
                </View>
                <Text style={styles.qPrompt}>{q.prompt}</Text>
                {q.options.map((opt, oIdx) => (
                  <View key={oIdx} style={styles.optRow}>
                    <Ionicons
                      name={
                        oIdx === q.correctIndex
                          ? 'checkmark-circle'
                          : 'ellipse-outline'
                      }
                      size={16}
                      color={
                        oIdx === q.correctIndex
                          ? Colors.successGreen
                          : Colors.textSubtle
                      }
                    />
                    <Text
                      style={[
                        styles.optText,
                        oIdx === q.correctIndex && {
                          fontFamily: Fonts.sansSemiBold,
                          color: Colors.successGreen,
                        },
                      ]}
                    >
                      {opt}
                    </Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : null}

        {activeTab === 'Settings' ? (
          <View style={[styles.card, Shadows.card]}>
            <Text style={styles.sectionTitle}>Exam Rules & Availability</Text>

            <Text style={styles.fieldLabel}>Quiz Title</Text>
            <TextInput
              value={quizTitle}
              onChangeText={setQuizTitle}
              style={styles.input}
            />

            <View style={styles.rowInputs}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.fieldLabel}>Passing Score (%)</Text>
                <TextInput
                  value={passingScore}
                  onChangeText={setPassingScore}
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.fieldLabel}>Time Limit (mins)</Text>
                <TextInput
                  value={timeLimit}
                  onChangeText={setTimeLimit}
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
            </View>

            <Text style={styles.fieldLabel}>Available Until</Text>
            <TextInput
              value={availDate}
              onChangeText={setAvailDate}
              style={styles.input}
            />

            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Allow Student Retakes</Text>
              <Switch
                value={allowRetakes}
                onValueChange={setAllowRetakes}
                trackColor={{ false: Colors.border, true: Colors.burgundy }}
                thumbColor={Colors.warmIvory}
              />
            </View>

            <PillButton
              label="Save Quiz Settings (Demo)"
              fullWidth
              onPress={handleSaveSettings}
              style={{ marginTop: 18 }}
            />
          </View>
        ) : null}

        {activeTab === 'Attempts' ? (
          <View>
            {quizAttempts.map((att) => {
              const pct = Math.round((att.score / att.total) * 100);
              return (
                <View key={att.id} style={[styles.card, Shadows.subtle]}>
                  <View style={styles.qTop}>
                    <Text style={styles.attemptStudent}>{att.studentName}</Text>
                    <StatusBadge
                      label={`${att.score}/${att.total} (${pct}%)`}
                      tone={pct >= 70 ? 'success' : 'burgundy'}
                    />
                  </View>
                  <Text style={styles.attemptMeta}>
                    {att.submittedAt} · Duration {att.durationUsed}
                  </Text>
                  {att.feedback ? (
                    <Text style={styles.attemptFeedback}>
                      Feedback: “{att.feedback}”
                    </Text>
                  ) : null}
                  <TouchableOpacity
                    onPress={() => {
                      setSelectedAttemptId(att.id);
                      setAttemptNote(att.feedback ?? '');
                    }}
                    style={styles.feedbackTrigger}
                  >
                    <Text style={styles.feedbackTriggerText}>
                      {att.feedback ? 'Edit Feedback' : 'Add Feedback'}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        ) : null}
      </ScrollView>

      {/* Add Question Modal */}
      <Modal
        visible={qModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setQModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add Assessment Question</Text>
                <TouchableOpacity
                  onPress={() => setQModalOpen(false)}
                  style={styles.closeBtn}
                >
                  <Ionicons name="close" size={22} color={Colors.charcoal} />
                </TouchableOpacity>
              </View>

              <Text style={styles.fieldLabel}>Question Type</Text>
              <View style={styles.typeRow}>
                {(
                  [
                    { id: 'multiple-choice', label: 'Multiple Choice' },
                    { id: 'true-false', label: 'True / False' },
                    { id: 'short-answer', label: 'Short Answer' },
                  ] as const
                ).map((t) => {
                  const active = qType === t.id;
                  return (
                    <TouchableOpacity
                      key={t.id}
                      onPress={() => {
                        setQType(t.id);
                        setQCorrectIdx(0);
                      }}
                      style={[styles.typeChip, active && styles.typeChipActive]}
                    >
                      <Text
                        style={[
                          styles.typeChipText,
                          active && styles.typeChipTextActive,
                        ]}
                      >
                        {t.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>Question Prompt</Text>
              <TextInput
                value={qPrompt}
                onChangeText={setQPrompt}
                multiline
                placeholder="Enter question..."
                placeholderTextColor={Colors.textSubtle}
                style={[styles.input, { minHeight: 70, textAlignVertical: 'top' }]}
              />

              <Text style={styles.fieldLabel}>Marks</Text>
              <TextInput
                value={qMarks}
                onChangeText={setQMarks}
                keyboardType="numeric"
                style={styles.input}
              />

              {qType === 'multiple-choice' ? (
                <>
                  <Text style={styles.fieldLabel}>Option A</Text>
                  <TextInput
                    value={qOpt1}
                    onChangeText={setQOpt1}
                    placeholder="First option"
                    placeholderTextColor={Colors.textSubtle}
                    style={styles.input}
                  />
                  <Text style={styles.fieldLabel}>Option B</Text>
                  <TextInput
                    value={qOpt2}
                    onChangeText={setQOpt2}
                    placeholder="Second option"
                    placeholderTextColor={Colors.textSubtle}
                    style={styles.input}
                  />
                  <Text style={styles.fieldLabel}>Option C</Text>
                  <TextInput
                    value={qOpt3}
                    onChangeText={setQOpt3}
                    placeholder="Third option"
                    placeholderTextColor={Colors.textSubtle}
                    style={styles.input}
                  />
                </>
              ) : null}

              {qType === 'true-false' ? (
                <View style={{ marginTop: 12 }}>
                  <Text style={styles.fieldLabel}>Correct Answer</Text>
                  <View style={styles.typeRow}>
                    {['True', 'False'].map((lbl, idx) => (
                      <TouchableOpacity
                        key={lbl}
                        onPress={() => setQCorrectIdx(idx)}
                        style={[
                          styles.typeChip,
                          qCorrectIdx === idx && styles.typeChipActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.typeChipText,
                            qCorrectIdx === idx && styles.typeChipTextActive,
                          ]}
                        >
                          {lbl}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ) : null}

              {qType === 'short-answer' ? (
                <>
                  <Text style={styles.fieldLabel}>Reference Model Answer</Text>
                  <TextInput
                    value={qShortAnswer}
                    onChangeText={setQShortAnswer}
                    multiline
                    placeholder="Expected key points..."
                    placeholderTextColor={Colors.textSubtle}
                    style={[styles.input, { minHeight: 68, textAlignVertical: 'top' }]}
                  />
                </>
              ) : null}

              <PillButton
                label="Add Question (Demo)"
                fullWidth
                onPress={handleAddQuestion}
                style={{ marginTop: 18 }}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Attempt Feedback Modal */}
      <Modal
        visible={Boolean(selectedAttemptId)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedAttemptId(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Attempt Feedback</Text>
              <TouchableOpacity
                onPress={() => setSelectedAttemptId(null)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>
            <TextInput
              value={attemptNote}
              onChangeText={setAttemptNote}
              multiline
              placeholder="Write feedback for this quiz attempt..."
              placeholderTextColor={Colors.textSubtle}
              style={[
                styles.input,
                { minHeight: 88, textAlignVertical: 'top', marginTop: 12 },
              ]}
            />
            <PillButton
              label="Save Feedback (Demo)"
              fullWidth
              onPress={() => {
                if (selectedAttemptId) {
                  addAttemptFeedback(selectedAttemptId, attemptNote.trim());
                  setSavedNotice('Demo saved: Feedback attached to quiz attempt.');
                }
                setSelectedAttemptId(null);
              }}
              style={{ marginTop: 16 }}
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
  tabsRow: {
    flexDirection: 'row',
    marginHorizontal: Layout.screenMargin,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tabItem: {
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: Colors.burgundy,
  },
  tabText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13.5,
    color: Colors.textMuted,
  },
  tabTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.burgundy,
  },
  scrollContent: {
    paddingHorizontal: Layout.screenMargin,
    paddingTop: 16,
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
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    gap: 10,
  },
  quizHeaderTitle: {
    flex: 1,
    fontFamily: Fonts.serifBold,
    fontSize: 19,
    color: Colors.charcoal,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 12,
  },
  qTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  marksText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.textMuted,
  },
  qPrompt: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    lineHeight: 22,
    color: Colors.charcoal,
    marginTop: 10,
    marginBottom: 8,
  },
  optRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  optText: {
    flex: 1,
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
  sectionTitle: {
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
  rowInputs: {
    flexDirection: 'row',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  switchLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 14,
    color: Colors.charcoal,
  },
  attemptStudent: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
  },
  attemptMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 4,
  },
  attemptFeedback: {
    fontFamily: Fonts.serifItalic,
    fontSize: 13.5,
    color: Colors.charcoal,
    marginTop: 8,
  },
  feedbackTrigger: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  feedbackTriggerText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.burgundy,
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
    fontSize: 21,
    color: Colors.charcoal,
  },
  closeBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  typeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  typeChipActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  typeChipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
  },
  typeChipTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.burgundy,
  },
});
