import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Layout } from '../theme/tokens';

interface EditorialHeaderProps {
  title?: string;
  subtitle?: string;
  showBrand?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  style?: ViewStyle;
}

export const EditorialHeader: React.FC<EditorialHeaderProps> = ({
  title,
  subtitle,
  showBrand = false,
  onBack,
  rightAction,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.leftSlot}>
        {onBack ? (
          <TouchableOpacity
            onPress={onBack}
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Ionicons name="arrow-back" size={22} color={Colors.charcoal} />
          </TouchableOpacity>
        ) : showBrand ? (
          <View>
            <Text style={styles.brandWordmark}>VOGUE</Text>
            <Text style={styles.brandTag}>SCHOOL OF FASHION</Text>
          </View>
        ) : null}
      </View>

      {title ? (
        <View style={styles.centerSlot}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      ) : (
        <View style={styles.centerSlot} />
      )}

      <View style={styles.rightSlot}>{rightAction}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenMargin,
    paddingTop: 10,
    paddingBottom: 12,
    minHeight: 56,
  },
  leftSlot: {
    minWidth: 44,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  centerSlot: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  rightSlot: {
    minWidth: 44,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandWordmark: {
    fontFamily: Fonts.serifBold,
    fontSize: 22,
    letterSpacing: 3.5,
    color: Colors.charcoal,
  },
  brandTag: {
    fontFamily: Fonts.sansMedium,
    fontSize: 9,
    letterSpacing: 2.2,
    color: Colors.textMuted,
    marginTop: -2,
  },
  title: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
  },
  subtitle: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 1,
  },
});
