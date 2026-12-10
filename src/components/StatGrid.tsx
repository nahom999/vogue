import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';

export interface StatItem {
  id: string;
  label: string;
  value: string | number;
  hint?: string;
  accent?: 'burgundy' | 'gold' | 'success' | 'charcoal';
  onPress?: () => void;
}

interface StatGridProps {
  items: StatItem[];
}

export const StatGrid: React.FC<StatGridProps> = ({ items }) => {
  return (
    <View style={styles.grid}>
      {items.map((item) => {
        const valueColor =
          item.accent === 'burgundy'
            ? Colors.burgundy
            : item.accent === 'gold'
            ? '#8A6B2F'
            : item.accent === 'success'
            ? Colors.successGreen
            : Colors.charcoal;

        const CardWrapper = item.onPress ? TouchableOpacity : View;
        return (
          <CardWrapper
            key={item.id}
            onPress={item.onPress}
            activeOpacity={0.86}
            style={[styles.card, Shadows.subtle]}
          >
            <Text style={styles.label}>{item.label}</Text>
            <Text style={[styles.value, { color: valueColor }]}>
              {item.value}
            </Text>
            {item.hint ? (
              <Text style={styles.hint} numberOfLines={1}>
                {item.hint}
              </Text>
            ) : null}
          </CardWrapper>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 12,
  },
  label: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.0,
    textTransform: 'uppercase',
    color: Colors.textMuted,
  },
  value: {
    fontFamily: Fonts.serifBold,
    fontSize: 26,
    marginTop: 6,
  },
  hint: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
    marginTop: 3,
  },
});
