import React, { useState } from 'react';
import {
  Image,
  Modal,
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
import { SAMPLE_UPLOAD_OPTIONS } from '../data/mockData';
import { useAppState } from '../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';
import { StatusBadge } from '../components/StatusBadge';
import { PillButton } from '../components/PillButton';
import { AssignmentStatus } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Assignment'>;

export const AssignmentScreen: React.FC<Props> = ({ route, navigation }) => {
  const {
    assignments,
    uploadAssignmentFile,
    clearAssignmentUpload,
    submitAssignment,
    setAssignmentStatusDemo,
  } = useAppState();

  const assignment =
    assignments.find((a) => a.id === route.params?.assignmentId) ??
    assignments[0];

  const [pickerVisible, setPickerVisible] = useState(false);

  const statusTone =
    assignment.status === 'Approved'
      ? 'success'
      : assignment.status === 'In Review'
      ? 'gold'
      : 'burgundy';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Studio Assignment"
        subtitle={assignment.courseTitle}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Project Brief Hero */}
        <View style={[styles.heroCard, Shadows.card]}>
          <Image
            source={assignment.image}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroContent}>
            <View style={styles.statusRow}>
              <StatusBadge label={assignment.status} tone={statusTone} />
              <View style={styles.dueBadge}>
                <Ionicons
                  name="calendar-outline"
                  size={13}
                  color={Colors.textMuted}
                />
                <Text style={styles.dueText}>Due {assignment.dueDate}</Text>
              </View>
            </View>

            <Text style={styles.title}>{assignment.title}</Text>
            <Text style={styles.description}>{assignment.description}</Text>
          </View>
        </View>

        {/* Required Deliverables */}
        <View style={[styles.sectionCard, Shadows.subtle]}>
          <Text style={styles.sectionTitle}>Required Deliverables</Text>
          <View style={styles.deliverablesList}>
            {assignment.deliverables.map((item, idx) => (
              <View key={idx} style={styles.deliverableRow}>
                <View style={styles.deliverableIndex}>
                  <Text style={styles.deliverableNum}>{idx + 1}</Text>
                </View>
                <Text style={styles.deliverableText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Upload Tile for Photos or Sketches */}
        <View style={[styles.sectionCard, Shadows.subtle]}>
          <View style={styles.uploadHeader}>
            <Text style={styles.sectionTitle}>Your Studio Submission</Text>
            {assignment.uploadedImageUri ? (
              <TouchableOpacity
                onPress={() => clearAssignmentUpload(assignment.id)}
              >
                <Text style={styles.clearText}>Replace</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          {assignment.uploadedImageUri ? (
            <View style={styles.uploadedPreview}>
              <Image
                source={assignment.uploadedImageUri}
                style={styles.uploadedThumb}
                resizeMode="cover"
              />
              <View style={styles.uploadedMeta}>
                <View style={styles.uploadedBadgeRow}>
                  <Ionicons
                    name="checkmark-circle"
                    size={16}
                    color={Colors.successGreen}
                  />
                  <Text style={styles.uploadedReady}>Ready for Critique</Text>
                </View>
                <Text style={styles.uploadedFileName}>
                  {assignment.uploadedFileName}
                </Text>
                <Text style={styles.uploadedSub}>
                  {assignment.submittedAt
                    ? `Submitted ${assignment.submittedAt}`
                    : 'Attached locally · High-resolution atelier preview'}
                </Text>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => setPickerVisible(true)}
              activeOpacity={0.85}
              style={styles.uploadTile}
              accessibilityRole="button"
              accessibilityLabel="Upload photos or sketches"
            >
              <View style={styles.uploadIconCircle}>
                <Ionicons
                  name="camera-outline"
                  size={24}
                  color={Colors.burgundy}
                />
              </View>
              <Text style={styles.uploadTitle}>
                Upload Photos or Sketches
              </Text>
              <Text style={styles.uploadSub}>
                Tap to attach muslin fitting views or pattern flatlays
              </Text>
            </TouchableOpacity>
          )}

          <View style={styles.submitWrap}>
            <PillButton
              label={
                assignment.status === 'Not Started'
                  ? 'Submit Assignment'
                  : assignment.status === 'In Review'
                  ? 'Submitted · In Review'
                  : 'Work Approved'
              }
              variant={
                assignment.status === 'Approved'
                  ? 'success'
                  : assignment.status === 'In Review'
                  ? 'secondary'
                  : 'primary'
              }
              fullWidth
              onPress={() => submitAssignment(assignment.id)}
              icon={
                <Ionicons
                  name={
                    assignment.status === 'Not Started'
                      ? 'cloud-upload-outline'
                      : 'checkmark-done-outline'
                  }
                  size={18}
                  color={
                    assignment.status === 'In Review'
                      ? Colors.burgundy
                      : Colors.warmIvory
                  }
                />
              }
            />
          </View>
        </View>

        {/* Instructor Feedback Preview */}
        <View style={[styles.feedbackCard, Shadows.subtle]}>
          <View style={styles.feedbackHeader}>
            <View>
              <Text style={styles.feedbackOverline}>INSTRUCTOR FEEDBACK</Text>
              <Text style={styles.feedbackAuthor}>
                Critique by {assignment.instructorName}
              </Text>
            </View>
            <StatusBadge
              label={
                assignment.status === 'Approved' ? 'Approved' : 'Preview'
              }
              tone={assignment.status === 'Approved' ? 'success' : 'gold'}
            />
          </View>

          <View style={styles.quoteBlock}>
            <Text style={styles.quoteText}>
              “{assignment.instructorFeedback}”
            </Text>
          </View>

          {/* Presentation Demo State Switcher */}
          <View style={styles.demoStateBar}>
            <Text style={styles.demoLabel}>Preview state:</Text>
            {(['Not Started', 'In Review', 'Approved'] as AssignmentStatus[]).map(
              (stateOption) => {
                const active = assignment.status === stateOption;
                return (
                  <TouchableOpacity
                    key={stateOption}
                    onPress={() =>
                      setAssignmentStatusDemo(assignment.id, stateOption)
                    }
                    style={[
                      styles.demoPill,
                      active && styles.demoPillActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.demoPillText,
                        active && styles.demoPillTextActive,
                      ]}
                    >
                      {stateOption}
                    </Text>
                  </TouchableOpacity>
                );
              }
            )}
          </View>
        </View>
      </ScrollView>

      {/* Mock Sample Upload Picker Modal */}
      <Modal
        visible={pickerVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setPickerVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Atelier File</Text>
              <TouchableOpacity
                onPress={() => setPickerVisible(false)}
                style={styles.modalClose}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalSub}>
              Choose a studio photograph or sketch to attach for{' '}
              {assignment.instructorName}’s critique.
            </Text>

            {SAMPLE_UPLOAD_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.id}
                activeOpacity={0.85}
                onPress={() => {
                  uploadAssignmentFile(
                    assignment.id,
                    option.image,
                    option.label
                  );
                  setPickerVisible(false);
                }}
                style={styles.optionRow}
              >
                <Image
                  source={option.image}
                  style={styles.optionThumb}
                  resizeMode="cover"
                />
                <View style={styles.optionInfo}>
                  <Text style={styles.optionLabel}>{option.label}</Text>
                  <Text style={styles.optionSub}>{option.subtitle}</Text>
                </View>
                <Ionicons
                  name="add-circle-outline"
                  size={22}
                  color={Colors.burgundy}
                />
              </TouchableOpacity>
            ))}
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
    paddingBottom: 32,
  },
  heroCard: {
    marginHorizontal: Layout.screenMargin,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: 190,
    backgroundColor: Colors.softBlush,
  },
  heroContent: {
    padding: 16,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  dueBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dueText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
  },
  title: {
    fontFamily: Fonts.serifBold,
    fontSize: 22,
    lineHeight: 28,
    color: Colors.charcoal,
    marginTop: 10,
  },
  description: {
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textMuted,
    marginTop: 8,
  },
  sectionCard: {
    marginHorizontal: Layout.screenMargin,
    marginTop: 18,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  sectionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 18,
    color: Colors.charcoal,
  },
  deliverablesList: {
    marginTop: 12,
    gap: 10,
  },
  deliverableRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  deliverableIndex: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.softBlush,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 1,
  },
  deliverableNum: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11.5,
    color: Colors.burgundy,
  },
  deliverableText: {
    flex: 1,
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.charcoal,
  },
  uploadHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  clearText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.burgundy,
  },
  uploadTile: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.burgundy,
    borderRadius: Layout.cardRadiusSmall,
    backgroundColor: Colors.warmIvory,
    paddingVertical: 26,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  uploadIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.softBlush,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  uploadTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16.5,
    color: Colors.charcoal,
  },
  uploadSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  uploadedPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: Layout.cardRadiusSmall,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  uploadedThumb: {
    width: 72,
    height: 72,
    borderRadius: 10,
    backgroundColor: Colors.softBlush,
  },
  uploadedMeta: {
    flex: 1,
    marginLeft: 12,
  },
  uploadedBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  uploadedReady: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.successGreen,
  },
  uploadedFileName: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 14,
    color: Colors.charcoal,
    marginTop: 3,
  },
  uploadedSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  submitWrap: {
    marginTop: 16,
  },
  feedbackCard: {
    marginHorizontal: Layout.screenMargin,
    marginTop: 18,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  feedbackHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  feedbackOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    letterSpacing: 1.2,
    color: Colors.burgundy,
  },
  feedbackAuthor: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
    marginTop: 2,
  },
  quoteBlock: {
    marginTop: 12,
    padding: 14,
    borderRadius: 12,
    backgroundColor: Colors.warmIvory,
    borderLeftWidth: 3,
    borderLeftColor: Colors.mutedGold,
  },
  quoteText: {
    fontFamily: Fonts.serifItalic,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.charcoal,
  },
  demoStateBar: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  demoLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11.5,
    color: Colors.textMuted,
    marginRight: 4,
  },
  demoPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: Colors.surfaceAlt,
  },
  demoPillActive: {
    backgroundColor: Colors.softBlush,
  },
  demoPillText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11,
    color: Colors.textMuted,
  },
  demoPillTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.burgundy,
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
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 21,
    color: Colors.charcoal,
  },
  modalClose: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    color: Colors.textMuted,
    marginTop: 4,
    marginBottom: 16,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: Layout.cardRadiusSmall,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 10,
  },
  optionThumb: {
    width: 54,
    height: 54,
    borderRadius: 10,
    backgroundColor: Colors.softBlush,
  },
  optionInfo: {
    flex: 1,
    marginHorizontal: 12,
  },
  optionLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 14,
    color: Colors.charcoal,
  },
  optionSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
