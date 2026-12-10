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
import { StatGrid } from '../../components/StatGrid';
import { ProgressBar } from '../../components/ProgressBar';
import { StatusBadge } from '../../components/StatusBadge';
import { PillButton } from '../../components/PillButton';

type Props = NativeStackScreenProps<RootStackParamList, 'AcademicReports'>;

type ReportsTab = 'academic' | 'certificates' | 'reports';

export const AcademicReportsScreen: React.FC<Props> = ({
  route,
  navigation,
}) => {
  const {
    submissions,
    quizAttempts,
    students,
    instructors,
    courses,
    certificateRecords,
    updateCertificateStatus,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<ReportsTab>(
    route.params?.initialTab ?? 'academic'
  );
  const [verifyCode, setVerifyCode] = useState('VOGUE-AT-2026-8419');
  const [verifyResult, setVerifyResult] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const gradedCount = submissions.filter(
    (s) => s.status !== 'Needs Grading'
  ).length;
  const gradingRate = submissions.length
    ? Math.round((gradedCount / submissions.length) * 100)
    : 100;

  const handleVerifyCert = () => {
    const clean = verifyCode.trim().toUpperCase();
    const match = certificateRecords.find(
      (c) => c.certificateCode.toUpperCase() === clean
    );
    if (match) {
      setVerifyResult(
        `${match.status}: ${match.studentName} · ${match.courseTitle} (${match.completedDate})`
      );
    } else {
      setVerifyResult('No certificate matches that verification code.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <EditorialHeader
        title="Academic & Reports"
        subtitle="Monitoring, Certificates & Analytics"
        onBack={() => navigation.goBack()}
      />

      <View style={styles.tabsRow}>
        {(
          [
            { id: 'academic', label: 'Academic' },
            { id: 'certificates', label: 'Certificates' },
            { id: 'reports', label: 'Analytics' },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={[styles.tabItem, active && styles.tabItemActive]}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {notice ? (
          <View style={styles.noticeBanner}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color={Colors.successGreen}
            />
            <Text style={styles.noticeText}>{notice}</Text>
          </View>
        ) : null}

        {activeTab === 'academic' ? (
          <View>
            <StatGrid
              items={[
                {
                  id: 'grading',
                  label: 'Grading Progress',
                  value: `${gradingRate}%`,
                  hint: `${gradedCount}/${submissions.length} reviewed`,
                  accent: 'burgundy',
                },
                {
                  id: 'attempts',
                  label: 'Quiz Attempts',
                  value: quizAttempts.length,
                  hint: '89% pass rate',
                  accent: 'success',
                },
              ]}
            />

            <View style={[styles.card, Shadows.subtle]}>
              <Text style={styles.cardTitle}>
                Assignment & Instructor Feedback Activity
              </Text>
              {submissions.map((s) => (
                <View key={s.id} style={styles.listRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowTitle}>
                      {s.studentName} · {s.assignmentTitle}
                    </Text>
                    <Text style={styles.rowMeta}>
                      {s.courseTitle} · {s.submittedAt}
                    </Text>
                  </View>
                  <StatusBadge
                    label={s.status}
                    tone={
                      s.status === 'Approved'
                        ? 'success'
                        : s.status === 'Needs Grading'
                        ? 'burgundy'
                        : 'gold'
                    }
                  />
                </View>
              ))}
            </View>

            <View style={[styles.card, Shadows.subtle, { marginTop: 14 }]}>
              <Text style={styles.cardTitle}>
                Attendance & Completion Overview
              </Text>
              {students.map((stu) => (
                <View key={stu.id} style={styles.progRow}>
                  <View style={styles.progTop}>
                    <Text style={styles.rowTitle}>{stu.name}</Text>
                    <Text style={styles.progPct}>
                      {stu.averageProgress}% · {stu.attendanceRate}% attend
                    </Text>
                  </View>
                  <ProgressBar
                    progress={stu.averageProgress}
                    style={{ marginTop: 6 }}
                  />
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {activeTab === 'certificates' ? (
          <View>
            <View style={[styles.card, Shadows.subtle]}>
              <Text style={styles.cardTitle}>Certificate Verification</Text>
              <Text style={styles.cardSub}>
                Verify authenticity by entering a VOGUE diploma code.
              </Text>
              <View style={styles.verifyRow}>
                <TextInput
                  value={verifyCode}
                  onChangeText={setVerifyCode}
                  autoCapitalize="characters"
                  style={[styles.input, { flex: 1, marginRight: 8 }]}
                />
                <PillButton label="Verify" compact onPress={handleVerifyCert} />
              </View>
              {verifyResult ? (
                <Text style={styles.verifyResult}>{verifyResult}</Text>
              ) : null}
            </View>

            <Text style={styles.sectionHeading}>
              Issued & Pending Certificates
            </Text>
            {certificateRecords.map((cert) => (
              <View key={cert.id} style={[styles.card, Shadows.subtle]}>
                <View style={styles.certTop}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowTitle}>{cert.studentName}</Text>
                    <Text style={styles.certCourse}>{cert.courseTitle}</Text>
                    <Text style={styles.rowMeta}>
                      {cert.certificateCode} · {cert.hours}
                    </Text>
                  </View>
                  <StatusBadge
                    label={cert.status}
                    tone={
                      cert.status === 'Issued'
                        ? 'success'
                        : cert.status === 'Pending Approval'
                        ? 'gold'
                        : 'burgundy'
                    }
                  />
                </View>

                <View style={styles.certActions}>
                  {cert.status !== 'Issued' ? (
                    <PillButton
                      label="Approve & Issue (Demo)"
                      variant="success"
                      compact
                      onPress={() => {
                        updateCertificateStatus(cert.id, 'Issued');
                        setNotice(
                          `Demo issued: Certificate ${cert.certificateCode} approved.`
                        );
                      }}
                    />
                  ) : (
                    <PillButton
                      label="Revoke Certificate (Demo)"
                      variant="outline"
                      compact
                      onPress={() => {
                        updateCertificateStatus(cert.id, 'Revoked');
                        setNotice(
                          `Demo revoked: Certificate ${cert.certificateCode} revoked.`
                        );
                      }}
                    />
                  )}
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {activeTab === 'reports' ? (
          <View>
            <StatGrid
              items={[
                {
                  id: 'reg',
                  label: 'Active Students',
                  value: students.filter((s) => s.status === 'Active').length,
                  hint: `${students.length} total accounts`,
                  accent: 'burgundy',
                },
                {
                  id: 'fac',
                  label: 'Faculty Delivery',
                  value: `${instructors.length} Active`,
                  hint: `${courses.length} catalog courses`,
                  accent: 'charcoal',
                },
                {
                  id: 'comp',
                  label: 'Avg Completion',
                  value: '68%',
                  hint: '4% dropout risk flagged',
                  accent: 'success',
                },
                {
                  id: 'certs',
                  label: 'Issued Diplomas',
                  value: certificateRecords.filter(
                    (c) => c.status === 'Issued'
                  ).length,
                  hint: 'VOGUE School Seal',
                  accent: 'gold',
                },
              ]}
            />

            <View style={[styles.card, Shadows.subtle]}>
              <Text style={styles.cardTitle}>Exportable School Reports</Text>
              <Text style={styles.cardSub}>
                Full PDF/Excel export pipelines will connect in the backend
                phase. Preview simulated report generation below:
              </Text>
              <View style={{ gap: 10, marginTop: 14 }}>
                <PillButton
                  label="Generate Enrollment & Completion Report (Demo)"
                  variant="primary"
                  fullWidth
                  onPress={() =>
                    setNotice(
                      'Demo report generated: Enrollment & Completion summary prepared.'
                    )
                  }
                />
                <PillButton
                  label="Generate Instructor Delivery Report (Demo)"
                  variant="secondary"
                  fullWidth
                  onPress={() =>
                    setNotice(
                      'Demo report generated: Faculty grading & attendance summary prepared.'
                    )
                  }
                />
              </View>
            </View>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.warmIvory,
  },
  tabsRow: {
    flexDirection: 'row',
    marginHorizontal: Layout.screenMargin,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tabItem: {
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: Colors.burgundy,
  },
  tabText: {
    fontFamily: Fonts.sansMedium,
    fontSize: 13.5,
    color: Colors.textMuted,
  },
  tabTextActive: {
    fontFamily: Fonts.sansSemiBold,
    color: Colors.burgundy,
  },
  scrollContent: {
    paddingHorizontal: Layout.screenMargin,
    paddingTop: 16,
    paddingBottom: 32,
  },
  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successTint,
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
    gap: 8,
  },
  noticeText: {
    flex: 1,
    fontFamily: Fonts.sansMedium,
    fontSize: 12.5,
    color: Colors.successGreen,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Layout.cardRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 18,
    color: Colors.charcoal,
  },
  cardSub: {
    fontFamily: Fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textMuted,
    marginTop: 4,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 8,
    gap: 8,
  },
  rowTitle: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 15,
    color: Colors.charcoal,
  },
  rowMeta: {
    fontFamily: Fonts.sansRegular,
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  progRow: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 8,
  },
  progTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progPct: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12,
    color: Colors.burgundy,
  },
  verifyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  input: {
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: Colors.warmIvory,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    fontFamily: Fonts.sansRegular,
    fontSize: 13.5,
    color: Colors.charcoal,
  },
  verifyResult: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 12.5,
    color: Colors.burgundy,
    marginTop: 10,
  },
  sectionHeading: {
    fontFamily: Fonts.serifSemiBold,
    fontSize: 19,
    color: Colors.charcoal,
    marginTop: 10,
    marginBottom: 10,
  },
  certTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  certCourse: {
    fontFamily: Fonts.sansSemiBold,
    fontSize: 13,
    color: Colors.burgundy,
    marginTop: 2,
  },
  certActions: {
    marginTop: 12,
    alignItems: 'flex-start',
  },
});
