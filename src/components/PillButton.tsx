import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Colors, Fonts, Layout } from '../theme/tokens';

interface PillButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'success' | 'ghost';
  icon?: React.ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  compact?: boolean;
  style?: ViewStyle;
}

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled = false,
  fullWidth = false,
  compact = false,
  style,
}) => {
  const containerStyles = [
    styles.base,
    compact && styles.compact,
    fullWidth && styles.fullWidth,
    variant === 'primary' && styles.primary,
    variant === 'secondary' && styles.secondary,
    variant === 'outline' && styles.outline,
    variant === 'success' && styles.success,
    variant === 'ghost' && styles.ghost,
    disabled && styles.disabled,
    style,
  ];

  const textColor =
    variant === 'primary' || variant === 'success'
      ? Colors.warmIvory
      : variant === 'secondary'
      ? Colors.burgundy
      : Colors.charcoal;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.84}
      style={containerStyles}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: Layout.minTouchHeight,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: Layout.pillRadius,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  compact: {
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  fullWidth: {
    width: '100%',
  },
  primary: {
    backgroundColor: Colors.burgundy,
  },
  secondary: {
    backgroundColor: Colors.softBlush,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.borderStrong,
  },
  success: {
    backgroundColor: Colors.successGreen,
  },
  ghost: {
    backgroundColor: 'transparent',
    paddingHorizontal: 12,
  },
  disabled: {
    opacity: 0.45,
  },
  iconWrap: {
    marginRight: 8,
  },
  label: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 14,
    letterSpacing: 0.4,
  },
});
