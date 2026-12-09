import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Colors, Fonts } from '../theme/tokens';

type BadgeTone = 'neutral' | 'burgundy' | 'gold' | 'success' | 'blush';

interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  style?: ViewStyle;
}

const toneMap: Record<BadgeTone, { bg: string; text: string; border?: string }> = {
  neutral: {
    bg: Colors.surfaceAlt,
    text: Colors.textMuted,
    border: Colors.border,
  },
  burgundy: {
    bg: Colors.burgundyTint,
    text: Colors.burgundy,
  },
  gold: {
    bg: Colors.goldTint,
    text: '#8A6B2F',
  },
  success: {
    bg: Colors.successTint,
    text: Colors.successGreen,
  },
  blush: {
    bg: Colors.softBlush,
    text: Colors.burgundy,
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  tone = 'neutral',
  style,
}) => {
  const palette = toneMap[tone];
  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border ?? 'transparent',
          borderWidth: palette.border ? 1 : 0,
        },
        style,
      ]}
    >
      <Text style={[styles.text, { color: palette.text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.3,
  },
});
