import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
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
import { DEMO_CREDENTIALS } from '../data/mockData';
import { Colors, Fonts, Layout, Shadows } from '../theme/tokens';
import { PillButton } from '../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignIn = () => {
    const cleanUser = username.trim().toLowerCase();
    const cleanPass = password.trim();

    if (
      (cleanUser === DEMO_CREDENTIALS.username.toLowerCase() ||
        cleanUser === 'nahom m.') &&
      cleanPass === DEMO_CREDENTIALS.password
    ) {
      setErrorMessage(null);
      navigation.replace('Welcome');
      return;
    }

    setErrorMessage(
      `Invalid student credentials. Use "${DEMO_CREDENTIALS.username}" and "${DEMO_CREDENTIALS.password}".`
    );
  };

  const handleAutofill = () => {
    setUsername(DEMO_CREDENTIALS.username);
    setPassword(DEMO_CREDENTIALS.password);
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
            <Text style={styles.portalSubtitle}>Student Learning Portal</Text>
          </View>

          {/* Login Form Card */}
          <View style={[styles.formCard, Shadows.card]}>
            <Text style={styles.formTitle}>Student Sign In</Text>
            <Text style={styles.formDesc}>
              Enter your assigned VOGUE School of Fashion credentials to access
              courses, assignments, and your student portfolio.
            </Text>

            <Text style={styles.fieldLabel}>Username</Text>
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
                placeholder="Enter assigned username"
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
                placeholder="Enter assigned password"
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

          {/* Assigned Credentials Box */}
          <View style={[styles.credentialsCard, Shadows.subtle]}>
            <View style={styles.credHeader}>
              <View style={styles.credBadge}>
                <Ionicons
                  name="key-outline"
                  size={14}
                  color={Colors.burgundy}
                />
                <Text style={styles.credOverline}>ASSIGNED STUDENT ACCESS</Text>
              </View>
            </View>

            <View style={styles.credRow}>
              <Text style={styles.credKey}>Username</Text>
              <Text style={styles.credValue}>{DEMO_CREDENTIALS.username}</Text>
            </View>
            <View style={styles.credRow}>
              <Text style={styles.credKey}>Password</Text>
              <Text style={styles.credValue}>{DEMO_CREDENTIALS.password}</Text>
            </View>

            <PillButton
              label="Fill Assigned Credentials"
              variant="secondary"
              compact
              fullWidth
              onPress={handleAutofill}
              style={{ marginTop: 12 }}
            />
          </View>

          <Text style={styles.footerNote}>
            VOGUE School of Fashion · Academic Prototype
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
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
  credentialsCard: {
    marginTop: 18,
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  credHeader: {
    marginBottom: 10,
  },
  credBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  credOverline: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 10.5,
    letterSpacing: 1.3,
    color: Colors.burgundy,
  },
  credRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  credKey: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    color: Colors.textMuted,
  },
  credValue: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
  footerNote: {
    fontFamily: Fonts.sansRegular,
    fontSize: 11.5,
    color: Colors.textSubtle,
    textAlign: 'center',
    marginTop: 20,
  },
});
