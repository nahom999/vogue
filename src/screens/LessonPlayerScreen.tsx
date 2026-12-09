import React, { useMemo, useState } from 'react';
import {
  Image,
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
import { RootStackParamList } from '../navigation/types';
import { COURSES, QUIZZES } from '../data/mockData';
import { useAppState } from '../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';
import { ProgressBar } from '../components/ProgressBar';
import { PillButton } from '../components/PillButton';
import { StatusBadge } from '../components/StatusBadge';
import { LessonNote } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'LessonPlayer'>;

type LessonTab = 'Overview' | 'Notes' | 'Resources' | 'Q&A';

export const LessonPlayerScreen: React.FC<Props> = ({ route, navigation }) => {
  const { courseId, lessonId } = route.params;
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];

  const initialIndex = useMemo(() => {
    if (!lessonId) return 0;
    const found = course.lessons.findIndex((l) => l.id === lessonId);
    return found >= 0 ? found : 0;
  }, [course.lessons, lessonId]);

  const [lessonIndex, setLessonIndex] = useState(initialIndex);
  const [activeTab, setActiveTab] = useState<LessonTab>('Overview');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackPercent, setPlaybackPercent] = useState(32);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);
  const [customNotes, setCustomNotes] = useState<Record<string, LessonNote[]>>({});
  const [noteDraft, setNoteDraft] = useState('');

  const {
    isLessonComplete,
    toggleLessonComplete,
    getCourseProgress,
    assignments,
  } = useAppState();

  const lesson = course.lessons[lessonIndex] ?? course.lessons[0];
  const completed = isLessonComplete(lesson.id);
  const courseProgress = getCourseProgress(course.id);

  const assignmentForLesson =
    assignments.find((a) => a.id === lesson.assignmentId) ?? assignments[0];
  const quizForLesson =
    QUIZZES.find((q) => q.id === lesson.quizId) ?? QUIZZES[0];

  const allNotes = [
    ...lesson.notes,
    ...(customNotes[lesson.id] ?? []),
  ];

  const currentTimestamp = useMemo(() => {
    const totalMinutes = parseInt(lesson.duration, 10) || 20;
    const elapsedSeconds = Math.round((playbackPercent / 100) * totalMinutes * 60);
    const mins = Math.floor(elapsedSeconds / 60);
    const secs = elapsedSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [lesson.duration, playbackPercent]);

  const handlePrev = () => {
    if (lessonIndex > 0) {
      setLessonIndex((prev) => prev - 1);
      setIsPlaying(false);
      setPlaybackPercent(15);
    }
  };

  const handleNext = () => {
    if (lessonIndex < course.lessons.length - 1) {
      setLessonIndex((prev) => prev + 1);
      setIsPlaying(false);
      setPlaybackPercent(10);
    }
  };

  const handleDownload = (resourceId: string) => {
    setDownloadedIds((prev) =>
      prev.includes(resourceId) ? prev : [...prev, resourceId]
    );
  };

  const handleAddNote = () => {
    const trimmed = noteDraft.trim();
    if (!trimmed) return;
    const newNote: LessonNote = {
      id: `custom-${Date.now()}`,
      timestamp: currentTimestamp,
      text: trimmed,
    };
    setCustomNotes((prev) => ({
      ...prev,
      [lesson.id]: [...(prev[lesson.id] ?? []), newNote],
    }));
    setNoteDraft('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title={course.title}
        subtitle={`Lesson ${lesson.number} of ${course.lessons.length}`}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Video / Visual Lesson Placeholder */}
        <View style={[styles.playerCard, Shadows.card]}>
          <Image
            source={course.image}
            style={styles.playerBackdrop}
            resizeMode="cover"
          />
          <View style={styles.playerOverlay}>
            <View style={styles.playerTopMeta}>
              <View style={styles.studioPill}>
                <View style={styles.liveDot} />
                <Text style={styles.studioPillText}>VOGUE STUDIO · HD</Text>
              </View>
              <Text style={styles.durationBadge}>{lesson.duration}</Text>
            </View>

            <TouchableOpacity
              onPress={() => setIsPlaying((p) => !p)}
              activeOpacity={0.85}
              style={styles.playButton}
              accessibilityRole="button"
              accessibilityLabel={isPlaying ? 'Pause lesson' : 'Play lesson'}
            >
              <Ionicons
                name={isPlaying ? 'pause' : 'play'}
                size={28}
                color={Colors.warmIvory}
              />
            </TouchableOpacity>

            <View style={styles.scrubberBlock}>
              <View style={styles.scrubberTimes}>
                <Text style={styles.timeText}>{currentTimestamp}</Text>
                <Text style={styles.timeText}>
                  {isPlaying ? 'Playing Studio Demo' : 'Paused'}
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() =>
                  setPlaybackPercent((prev) => (prev >= 90 ? 15 : prev + 25))
                }
                style={styles.scrubberTrack}
              >
                <View
                  style={[
                    styles.scrubberFill,
                    { width: `${playbackPercent}%` },
                  ]}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Lesson Title & Course Progress */}
        <View style={styles.titleBlock}>
          <View style={styles.titleRow}>
            <StatusBadge
              label={`LESSON ${lesson.number} · ${lesson.duration}`}
              tone="blush"
            />
            {completed ? (
              <StatusBadge label="Completed" tone="success" />
            ) : null}
          </View>

          <Text style={styles.lessonTitle}>{lesson.title}</Text>

          <View style={styles.progressSection}>
            <View style={styles.progressLabels}>
              <Text style={styles.progressLabel}>Course Progress</Text>
              <Text style={styles.progressPercent}>
                {courseProgress.completed} of {courseProgress.total} complete (
                {courseProgress.percent}%)
              </Text>
            </View>
            <ProgressBar progress={courseProgress.percent} />
          </View>

          <View style={styles.markRow}>
            <PillButton
              label={completed ? 'Completed' : 'Mark Complete'}
              variant={completed ? 'success' : 'primary'}
              fullWidth
              onPress={() => toggleLessonComplete(lesson.id)}
              icon={
                <Ionicons
                  name={completed ? 'checkmark-circle' : 'checkmark-circle-outline'}
                  size={18}
                  color={Colors.warmIvory}
                />
              }
            />
          </View>
        </View>

        {/* Segmented Tabs: Overview, Notes, Resources, Q&A */}
        <View style={styles.tabsRow}>
          {(['Overview', 'Notes', 'Resources', 'Q&A'] as LessonTab[]).map(
            (tab) => {
              const active = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={[styles.tabItem, active && styles.tabItemActive]}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                >
                  <Text
                    style={[styles.tabText, active && styles.tabTextActive]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            }
          )}
        </View>

        {/* Tab Panel Content */}
        <View style={styles.tabPanel}>
          {activeTab === 'Overview' ? (
            <View>
              <Text style={styles.panelHeading}>Lesson Brief</Text>
              <Text style={styles.panelBody}>{lesson.overview}</Text>

              <Text style={[styles.panelHeading, { marginTop: 18 }]}>
                Key Atelier Points
              </Text>
              {lesson.keyTakeaways.map((point, idx) => (
                <View key={idx} style={styles.takeawayRow}>
                  <View style={styles.bulletDot} />
                  <Text style={styles.takeawayText}>{point}</Text>
                </View>
              ))}

              {/* Connected Learning Actions -> Assignment & Quiz */}
              <Text style={[styles.panelHeading, { marginTop: 20 }]}>
                Practice & Assessment
              </Text>

              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() =>
                  navigation.navigate('Assignment', {
                    assignmentId: assignmentForLesson.id,
                  })
                }
                style={[styles.actionCard, Shadows.subtle]}
              >
                <View style={styles.actionIconWrap}>
                  <Ionicons
                    name="cut-outline"
                    size={20}
                    color={Colors.burgundy}
                  />
                </View>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionOverline}>STUDIO ASSIGNMENT</Text>
                  <Text style={styles.actionTitle}>
                    {assignmentForLesson.title}
                  </Text>
                  <Text style={styles.actionSub}>
                    Status: {assignmentForLesson.status} · Due{' '}
                    {assignmentForLesson.dueDate}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={Colors.textMuted}
                />
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() =>
                  navigation.navigate('Quiz', {
                    quizId: quizForLesson.id,
                    courseId: course.id,
                  })
                }
                style={[styles.actionCard, Shadows.subtle]}
              >
                <View
                  style={[
                    styles.actionIconWrap,
                    { backgroundColor: Colors.goldTint },
                  ]}
                >
                  <Ionicons
                    name="ribbon-outline"
                    size={20}
                    color="#8A6B2F"
                  />
                </View>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionOverline}>KNOWLEDGE CHECK</Text>
                  <Text style={styles.actionTitle}>{quizForLesson.title}</Text>
                  <Text style={styles.actionSub}>{quizForLesson.duration}</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={Colors.textMuted}
                />
              </TouchableOpacity>
            </View>
          ) : null}

          {activeTab === 'Notes' ? (
            <View>
              <Text style={styles.panelHeading}>Timestamped Studio Notes</Text>
              {allNotes.length === 0 ? (
                <Text style={styles.emptyTabText}>
                  No saved notes for this lesson yet. Add your own atelier note below.
                </Text>
              ) : (
                allNotes.map((note) => (
                  <TouchableOpacity
                    key={note.id}
                    onPress={() => setPlaybackPercent(48)}
                    style={[styles.noteCard, Shadows.subtle]}
                  >
                    <View style={styles.timestampChip}>
                      <Text style={styles.timestampText}>{note.timestamp}</Text>
                    </View>
                    <Text style={styles.noteText}>{note.text}</Text>
                  </TouchableOpacity>
                ))
              )}

              <View style={styles.addNoteBox}>
                <TextInput
                  value={noteDraft}
                  onChangeText={setNoteDraft}
                  placeholder={`Add note at ${currentTimestamp}...`}
                  placeholderTextColor={Colors.textSubtle}
                  style={styles.noteInput}
                />
                <PillButton
                  label="Save"
                  compact
                  onPress={handleAddNote}
                  disabled={!noteDraft.trim()}
                />
              </View>
            </View>
          ) : null}

          {activeTab === 'Resources' ? (
            <View>
              <Text style={styles.panelHeading}>Downloadable Materials</Text>
              {lesson.resources.length === 0 ? (
                <Text style={styles.emptyTabText}>
                  No pattern sheets attached to this lesson.
                </Text>
              ) : (
                lesson.resources.map((res) => {
                  const isDownloaded = downloadedIds.includes(res.id);
                  return (
                    <View key={res.id} style={[styles.resourceCard, Shadows.subtle]}>
                      <View style={styles.resourceIcon}>
                        <Ionicons
                          name="document-text-outline"
                          size={20}
                          color={Colors.burgundy}
                        />
                      </View>
                      <View style={styles.resourceInfo}>
                        <Text style={styles.resourceTitle}>{res.title}</Text>
                        <Text style={styles.resourceMeta}>
                          {res.type} · {res.size}
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => handleDownload(res.id)}
                        style={[
                          styles.downloadBtn,
                          isDownloaded && styles.downloadBtnDone,
                        ]}
                      >
                        <Ionicons
                          name={isDownloaded ? 'checkmark' : 'download-outline'}
                          size={16}
                          color={
                            isDownloaded ? Colors.successGreen : Colors.burgundy
                          }
                        />
                        <Text
                          style={[
                            styles.downloadText,
                            isDownloaded && { color: Colors.successGreen },
                          ]}
                        >
                          {isDownloaded ? 'Saved' : 'Get'}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })
              )}
            </View>
          ) : null}

          {activeTab === 'Q&A' ? (
            <View>
              <Text style={styles.panelHeading}>Atelier Q&A</Text>
              {lesson.qa.length === 0 ? (
                <Text style={styles.emptyTabText}>
                  No studio questions posted for this lesson yet.
                </Text>
              ) : (
                lesson.qa.map((item) => (
                  <View key={item.id} style={[styles.qaCard, Shadows.subtle]}>
                    <View style={styles.qaHeader}>
                      <Text style={styles.qaStudent}>{item.studentName}</Text>
                      <Text style={styles.qaTime}>{item.timeAgo}</Text>
                    </View>
                    <Text style={styles.qaQuestion}>{item.question}</Text>
                    <View style={styles.qaReplyBox}>
                      <Text style={styles.qaReplyAuthor}>
                        {course.instructor.name} · Instructor
                      </Text>
                      <Text style={styles.qaReplyText}>
                        {item.instructorReply}
                      </Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          ) : null}
        </View>
      </ScrollView>

      {/* Previous & Next Lesson Footer */}
      <View style={styles.footerNav}>
        <PillButton
          label="Previous"
          variant="outline"
          compact
          disabled={lessonIndex === 0}
          onPress={handlePrev}
          icon={
            <Ionicons
              name="chevron-back"
              size={16}
              color={Colors.charcoal}
            />
          }
          style={styles.navBtn}
        />
        <PillButton
          label="Next Lesson"
          variant="secondary"
          compact
          disabled={lessonIndex >= course.lessons.length - 1}
          onPress={handleNext}
          icon={
            <Ionicons
              name="chevron-forward"
              size={16}
              color={Colors.burgundy}
            />
          }
          style={styles.navBtn}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.warmIvory,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  playerCard: {
    marginHorizontal: Layout.screenMargin,
    borderRadius: 20,
    overflow: 'hidden',
    height: 218,
    backgroundColor: Colors.charcoal,
  },
  playerBackdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.45,
  },
  playerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(41, 37, 31, 0.42)',
    padding: 14,
    justifyContent: 'space-between',
  },
  playerTopMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  studioPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(41, 37, 31, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.mutedGold,
    marginRight: 6,
  },
  studioPillText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    letterSpacing: 1,
    color: Colors.warmIvory,
  },
  durationBadge: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11.5,
    color: Colors.warmIvory,
    backgroundColor: 'rgba(41, 37, 31, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  playButton: {
    alignSelf: 'center',
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: Colors.burgundy,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.warmIvory,
  },
  scrubberBlock: {
    gap: 6,
  },
  scrubberTimes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 11,
    color: Colors.warmIvory,
  },
  scrubberTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(245, 240, 232, 0.35)',
    overflow: 'hidden',
  },
  scrubberFill: {
    height: '100%',
    backgroundColor: Colors.mutedGold,
    borderRadius: 3,
  },
  titleBlock: {
    paddingHorizontal: Layout.screenMargin,
    marginTop: 18,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  lessonTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 24,
    lineHeight: 30,
    color: Colors.charcoal,
    marginTop: 10,
  },
  progressSection: {
    marginTop: 14,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 7,
  },
  progressLabel: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
  },
  progressPercent: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
  },
  markRow: {
    marginTop: 16,
  },
  tabsRow: {
    flexDirection: 'row',
    marginHorizontal: Layout.screenMargin,
    marginTop: 22,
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
  tabPanel: {
    paddingHorizontal: Layout.screenMargin,
    paddingTop: 18,
  },
  panelHeading: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 18,
    color: Colors.charcoal,
    marginBottom: 8,
  },
  panelBody: {
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textMuted,
  },
  takeawayRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 8,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.burgundy,
    marginTop: 7,
    marginRight: 10,
  },
  takeawayText: {
    flex: 1,
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.charcoal,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginTop: 10,
  },
  actionIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.softBlush,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionInfo: {
    flex: 1,
    marginHorizontal: 12,
  },
  actionOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    letterSpacing: 1.1,
    color: Colors.burgundy,
  },
  actionTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15.5,
    color: Colors.charcoal,
    marginTop: 2,
  },
  actionSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  timestampChip: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: Colors.softBlush,
    marginRight: 12,
  },
  timestampText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11.5,
    color: Colors.burgundy,
  },
  noteText: {
    flex: 1,
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.charcoal,
  },
  addNoteBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  noteInput: {
    flex: 1,
    minHeight: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  resourceIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.softBlush,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resourceInfo: {
    flex: 1,
    marginHorizontal: 12,
  },
  resourceTitle: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
  resourceMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  downloadBtn: {
    minHeight: 38,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: Colors.softBlush,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  downloadBtnDone: {
    backgroundColor: Colors.successTint,
  },
  downloadText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.burgundy,
  },
  qaCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  qaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  qaStudent: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.charcoal,
  },
  qaTime: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
  },
  qaQuestion: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.charcoal,
  },
  qaReplyBox: {
    marginTop: 10,
    padding: 12,
    borderRadius: 10,
    backgroundColor: Colors.warmIvory,
    borderLeftWidth: 3,
    borderLeftColor: Colors.burgundy,
  },
  qaReplyAuthor: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11.5,
    color: Colors.burgundy,
    marginBottom: 3,
  },
  qaReplyText: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.charcoal,
  },
  emptyTabText: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    color: Colors.textMuted,
    paddingVertical: 14,
  },
  footerNav: {
    paddingHorizontal: Layout.screenMargin,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  navBtn: {
    flex: 1,
  },
});
