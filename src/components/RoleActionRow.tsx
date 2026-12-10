import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';

interface RoleActionRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  onPress: () => void;
  badgeText?: string;
  tone?: 'burgundy' | 'gold' | 'success' | 'neutral';
}

export const RoleActionRow: React.FC<RoleActionRowProps> = ({
  icon,
  title,
  subtitle,
  onPress,
  badgeText,
  tone = 'burgundy',
}) => {
  const iconBg =
    tone === 'gold'
      ? Colors.goldTint
      : tone === 'success'
      ? Colors.successTint
      : tone === 'neutral'
      ? Colors.surfaceAlt
      : Colors.softBlush;

  const iconColor =
    tone === 'gold'
      ? '#8A6B2F'
      : tone === 'success'
      ? Colors.successGreen
      : tone === 'neutral'
      ? Colors.charcoal
      : Colors.burgundy;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.row, Shadows.subtle]}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <View style={[styles.iconWrap, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle} numberOfLines={2}>
          {subtitle}
        </Text>
      </View>
      {badgeText ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badgeText}</Text>
        </View>
      ) : null}
      <Ionicons name="chevron-forward" size={19} color={Colors.textMuted} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 68,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textWrap: {
    flex: 1,
    marginHorizontal: 12,
  },
  title: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    color: Colors.charcoal,
  },
  subtitle: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: Colors.burgundyTint,
    marginRight: 8,
  },
  badgeText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 11,
    color: Colors.burgundy,
  },
});
