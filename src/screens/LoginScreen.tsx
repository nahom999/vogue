import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ROLE_DEMO_ACCOUNTS } from '../data/roleMockData';
import { useAppState } from '../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { PillButton } from '../components/PillButton';
import { StatusBadge } from '../components/StatusBadge';

export const LoginScreen: React.FC = () => {
  const { loginWithCredentials } = useAppState();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleSignIn = () => {
    const result = loginWithCredentials(username, password);
    if (!result.ok) {
      setErrorMessage(
        result.error ??
          'Invalid username or password. Please check your credentials and try again.'
      );
      return;
    }
    setErrorMessage(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Brand Header */}
          <View style={styles.brandBlock}>
            <Text style={styles.schoolOverline}>VOGUE SCHOOL OF FASHION</Text>
            <Text style={styles.brandWordmark}>VOGUE</Text>
            <View style={styles.hairline} />
            <Text style={styles.portalSubtitle}>
              Academic & Atelier Learning Portal
            </Text>
          </View>

          {/* Shared Role-Aware Login Form Card */}
          <View style={[styles.formCard, Shadows.card]}>
            <Text style={styles.formTitle}>Sign In</Text>
            <Text style={styles.formDesc}>
              Enter your VOGUE username or email and password. Your account role
              automatically opens your Student, Instructor, or Administrator
              workspace.
            </Text>

            <Text style={styles.fieldLabel}>Username or Email</Text>
            <View style={styles.inputRow}>
              <Ionicons
                name="person-outline"
                size={18}
                color={Colors.textMuted}
              />
              <TextInput
                value={username}
                onChangeText={(text) => {
                  setUsername(text);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Enter username or email"
                placeholderTextColor={Colors.textSubtle}
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
              />
            </View>

            <Text style={styles.fieldLabel}>Password</Text>
            <View style={styles.inputRow}>
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={Colors.textMuted}
              />
              <TextInput
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Enter your password"
                placeholderTextColor={Colors.textSubtle}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                onSubmitEditing={handleSignIn}
                style={styles.input}
              />
              <TouchableOpacity
                onPress={() => setShowPassword((prev) => !prev)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                accessibilityRole="button"
                accessibilityLabel={
                  showPassword ? 'Hide password' : 'Show password'
                }
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={19}
                  color={Colors.textMuted}
                />
              </TouchableOpacity>
            </View>

            {errorMessage ? (
              <View style={styles.errorBanner}>
                <Ionicons
                  name="alert-circle-outline"
                  size={17}
                  color={Colors.burgundy}
                />
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            <View style={styles.submitWrap}>
              <PillButton
                label="Sign In"
                fullWidth
                onPress={handleSignIn}
                icon={
                  <Ionicons
                    name="arrow-forward"
                    size={17}
                    color={Colors.warmIvory}
                  />
                }
              />
            </View>
          </View>

          {/* Subtle Prototype Role Switcher Link */}
          <TouchableOpacity
            onPress={() => setDemoModalOpen(true)}
            style={styles.demoTrigger}
            accessibilityRole="button"
            accessibilityLabel="Preview prototype role accounts"
          >
            <Ionicons
              name="sparkles-outline"
              size={15}
              color={Colors.burgundy}
            />
            <Text style={styles.demoTriggerText}>
              Prototype Demo Accounts (Student · Instructor · Admin)
            </Text>
          </TouchableOpacity>

          <Text style={styles.footerNote}>
            VOGUE School of Fashion · Single-App Role Portal
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Demo Accounts Modal */}
      <Modal
        visible={demoModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setDemoModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Prototype Demo Roles</Text>
              <TouchableOpacity
                onPress={() => setDemoModalOpen(false)}
                style={styles.closeBtn}
              >
                <Ionicons name="close" size={22} color={Colors.charcoal} />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalSub}>
              Select a role below to fill its demo credentials into the shared
              login screen.
            </Text>

            {ROLE_DEMO_ACCOUNTS.map((acc) => {
              const badgeTone =
                acc.role === 'ADMIN'
                  ? 'gold'
                  : acc.role === 'INSTRUCTOR'
                  ? 'burgundy'
                  : 'blush';
              return (
                <TouchableOpacity
                  key={acc.id}
                  activeOpacity={0.86}
                  onPress={() => {
                    setUsername(acc.username);
                    setPassword(acc.password);
                    setErrorMessage(null);
                    setDemoModalOpen(false);
                  }}
                  style={styles.roleOptionCard}
                >
                  <View style={styles.roleOptionTop}>
                    <StatusBadge label={acc.role} tone={badgeTone} />
                    <Text style={styles.roleFillHint}>Tap to fill →</Text>
                  </View>
                  <Text style={styles.roleName}>{acc.displayName}</Text>
                  <Text style={styles.roleMeta}>{acc.title}</Text>
                  <Text style={styles.roleCreds}>
                    Username: {acc.username} · Password: {acc.password}
                  </Text>
                </TouchableOpacity>
              );
            })}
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
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Layout.screenMargin,
    paddingTop: 22,
    paddingBottom: 28,
    justifyContent: 'center',
  },
  brandBlock: {
    alignItems: 'center',
    marginBottom: 24,
  },
  schoolOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 2.2,
    color: Colors.burgundy,
    marginBottom: 4,
  },
  brandWordmark: {
    fontFamily: Fonts.serifBold,
    fontSize: 40,
    letterSpacing: 7,
    color: Colors.charcoal,
  },
  hairline: {
    width: 44,
    height: 1.5,
    backgroundColor: Colors.mutedGold,
    marginTop: 8,
  },
  portalSubtitle: {
    fontFamily: Fonts.serifItalic,
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 8,
  },
  formCard: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
  },
  formTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 22,
    color: Colors.charcoal,
  },
  formDesc: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.textMuted,
    marginTop: 6,
    marginBottom: 8,
  },
  fieldLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
    marginTop: 14,
    marginBottom: 6,
  },
  inputRow: {
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    fontFamily: Fonts.sansRegular,
    fontSize: 14.5,
    color: Colors.charcoal,
    paddingVertical: 10,
  },
  errorBanner: {
    marginTop: 14,
    padding: 12,
    borderRadius: 12,
    backgroundColor: Colors.softBlush,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  errorText: {
    flex: 1,
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.burgundy,
  },
  submitWrap: {
    marginTop: 20,
  },
  demoTrigger: {
    minHeight: 44,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  demoTriggerText: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.burgundy,
  },
  footerNote: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
    textAlign: 'center',
    marginTop: 8,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: Colors.overlayDark,
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 32,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 21,
    color: Colors.charcoal,
  },
  closeBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textMuted,
    marginTop: 4,
    marginBottom: 14,
  },
  roleOptionCard: {
    backgroundColor: Colors.warmIvory,
    borderRadius: Layout.cardRadiusSmall,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    marginBottom: 10,
  },
  roleOptionTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  roleFillHint: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.burgundy,
  },
  roleName: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 17,
    color: Colors.charcoal,
    marginTop: 8,
  },
  roleMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12.5,
    color: Colors.textMuted,
    marginTop: 2,
  },
  roleCreds: {
    fontFamily: Fonts.sansMedium,
    fontSize: 12,
    color: Colors.charcoal,
    marginTop: 6,
  },
});
