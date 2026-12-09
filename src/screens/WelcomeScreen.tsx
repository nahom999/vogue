import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/types';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { IMAGES } from '../data/mockData';
import { PillButton } from '../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation.replace('MainTabs');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandBlock}>
          <Text style={styles.brandOverline}>VOGUE SCHOOL OF FASHION</Text>
          <Text style={styles.brandWordmark}>VOGUE</Text>
          <View style={styles.hairline} />
        </View>

        <View style={[styles.heroCard, Shadows.card]}>
          <Image
            source={IMAGES.welcomeHero}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroCaptionBar}>
            <Text style={styles.heroCaptionLabel}>AUTUMN CURRICULUM</Text>
            <Text style={styles.heroCaptionSub}>
              Couture Draping & Pattern Architecture
            </Text>
          </View>
        </View>

        <View style={styles.copyBlock}>
          <Text style={styles.headline}>
            Where fashion craft meets structured mastery.
          </Text>
          <Text style={styles.bodyCopy}>
            Study practical atelier courses, submit muslin fittings for instructor
            critique, and curate a living design portfolio.
          </Text>
        </View>

        <View style={styles.pillarsRow}>
          <View style={styles.pillar}>
            <Text style={styles.pillarTitle}>Structured</Text>
            <Text style={styles.pillarSub}>Guided lessons</Text>
          </View>
          <View style={styles.pillarDivider} />
          <View style={styles.pillar}>
            <Text style={styles.pillarTitle}>Critiqued</Text>
            <Text style={styles.pillarSub}>Atelier feedback</Text>
          </View>
          <View style={styles.pillarDivider} />
          <View style={styles.pillar}>
            <Text style={styles.pillarTitle}>Curated</Text>
            <Text style={styles.pillarSub}>Student portfolio</Text>
          </View>
        </View>

        <View style={styles.ctaWrap}>
          <PillButton
            label="Get Started"
            onPress={handleGetStarted}
            fullWidth
            icon={<Ionicons name="arrow-forward" size={18} color={Colors.warmIvory} />}
          />
          <Text style={styles.editionNote}>
            VOGUE School of Fashion · Student Preview
          </Text>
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
    flexGrow: 1,
    paddingHorizontal: Layout.screenMargin,
    paddingTop: 14,
    paddingBottom: 28,
    justifyContent: 'space-between',
  },
  brandBlock: {
    alignItems: 'center',
    marginBottom: 16,
  },
  brandOverline: {
    fontFamily: Fonts.sansMedium,
    fontSize: 10,
    letterSpacing: 2.4,
    color: Colors.textMuted,
    marginBottom: 4,
  },
  brandWordmark: {
    fontFamily: Fonts.serifBold,
    fontSize: 36,
    letterSpacing: 6,
    color: Colors.charcoal,
  },
  hairline: {
    width: 42,
    height: 1.5,
    backgroundColor: Colors.mutedGold,
    marginTop: 8,
  },
  heroCard: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heroImage: {
    width: '100%',
    height: 330,
    backgroundColor: Colors.softBlush,
  },
  heroCaptionBar: {
    paddingHorizontal: 18,
    paddingVertical: 13,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroCaptionLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.4,
    color: Colors.burgundy,
  },
  heroCaptionSub: {
    fontFamily: Fonts.serifItalic,
    fontSize: 13,
    color: Colors.textMuted,
  },
  copyBlock: {
    marginTop: 22,
  },
  headline: {
    fontFamily: Fonts.serifBold,
    fontSize: 27,
    lineHeight: 34,
    color: Colors.charcoal,
    textAlign: 'center',
  },
  bodyCopy: {
    fontFamily: Fonts.sansRegular,
    fontSize: 14.5,
    lineHeight: 22,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 6,
  },
  pillarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: Layout.cardRadiusSmall,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pillar: {
    flex: 1,
    alignItems: 'center',
  },
  pillarTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 14.5,
    color: Colors.charcoal,
  },
  pillarSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  pillarDivider: {
    width: 1,
    height: 26,
    backgroundColor: Colors.border,
  },
  ctaWrap: {
    marginTop: 22,
  },
  editionNote: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
    textAlign: 'center',
    marginTop: 12,
    letterSpacing: 0.4,
  },
});
