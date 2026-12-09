import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/types';
import { useAppState } from '../context/AppContext';
import { AppNotification } from '../types';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { EditorialHeader } from '../components/EditorialHeader';

type Props = NativeStackScreenProps<RootStackParamList, 'Notifications'>;

export const NotificationsScreen: React.FC<Props> = ({ navigation }) => {
  const {
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAppState();

  const [filter, setFilter] = useState<'All' | 'Unread'>('All');

  const visibleNotifications = useMemo(() => {
    if (filter === 'Unread') {
      return notifications.filter((n) => !n.read);
    }
    return notifications;
  }, [filter, notifications]);

  const handlePressNotification = (item: AppNotification) => {
    markNotificationRead(item.id);
    if (item.targetScreen === 'Assignment') {
      navigation.navigate('Assignment', { assignmentId: item.targetId });
    } else if (item.targetScreen === 'CourseDetails' && item.targetId) {
      navigation.navigate('CourseDetails', { courseId: item.targetId });
    } else if (item.targetScreen === 'Achievements') {
      navigation.navigate('Achievements');
    }
  };

  const iconForType = (type: AppNotification['type']) => {
    switch (type) {
      case 'assignment':
        return { name: 'calendar-outline' as const, bg: Colors.softBlush, color: Colors.burgundy };
      case 'feedback':
        return { name: 'chatbubble-ellipses-outline' as const, bg: Colors.goldTint, color: '#8A6B2F' };
      case 'course':
        return { name: 'sparkles-outline' as const, bg: Colors.surfaceAlt, color: Colors.charcoal };
      case 'completion':
        return { name: 'ribbon-outline' as const, bg: Colors.successTint, color: Colors.successGreen };
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Notifications"
        subtitle={
          unreadNotificationCount > 0
            ? `${unreadNotificationCount} unread alerts`
            : 'All caught up'
        }
        onBack={() => navigation.goBack()}
        rightAction={
          unreadNotificationCount > 0 ? (
            <TouchableOpacity
              onPress={markAllNotificationsRead}
              style={styles.markAllBtn}
            >
              <Text style={styles.markAllText}>Mark all</Text>
            </TouchableOpacity>
          ) : null
        }
      />

      <View style={styles.filterBar}>
        {(['All', 'Unread'] as const).map((tab) => {
          const active = filter === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setFilter(tab)}
              style={[styles.filterChip, active && styles.filterChipActive]}
            >
              <Text
                style={[
                  styles.filterText,
                  active && styles.filterTextActive,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {visibleNotifications.length === 0 ? (
          <View style={[styles.emptyCard, Shadows.subtle]}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="checkmark-done-outline"
                size={26}
                color={Colors.successGreen}
              />
            </View>
            <Text style={styles.emptyTitle}>No unread notifications</Text>
            <Text style={styles.emptyBody}>
              You have reviewed all studio critiques, assignment deadlines, and
              course announcements.
            </Text>
          </View>
        ) : (
          visibleNotifications.map((item) => {
            const iconMeta = iconForType(item.type);
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.86}
                onPress={() => handlePressNotification(item)}
                style={[
                  styles.notifCard,
                  Shadows.subtle,
                  !item.read && styles.notifCardUnread,
                ]}
              >
                <View
                  style={[
                    styles.iconCircle,
                    { backgroundColor: iconMeta.bg },
                  ]}
                >
                  <Ionicons
                    name={iconMeta.name}
                    size={20}
                    color={iconMeta.color}
                  />
                </View>

                <View style={styles.notifBody}>
                  <View style={styles.notifTop}>
                    <Text style={styles.notifTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    {!item.read ? <View style={styles.unreadDot} /> : null}
                  </View>
                  <Text style={styles.notifMessage}>{item.body}</Text>
                  <View style={styles.notifFooter}>
                    <Text style={styles.notifTime}>{item.timestamp}</Text>
                    <Text style={styles.notifLink}>Open →</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.warmIvory,
  },
  markAllBtn: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  markAllText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.burgundy,
  },
  filterBar: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: Layout.screenMargin,
    marginTop: 4,
    marginBottom: 14,
  },
  filterChip: {
    minHeight: 40,
    paddingHorizontal: 18,
    borderRadius: Layout.pillRadius,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
  },
  filterChipActive: {
    backgroundColor: Colors.burgundy,
    borderColor: Colors.burgundy,
  },
  filterText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13,
    color: Colors.charcoal,
  },
  filterTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.warmIvory,
  },
  scrollContent: {
    paddingHorizontal: Layout.screenMargin,
    paddingBottom: 32,
  },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 15,
    marginBottom: 12,
  },
  notifCardUnread: {
    borderColor: Colors.burgundy,
    backgroundColor: '#FFFDF9',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBody: {
    flex: 1,
    marginLeft: 12,
  },
  notifTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  notifTitle: {
    flex: 1,
    fontFamily: Fonts.serifSemiBold,
    fontSize: 16,
    color: Colors.charcoal,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.burgundy,
  },
  notifMessage: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textMuted,
    marginTop: 5,
  },
  notifFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  notifTime: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
  },
  notifLink: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.burgundy,
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 28,
    alignItems: 'center',
    marginTop: 12,
  },
  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.successTint,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
  },
  emptyBody: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 6,
  },
});
