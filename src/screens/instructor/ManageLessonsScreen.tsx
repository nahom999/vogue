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
import { Lesson, LessonResource } from '../../types';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'ManageLessons'>;

export const ManageLessonsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { courses, saveLesson, moveLessonOrder, toggleLessonPublished } =
    useAppState();
  const course =
    courses.find((c) => c.id === route.params.courseId) ?? courses[0];

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [moduleName, setModuleName] = useState('Module 1');
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('20 min');
  const [overview, setOverview] = useState('');
  const [outcomes, setOutcomes] = useState('');
  const [required, setRequired] = useState(true);
  const [published, setPublished] = useState(false);
  const [resources, setResources] = useState<LessonResource[]>([]);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const openNewLesson = () => {
    setEditingId(null);
    setModuleName(`Module ${Math.ceil((course.lessons.length + 1) / 2)}`);
    setTitle('');
    setDuration('20 min');
    setOverview('');
    setOutcomes('');
    setRequired(true);
    setPublished(false);
    setResources([]);
    setEditorOpen(true);
  };

  const openEditLesson = (lesson: Lesson) => {
    setEditingId(lesson.id);
    setModuleName(lesson.moduleName ?? 'Module 1');
    setTitle(lesson.title);
    setDuration(lesson.duration);
    setOverview(lesson.overview);
    setOutcomes(lesson.keyTakeaways.join('\n'));
    setRequired(lesson.required !== false);
    setPublished(lesson.published !== false);
    setResources(lesson.resources);
    setEditorOpen(true);
  };

  const handleAttachSample = (type: LessonResource['type'], name: string) => {
    setResources((prev) => [
      ...prev,
      {
        id: `res-${Date.now()}`,
        title: name,
        type,
        size: type === 'Video' ? '148 MB' : '1.6 MB',
      },
    ]);
  };

  const handleSaveLesson = (asPublished: boolean) => {
    const existing = course.lessons.find((l) => l.id === editingId);
    const lessonObj: Lesson = {
      id: existing?.id ?? `${course.id}-l-${Date.now()}`,
      courseId: course.id,
      number: existing?.number ?? course.lessons.length + 1,
      title: title.trim() || 'New Studio Lesson',
      duration: duration.trim() || '20 min',
      overview:
        overview.trim() ||
        'Guided practical demonstration and studio pattern critique.',
      keyTakeaways: outcomes
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      notes: existing?.notes ?? [],
      resources,
      qa: existing?.qa ?? [],
      moduleName: moduleName.trim() || 'Module 1',
      required,
      published: asPublished,
    };

    saveLesson(course.id, lessonObj);
    setEditorOpen(false);
    setDemoNotice(
      `Demo saved: "${lessonObj.title}" (${asPublished ? 'Published' : 'Draft'}).`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Lessons & Materials"
        subtitle={course.title}
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            onPress={openNewLesson}
            style={styles.addBtn}
            accessibilityRole="button"
            accessibilityLabel="Add lesson"
          >
            <Ionicons name="add" size={22} color={Colors.warmIvory} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {demoNotice ? (
          <View style={styles.noticeBanner}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={Colors.successGreen}
            />
            <Text style={styles.noticeText}>{demoNotice}</Text>
          </View>
        ) : null}

        <View style={styles.topRow}>
          <Text style={styles.countText}>
            {course.lessons.length} lessons ·{' '}
            {course.lessons.filter((l) => l.published !== false).length}{' '}
            published
          </Text>
          <PillButton label="Add Lesson" compact onPress={openNewLesson} />
        </View>

        {course.lessons.map((lesson, index) => {
          const isPub = lesson.published !== false;
          return (
            <View key={lesson.id} style={[styles.lessonCard, Shadows.subtle]}>
              <View style={styles.lessonHeader}>
                <View style={styles.numCircle}>
                  <Text style={styles.numText}>{lesson.number}</Text>
                </View>
                <View style={styles.lessonInfo}>
                  <Text style={styles.moduleLabel}>
                    {lesson.moduleName ?? 'Module 1'} ·{' '}
                    {lesson.required === false ? 'Optional' : 'Required'}
                  </Text>
                  <Text style={styles.lessonTitle}>{lesson.title}</Text>
                  <Text style={styles.lessonMeta}>
                    {lesson.duration} · {lesson.resources.length} attachments
                  </Text>
                </View>
                <StatusBadge
                  label={isPub ? 'Published' : 'Draft'}
                  tone={isPub ? 'success' : 'neutral'}
                />
              </View>

              <View style={styles.controlsRow}>
                <TouchableOpacity
                  onPress={() => moveLessonOrder(course.id, lesson.id, 'up')}
                  disabled={index === 0}
                  style={[styles.ctrlBtn, index === 0 && { opacity: 0.4 }]}
                >
                  <Ionicons name="arrow-up" size={16} color={Colors.charcoal} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => moveLessonOrder(course.id, lesson.id, 'down')}
                  disabled={index === course.lessons.length - 1}
                  style={[
                    styles.ctrlBtn,
                    index === course.lessons.length - 1 && { opacity: 0.4 },
                  ]}
                >
                  <Ionicons
                    name="arrow-down"
                    size={16}
                    color={Colors.charcoal}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => toggleLessonPublished(course.id, lesson.id)}
                  style={styles.ctrlWide}
                >
                  <Text style={styles.ctrlWideText}>
                    {isPub ? 'Set Draft' : 'Publish'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => openEditLesson(lesson)}
                  style={styles.editBtn}
                >
                  <Ionicons
                    name="create-outline"
                    size={15}
                    color={Colors.burgundy}
                  />
                  <Text style={styles.editBtnText}>Edit</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Lesson Editor Modal */}
      <Modal
        visible={editorOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setEditorOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {editingId ? 'Edit Lesson' : 'New Lesson'}
                </Text>
                <TouchableOpacity
                  onPress={() => setEditorOpen(false)}
                  style={styles.closeBtn}
                >
                  <Ionicons name="close" size={22} color={Colors.charcoal} />
                </TouchableOpacity>
              </View>

              <Text style={styles.fieldLabel}>Module Name</Text>
              <TextInput
                value={moduleName}
                onChangeText={setModuleName}
                style={styles.input}
              />

              <Text style={styles.fieldLabel}>Lesson Title</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="e.g., Truing the Shoulder & Armscye"
                placeholderTextColor={Colors.textSubtle}
                style={styles.input}
              />

              <Text style={styles.fieldLabel}>Estimated Duration</Text>
              <TextInput
                value={duration}
                onChangeText={setDuration}
                style={styles.input}
              />

              <Text style={styles.fieldLabel}>Description</Text>
              <TextInput
                value={overview}
                onChangeText={setOverview}
                multiline
                placeholder="Describe step-by-step lesson instructions..."
                placeholderTextColor={Colors.textSubtle}
                style={[styles.input, { minHeight: 72, textAlignVertical: 'top' }]}
              />

              <Text style={styles.fieldLabel}>Learning Outcomes (1 per line)</Text>
              <TextInput
                value={outcomes}
                onChangeText={setOutcomes}
                multiline
                placeholder="Key studio takeaways..."
                placeholderTextColor={Colors.textSubtle}
                style={[styles.input, { minHeight: 68, textAlignVertical: 'top' }]}
              />

              <View style={styles.switchRow}>
                <Text style={styles.switchLabel}>Required for Completion</Text>
                <Switch
                  value={required}
                  onValueChange={setRequired}
                  trackColor={{ false: Colors.border, true: Colors.burgundy }}
                  thumbColor={Colors.warmIvory}
                />
              </View>

              <Text style={styles.fieldLabel}>
                Attach Materials (Demo Picker)
              </Text>
              <View style={styles.attachRow}>
                <TouchableOpacity
                  onPress={() =>
                    handleAttachSample('Video', 'Atelier Studio Demo.mp4')
                  }
                  style={styles.attachChip}
                >
                  <Text style={styles.attachChipText}>+ Video</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    handleAttachSample('PDF', 'Pattern Drafting Sheet.pdf')
                  }
                  style={styles.attachChip}
                >
                  <Text style={styles.attachChipText}>+ PDF</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    handleAttachSample('Slides', 'Lecture Deck.pdf')
                  }
                  style={styles.attachChip}
                >
                  <Text style={styles.attachChipText}>+ Slides</Text>
                </TouchableOpacity>
              </View>

              {resources.map((r) => (
                <View key={r.id} style={styles.resRow}>
                  <Ionicons
                    name="document-attach-outline"
                    size={16}
                    color={Colors.burgundy}
                  />
                  <Text style={styles.resTitle}>{r.title}</Text>
                  <Text style={styles.resType}>{r.type}</Text>
                </View>
              ))}

              <View style={styles.modalActions}>
                <PillButton
                  label="Publish Lesson (Demo)"
                  fullWidth
                  onPress={() => handleSaveLesson(true)}
                />
                <PillButton
                  label="Save as Draft (Demo)"
                  variant="outline"
                  fullWidth
                  onPress={() => handleSaveLesson(false)}
                />
              </View>
            </ScrollView>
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
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  countText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.textMuted,
  },
  lessonCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  lessonHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  numCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.softBlush,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.burgundy,
  },
  lessonInfo: {
    flex: 1,
    marginHorizontal: 10,
  },
  moduleLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: Colors.burgundy,
  },
  lessonTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    color: Colors.charcoal,
    marginTop: 2,
  },
  lessonMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 8,
  },
  ctrlBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctrlWide: {
    flex: 1,
    minHeight: 36,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctrlWideText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
  },
  editBtn: {
    minHeight: 36,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: Colors.softBlush,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  editBtnText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.burgundy,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlayDark,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: '90%',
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
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  switchLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
  attachRow: {
    flexDirection: 'row',
    gap: 8,
  },
  attachChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.softBlush,
  },
  attachChipText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.burgundy,
  },
  resRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warmIvory,
    padding: 10,
    borderRadius: 10,
    marginTop: 8,
    gap: 8,
  },
  resTitle: {
    flex: 1,
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.charcoal,
  },
  resType: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11,
    color: Colors.burgundy,
  },
  modalActions: {
    marginTop: 20,
    gap: 10,
  },
});
