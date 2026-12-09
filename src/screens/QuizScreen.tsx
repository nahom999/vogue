import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/types';
import { QUIZZES } from '../data/mockData';
import { useAppState } from '../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';
import { ProgressBar } from '../components/ProgressBar';
import { PillButton } from '../components/PillButton';
import { ProgressRing } from '../components/ProgressRing';

type Props = NativeStackScreenProps<RootStackParamList, 'Quiz'>;

export const QuizScreen: React.FC<Props> = ({ route, navigation }) => {
  const quiz =
    QUIZZES.find((q) => q.id === route.params?.quizId) ?? QUIZZES[0];

  const { saveQuizResult } = useAppState();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = quiz.questions[currentIndex];
  const selectedOption = selectedAnswers[currentQuestion.id];
  const progressPercent = ((currentIndex + 1) / quiz.questions.length) * 100;

  const handleSelectOption = (optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleContinue = () => {
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    const correctCount = quiz.questions.reduce((acc, q) => {
      return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
    saveQuizResult(quiz.id, correctCount, quiz.questions.length);
    setShowResults(true);
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowResults(false);
  };

  const scoreCount = quiz.questions.reduce(
    (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const scorePercent = Math.round((scoreCount / quiz.questions.length) * 100);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title={quiz.title}
        subtitle={quiz.courseTitle}
        onBack={() => navigation.goBack()}
      />

      {!showResults ? (
        <>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.progressWrap}>
              <View style={styles.progressTop}>
                <Text style={styles.questionCounter}>
                  Question {currentIndex + 1} of {quiz.questions.length}
                </Text>
                <Text style={styles.durationText}>{quiz.duration}</Text>
              </View>
              <ProgressBar progress={progressPercent} />
            </View>

            <View style={[styles.questionCard, Shadows.card]}>
              <Text style={styles.questionOverline}>ATELIER ASSESSMENT</Text>
              <Text style={styles.questionPrompt}>
                {currentQuestion.prompt}
              </Text>
            </View>

            <View style={styles.optionsList}>
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const letter = String.fromCharCode(65 + idx);
                return (
                  <TouchableOpacity
                    key={idx}
                    activeOpacity={0.85}
                    onPress={() => handleSelectOption(idx)}
                    style={[
                      styles.optionCard,
                      Shadows.subtle,
                      isSelected && styles.optionCardSelected,
                    ]}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: isSelected }}
                  >
                    <View
                      style={[
                        styles.letterCircle,
                        isSelected && styles.letterCircleSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.letterText,
                          isSelected && styles.letterTextSelected,
                        ]}
                      >
                        {letter}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.optionText,
                        isSelected && styles.optionTextSelected,
                      ]}
                    >
                      {option}
                    </Text>
                    <Ionicons
                      name={
                        isSelected
                          ? 'checkmark-circle'
                          : 'ellipse-outline'
                      }
                      size={22}
                      color={isSelected ? Colors.burgundy : Colors.borderStrong}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <View style={styles.footerBar}>
            <PillButton
              label={
                currentIndex < quiz.questions.length - 1
                  ? 'Continue'
                  : 'View Score'
              }
              fullWidth
              disabled={selectedOption === undefined}
              onPress={handleContinue}
              icon={
                <Ionicons
                  name="arrow-forward"
                  size={17}
                  color={Colors.warmIvory}
                />
              }
            />
          </View>
        </>
      ) : (
        <ScrollView
          contentContainerStyle={styles.resultScroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.resultHero, Shadows.card]}>
            <ProgressRing
              progress={scorePercent}
              size={92}
              strokeWidth={7}
              color={scorePercent >= 66 ? Colors.successGreen : Colors.burgundy}
            />
            <Text style={styles.resultOverline}>ASSESSMENT COMPLETE</Text>
            <Text style={styles.resultTitle}>
              {scoreCount} of {quiz.questions.length} Correct
            </Text>
            <Text style={styles.resultSub}>
              {scorePercent >= 66
                ? 'Strong command of bodice block balance, dart tips, and seam truing.'
                : 'Review Amara K.’s studio notes below and retake whenever ready.'}
            </Text>
          </View>

          <Text style={styles.reviewHeading}>Answer Review</Text>
          {quiz.questions.map((q, idx) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <View key={q.id} style={[styles.reviewCard, Shadows.subtle]}>
                <View style={styles.reviewTop}>
                  <Text style={styles.reviewNum}>Question {idx + 1}</Text>
                  <View style={styles.reviewBadge}>
                    <Ionicons
                      name={isCorrect ? 'checkmark-circle' : 'close-circle'}
                      size={16}
                      color={
                        isCorrect ? Colors.successGreen : Colors.burgundy
                      }
                    />
                    <Text
                      style={[
                        styles.reviewStatus,
                        {
                          color: isCorrect
                            ? Colors.successGreen
                            : Colors.burgundy,
                        },
                      ]}
                    >
                      {isCorrect ? 'Correct' : 'Review'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.reviewPrompt}>{q.prompt}</Text>
                <Text style={styles.reviewExplanation}>{q.explanation}</Text>
              </View>
            );
          })}

          <View style={styles.resultActions}>
            <PillButton
              label="Back to Lesson"
              fullWidth
              onPress={() => navigation.goBack()}
            />
            <PillButton
              label="Retake Quiz"
              variant="outline"
              fullWidth
              onPress={handleRetake}
            />
          </View>
        </ScrollView>
      )}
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
    paddingBottom: 28,
  },
  progressWrap: {
    marginTop: 6,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  questionCounter: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.burgundy,
  },
  durationText: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
  },
  questionCard: {
    marginTop: 20,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
  },
  questionOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.4,
    color: Colors.mutedGold,
  },
  questionPrompt: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 20,
    lineHeight: 28,
    color: Colors.charcoal,
    marginTop: 8,
  },
  optionsList: {
    marginTop: 18,
    gap: 12,
  },
  optionCard: {
    minHeight: 56,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1.5,
    borderColor: Colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionCardSelected: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  letterCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
  },
  letterCircleSelected: {
    backgroundColor: Colors.burgundy,
  },
  letterText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.charcoal,
  },
  letterTextSelected: {
    color: Colors.warmIvory,
  },
  optionText: {
    flex: 1,
    marginHorizontal: 12,
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.charcoal,
  },
  optionTextSelected: {
    fontFamily: Fonts.sansMedium,
    color: Colors.charcoal,
  },
  footerBar: {
    paddingHorizontal: Layout.screenMargin,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  resultScroll: {
    paddingHorizontal: Layout.screenMargin,
    paddingTop: 10,
    paddingBottom: 32,
  },
  resultHero: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 24,
    alignItems: 'center',
  },
  resultOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.4,
    color: Colors.mutedGold,
    marginTop: 16,
  },
  resultTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 26,
    color: Colors.charcoal,
    marginTop: 4,
  },
  resultSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
  reviewHeading: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
    marginTop: 24,
    marginBottom: 12,
  },
  reviewCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 12,
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewNum: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.textMuted,
  },
  reviewBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reviewStatus: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
  },
  reviewPrompt: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15.5,
    lineHeight: 21,
    color: Colors.charcoal,
    marginTop: 6,
  },
  reviewExplanation: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textMuted,
    marginTop: 8,
  },
  resultActions: {
    marginTop: 14,
    gap: 10,
  },
});
