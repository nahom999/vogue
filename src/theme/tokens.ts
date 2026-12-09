export const Colors = {
  // Core PDF Palette
  warmIvory: '#F5F0E8',
  charcoal: '#29251F',
  burgundy: '#762F40',
  mutedGold: '#C6A66B',
  softBlush: '#EAD8DC',
  successGreen: '#3F7D5A',

  // Supporting Editorial Tones
  surface: '#FCF9F4',
  surfaceAlt: '#EFE8DC',
  border: '#E3DACB',
  borderStrong: '#D3C7B5',
  textMuted: '#6D655B',
  textSubtle: '#8F867A',
  white: '#FFFFFF',
  burgundyTint: 'rgba(118, 47, 64, 0.10)',
  goldTint: 'rgba(198, 166, 107, 0.16)',
  successTint: 'rgba(63, 125, 90, 0.12)',
  overlayDark: 'rgba(41, 37, 31, 0.58)',
} as const;

export const Fonts = {
  serifRegular: 'PlayfairDisplay_400Regular',
  serifMedium: 'PlayfairDisplay_500Medium',
  serifSemiBold: 'PlayfairDisplay_600SemiBold',
  serifBold: 'PlayfairDisplay_700Bold',
  serifItalic: 'PlayfairDisplay_400Regular_Italic',
  sansRegular: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemiBold: 'Inter_600SemiBold',
  sansBold: 'Inter_700Bold',
} as const;

export const Layout = {
  screenMargin: 20,
  minTouchHeight: 44,
  cardRadius: 18,
  cardRadiusSmall: 14,
  pillRadius: 999,
  sectionGap: 26,
  cardPadding: 16,
  maxPhoneWidth: 440,
} as const;

export const Shadows = {
  card: {
    shadowColor: '#29251F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  subtle: {
    shadowColor: '#29251F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
} as const;
