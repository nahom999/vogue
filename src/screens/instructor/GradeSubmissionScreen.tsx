import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { SubmissionReviewStatus } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'GradeSubmission'>;

export const GradeSubmissionScreen: React.FC<Props> = ({
  route,
  navigation,
}) => {
  const { submissions, gradeSubmission } = useAppState();
  const submission =
    submissions.find((s) => s.id === route.params.submissionId) ??
    submissions[0];

  const [grade, setGrade] = useState(
    submission.grade !== undefined ? String(submission.grade) : '90'
  );
  const [feedback, setFeedback] = useState(
    submission.feedback ||
      'Good proportion and clean seam lines. Refine the waist shaping before the next submission.'
  );
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const handleAction = (status: SubmissionReviewStatus) => {
    const parsed = parseInt(grade, 10);
    const numericGrade = Number.isNaN(parsed)
      ? undefined
      : Math.max(0, Math.min(submission.maxMarks, parsed));

    gradeSubmission(submission.id, {
      status,
      grade: numericGrade,
      feedback: feedback.trim(),
    });
    setSavedMsg(`Demo action saved: Submission marked as "${status}".`);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Grade Submission"
        subtitle={submission.courseTitle}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {savedMsg ? (
          <View style={styles.savedBanner}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={Colors.successGreen}
            />
            <Text style={styles.savedText}>{savedMsg}</Text>
          </View>
        ) : null}

        <View style={[styles.card, Shadows.card]}>
          <View style={styles.topRow}>
            <StatusBadge
              label={submission.status}
              tone={
                submission.status === 'Approved'
                  ? 'success'
                  : submission.status === 'Needs Grading'
                  ? 'burgundy'
                  : 'gold'
              }
            />
            {submission.isLate ? (
              <StatusBadge label="Late Submission" tone="gold" />
            ) : null}
          </View>

          <Text style={styles.studentName}>{submission.studentName}</Text>
          <Text style={styles.assignTitle}>{submission.assignmentTitle}</Text>
          <Text style={styles.submittedMeta}>
            Submitted {submission.submittedAt} · {submission.attachmentName}
          </Text>

          <Image
            source={submission.image}
            style={styles.workPreview}
            resizeMode="cover"
          />

          <Text style={styles.notesOverline}>STUDENT NOTES</Text>
          <Text style={styles.studentNotes}>{submission.notes}</Text>
        </View>

        <View style={[styles.card, Shadows.subtle, { marginTop: 16 }]}>
          <Text style={styles.sectionTitle}>Evaluation & Studio Critique</Text>

          <Text style={styles.fieldLabel}>
            Marks (out of {submission.maxMarks})
          </Text>
          <TextInput
            value={grade}
            onChangeText={setGrade}
            keyboardType="numeric"
            style={styles.input}
          />

          <Text style={styles.fieldLabel}>Written Instructor Feedback</Text>
          <TextInput
            value={feedback}
            onChangeText={setFeedback}
            multiline
            placeholder="Write constructive atelier critique..."
            placeholderTextColor={Colors.textSubtle}
            style={[styles.input, styles.multiline]}
          />

          <View style={styles.actionStack}>
            <PillButton
              label="Approve & Grade (Demo)"
              variant="success"
              fullWidth
              onPress={() => handleAction('Approved')}
              icon={
                <Ionicons
                  name="checkmark-circle-outline"
                  size={17}
                  color={Colors.warmIvory}
                />
              }
            />
            <PillButton
              label="Request Resubmission (Demo)"
              variant="primary"
              fullWidth
              onPress={() => handleAction('Resubmit Requested')}
            />
            <PillButton
              label="Return Submission (Demo)"
              variant="outline"
              fullWidth
              onPress={() => handleAction('Returned')}
            />
          </View>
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
  savedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successTint,
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
    gap: 8,
  },
  savedText: {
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
  topRow: {
    flexDirection: 'row',
    gap: 8,
  },
  studentName: {
    fontFamily: Fonts.serifBold,
    fontSize: 22,
    color: Colors.charcoal,
    marginTop: 10,
  },
  assignTitle: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 14,
    color: Colors.burgundy,
    marginTop: 2,
  },
  submittedMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 4,
  },
  workPreview: {
    width: '100%',
    height: 200,
    borderRadius: 14,
    backgroundColor: Colors.softBlush,
    marginTop: 14,
  },
  notesOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.2,
    color: Colors.burgundy,
    marginTop: 14,
  },
  studentNotes: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.charcoal,
    marginTop: 4,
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
  multiline: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  actionStack: {
    marginTop: 18,
    gap: 10,
  },
});
