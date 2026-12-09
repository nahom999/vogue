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
import { RootStackParamList } from '../navigation/types';
import { IMAGES, STUDENT_PROFILE } from '../data/mockData';
import { useAppState } from '../context/AppContext';
import { PortfolioProject } from '../types';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';
import { PillButton } from '../components/PillButton';
import { StatusBadge } from '../components/StatusBadge';

type Props = NativeStackScreenProps<RootStackParamList, 'Portfolio'>;

type PortfolioFilter =
  | 'All'
  | PortfolioProject['category'];

const PORTFOLIO_CATEGORIES: PortfolioFilter[] = [
  'All',
  'Finished Creative Work',
  'Garment Construction',
  'Textile Experiments',
  'Fashion Sketches',
];

const SAMPLE_ARTWORK_PRESETS = [
  { label: 'Draped Ivory Gown', image: IMAGES.portfolioDraped },
  { label: 'Smocked Silk Study', image: IMAGES.portfolioTextile },
  { label: 'Tailored Wool Coat', image: IMAGES.portfolioFinal },
];

export const PortfolioScreen: React.FC<Props> = ({ navigation }) => {
  const { portfolioProjects, addPortfolioProject, toggleProjectPublished } =
    useAppState();

  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioFilter>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<PortfolioProject['category']>(
    'Finished Creative Work'
  );
  const [newMaterials, setNewMaterials] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [presetIndex, setPresetIndex] = useState(0);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return portfolioProjects;
    return portfolioProjects.filter((p) => p.category === selectedCategory);
  }, [portfolioProjects, selectedCategory]);

  const handleCreateProject = () => {
    addPortfolioProject({
      title: newTitle || 'Bias Silk Evening Study',
      category: newCategory,
      courseTag: 'Atelier Studio Elective',
      materials: newMaterials || 'Silk Charmeuse & Hand-rolled Linen',
      summary:
        newSummary ||
        'Portrait study exploring sculptural bias movement and clean atelier seam finishing.',
      image: SAMPLE_ARTWORK_PRESETS[presetIndex].image,
    });
    setNewTitle('');
    setNewMaterials('');
    setNewSummary('');
    setAddModalOpen(false);
  };

  const selectedDetailProject =
    portfolioProjects.find((p) => p.id === activeProject?.id) ?? activeProject;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Student Portfolio"
        subtitle={`${STUDENT_PROFILE.name} · Lookbook`}
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            onPress={() => setAddModalOpen(true)}
            style={styles.addHeaderBtn}
            accessibilityRole="button"
            accessibilityLabel="Add portfolio project"
          >
            <Ionicons name="add" size={22} color={Colors.warmIvory} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Editorial Intro + Add Project CTA */}
        <View style={styles.introBlock}>
          <Text style={styles.introOverline}>CURATED ARCHIVE</Text>
          <Text style={styles.introTitle}>
            Fashion Sketches, Textiles & Final Silhouettes
          </Text>
          <View style={styles.introActionRow}>
            <PillButton
              label="Add Project"
              compact
              onPress={() => setAddModalOpen(true)}
              icon={
                <Ionicons
                  name="add-circle-outline"
                  size={17}
                  color={Colors.warmIvory}
                />
              }
            />
            <Text style={styles.countText}>
              {portfolioProjects.filter((p) => p.published).length} published ·{' '}
              {portfolioProjects.length} total
            </Text>
          </View>
        </View>

        {/* Category Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsScroll}
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Portrait 3:4 Gallery */}
        <View style={styles.galleryGrid}>
          {filteredProjects.map((project) => (
            <TouchableOpacity
              key={project.id}
              activeOpacity={0.9}
              onPress={() => setActiveProject(project)}
              style={[styles.projectCard, Shadows.card]}
            >
              <View style={styles.portraitWrap}>
                <Image
                  source={project.image}
                  style={styles.portraitImage}
                  resizeMode="cover"
                />
                <View style={styles.statusOverlay}>
                  <StatusBadge
                    label={project.published ? 'Published' : 'Draft'}
                    tone={project.published ? 'success' : 'neutral'}
                  />
                </View>
              </View>
              <View style={styles.projectBody}>
                <Text style={styles.projectCategory} numberOfLines={1}>
                  {project.category}
                </Text>
                <Text style={styles.projectTitle} numberOfLines={1}>
                  {project.title}
                </Text>
                <Text style={styles.projectDate}>{project.date}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Project Detail Preview Modal */}
      <Modal
        visible={Boolean(selectedDetailProject)}
        transparent
        animationType="slide"
        onRequestClose={() => setActiveProject(null)}
      >
        {selectedDetailProject ? (
          <View style={styles.modalBackdrop}>
            <View style={styles.detailSheet}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalHeader}>
                  <StatusBadge
                    label={selectedDetailProject.category}
                    tone="blush"
                  />
                  <TouchableOpacity
                    onPress={() => setActiveProject(null)}
                    style={styles.closeBtn}
                  >
                    <Ionicons name="close" size={22} color={Colors.charcoal} />
                  </TouchableOpacity>
                </View>

                <Image
                  source={selectedDetailProject.image}
                  style={styles.detailPortrait}
                  resizeMode="cover"
                />

                <Text style={styles.detailTitle}>
                  {selectedDetailProject.title}
                </Text>
                <Text style={styles.detailMeta}>
                  {selectedDetailProject.courseTag} ·{' '}
                  {selectedDetailProject.date}
                </Text>

                <Text style={styles.detailSectionLabel}>ATELIER NOTES</Text>
                <Text style={styles.detailBody}>
                  {selectedDetailProject.summary}
                </Text>

                <Text style={styles.detailSectionLabel}>
                  MATERIALS & TECHNIQUE
                </Text>
                <Text style={styles.detailBody}>
                  {selectedDetailProject.materials}
                </Text>

                <View style={styles.detailActions}>
                  <PillButton
                    label={
                      selectedDetailProject.published
                        ? 'Published in Lookbook'
                        : 'Publish to Lookbook'
                    }
                    variant={
                      selectedDetailProject.published ? 'success' : 'primary'
                    }
                    fullWidth
                    onPress={() =>
                      toggleProjectPublished(selectedDetailProject.id)
                    }
                  />
                </View>
              </ScrollView>
            </View>
          </View>
        ) : null}
      </Modal>

      {/* Add Project Visual State Modal */}
      <Modal
        visible={addModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setAddModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.detailSheet}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeader}>
                <Text style={styles.addTitle}>Add Portfolio Piece</Text>
                <TouchableOpacity
                  onPress={() => setAddModalOpen(false)}
                  style={styles.closeBtn}
                >
                  <Ionicons name="close" size={22} color={Colors.charcoal} />
                </TouchableOpacity>
              </View>

              <Text style={styles.fieldLabel}>Select Sample Visual (3:4)</Text>
              <View style={styles.presetRow}>
                {SAMPLE_ARTWORK_PRESETS.map((preset, idx) => {
                  const selected = idx === presetIndex;
                  return (
                    <TouchableOpacity
                      key={preset.label}
                      onPress={() => setPresetIndex(idx)}
                      style={[
                        styles.presetThumbWrap,
                        selected && styles.presetThumbSelected,
                      ]}
                    >
                      <Image
                        source={preset.image}
                        style={styles.presetThumb}
                        resizeMode="cover"
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>Project Title</Text>
              <TextInput
                value={newTitle}
                onChangeText={setNewTitle}
                placeholder="e.g., Asymmetric Silk Bias Study"
                placeholderTextColor={Colors.textSubtle}
                style={styles.input}
              />

              <Text style={styles.fieldLabel}>Category</Text>
              <View style={styles.categoryPickRow}>
                {(
                  [
                    'Finished Creative Work',
                    'Garment Construction',
                    'Textile Experiments',
                    'Fashion Sketches',
                  ] as PortfolioProject['category'][]
                ).map((cat) => {
                  const active = newCategory === cat;
                  return (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => setNewCategory(cat)}
                      style={[
                        styles.miniChip,
                        active && styles.miniChipActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.miniChipText,
                          active && styles.miniChipTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>Materials</Text>
              <TextInput
                value={newMaterials}
                onChangeText={setNewMaterials}
                placeholder="e.g., Double-faced ivory silk & linen"
                placeholderTextColor={Colors.textSubtle}
                style={styles.input}
              />

              <Text style={styles.fieldLabel}>Reflection Note</Text>
              <TextInput
                value={newSummary}
                onChangeText={setNewSummary}
                placeholder="Describe silhouette, drape, or textile craft..."
                placeholderTextColor={Colors.textSubtle}
                multiline
                style={[styles.input, { minHeight: 74, textAlignVertical: 'top' }]}
              />

              <PillButton
                label="Publish to Portfolio"
                fullWidth
                onPress={handleCreateProject}
                style={{ marginTop: 18 }}
              />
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
  addHeaderBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.burgundy,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  introBlock: {
    paddingHorizontal: Layout.screenMargin,
    marginTop: 6,
  },
  introOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.5,
    color: Colors.burgundy,
  },
  introTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 23,
    lineHeight: 29,
    color: Colors.charcoal,
    marginTop: 4,
  },
  introActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  countText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.textMuted,
  },
  chipsScroll: {
    paddingHorizontal: Layout.screenMargin,
    marginTop: 18,
    marginBottom: 16,
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: 15,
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
    fontFamily: Fonts.sansSemiBold,
    color: Colors.warmIvory,
  },
  galleryGrid: {
    paddingHorizontal: Layout.screenMargin,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  projectCard: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: 16,
  },
  portraitWrap: {
    width: '100%',
    aspectRatio: 3 / 4,
    backgroundColor: Colors.softBlush,
  },
  portraitImage: {
    width: '100%',
    height: '100%',
  },
  statusOverlay: {
    position: 'absolute',
    top: 10,
    left: 10,
  },
  projectBody: {
    padding: 12,
  },
  projectCategory: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: Colors.burgundy,
  },
  projectTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    color: Colors.charcoal,
    marginTop: 3,
  },
  projectDate: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlayDark,
    justifyContent: 'flex-end',
  },
  detailSheet: {
    maxHeight: '88%',
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 30,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  closeBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailPortrait: {
    width: '72%',
    aspectRatio: 3 / 4,
    alignSelf: 'center',
    borderRadius: 16,
    backgroundColor: Colors.softBlush,
    marginBottom: 16,
  },
  detailTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 24,
    color: Colors.charcoal,
  },
  detailMeta: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 4,
  },
  detailSectionLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.3,
    color: Colors.burgundy,
    marginTop: 16,
    marginBottom: 4,
  },
  detailBody: {
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.charcoal,
  },
  detailActions: {
    marginTop: 20,
  },
  addTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 22,
    color: Colors.charcoal,
  },
  fieldLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
    marginTop: 14,
    marginBottom: 6,
  },
  presetRow: {
    flexDirection: 'row',
    gap: 10,
  },
  presetThumbWrap: {
    width: 72,
    aspectRatio: 3 / 4,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  presetThumbSelected: {
    borderColor: Colors.burgundy,
  },
  presetThumb: {
    width: '100%',
    height: '100%',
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
  categoryPickRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  miniChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  miniChipActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  miniChipText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.textMuted,
  },
  miniChipTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.burgundy,
  },
});
