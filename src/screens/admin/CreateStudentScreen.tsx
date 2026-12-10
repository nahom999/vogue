import React, { useState } from 'react';
import {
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
import { RootStackParamList } from '../../navigation/types';
import { useAppState } from '../../context/AppContext';
import { Colors, Fonts, Layout, Shadows } from '../../theme/tokens';
import { EditorialHeader } from '../../components/EditorialHeader';
import { PillButton } from '../../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateStudent'>;

export const CreateStudentScreen: React.FC<Props> = ({ navigation }) => {
  const { courses, createStudentAccount } = useAppState();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState('B.A. Womenswear & Couture');
  const [cohort, setCohort] = useState('Year 1 · Autumn Atelier');
  const [selectedCourses, setSelectedCourses] = useState<string[]>([
    'course-pattern-101',
  ]);
  const [issuedCreds, setIssuedCreds] = useState<{
    username: string;
    tempPassword: string;
  } | null>(null);

  const toggleCourse = (courseId: string) => {
    setSelectedCourses((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleCreate = () => {
    const res = createStudentAccount({
      name: name.trim() || 'Abebe',
      email: email.trim(),
      program,
      cohort,
      courseIds: selectedCourses,
    });
    setIssuedCreds(res);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Create Student"
        subtitle="Generate Account & Enrollments"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {issuedCreds ? (
          <View style={[styles.successCard, Shadows.card]}>
            <View style={styles.successHeader}>
              <Ionicons
                name="checkmark-circle"
                size={24}
                color={Colors.successGreen}
              />
              <Text style={styles.successTitle}>
                Demo Student Account Created
              </Text>
            </View>
            <Text style={styles.successSub}>
              Temporary login credentials generated for shared portal testing:
            </Text>
            <View style={styles.credBox}>
              <Text style={styles.credLine}>
                Username: {issuedCreds.username}
              </Text>
              <Text style={styles.credLine}>
                Temp Password: {issuedCreds.tempPassword}
              </Text>
            </View>
            <PillButton
              label="Done · Back to Students"
              fullWidth
              onPress={() => navigation.goBack()}
              style={{ marginTop: 14 }}
            />
          </View>
        ) : null}

        <View style={[styles.formCard, Shadows.card]}>
          <Text style={styles.fieldLabel}>Full Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g., Abebe"
            placeholderTextColor={Colors.textSubtle}
            style={styles.input}
          />

          <Text style={styles.fieldLabel}>Student Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="abebe@vogue.edu"
            placeholderTextColor={Colors.textSubtle}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          <Text style={styles.fieldLabel}>Academic Program</Text>
          <TextInput
            value={program}
            onChangeText={setProgram}
            style={styles.input}
          />

          <Text style={styles.fieldLabel}>Cohort / Year</Text>
          <TextInput
            value={cohort}
            onChangeText={setCohort}
            style={styles.input}
          />

          <Text style={styles.fieldLabel}>Initial Course Enrollments</Text>
          <View style={styles.courseList}>
            {courses.slice(0, 6).map((c) => {
              const selected = selectedCourses.includes(c.id);
              return (
                <TouchableOpacity
                  key={c.id}
                  onPress={() => toggleCourse(c.id)}
                  style={[
                    styles.courseToggle,
                    selected && styles.courseToggleActive,
                  ]}
                >
                  <Ionicons
                    name={selected ? 'checkbox' : 'square-outline'}
                    size={18}
                    color={selected ? Colors.burgundy : Colors.textMuted}
                  />
                  <Text style={styles.courseName}>{c.title}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <PillButton
            label="Generate Account & Credentials (Demo)"
            fullWidth
            onPress={handleCreate}
            style={{ marginTop: 20 }}
          />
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
    paddingHorizontal: Layout.screenMargin,
    paddingBottom: 32,
  },
  successCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.successGreen,
    padding: 16,
    marginBottom: 16,
  },
  successHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  successTitle: {
    fontFamily: Fonts.serifBold,
    fontSize: 18,
    color: Colors.successGreen,
  },
  successSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 6,
  },
  credBox: {
    backgroundColor: Colors.warmIvory,
    borderRadius: 12,
    padding: 12,
    marginTop: 10,
  },
  credLine: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13.5,
    color: Colors.charcoal,
    marginBottom: 4,
  },
  formCard: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },
  fieldLabel: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.charcoal,
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: Fonts.sansRegular,
    fontSize: 14,
    color: Colors.charcoal,
  },
  courseList: {
    gap: 8,
  },
  courseToggle: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  courseToggleActive: {
    backgroundColor: Colors.softBlush,
    borderColor: Colors.burgundy,
  },
  courseName: {
    flex: 1,
    fontFamily: Fonts.sansMedium,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
});
