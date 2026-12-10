import React, { createContext, useContext, useMemo, useState } from 'react';
import { ImageSourcePropType } from 'react-native';
import {
  COURSES,
  INITIAL_ASSIGNMENTS,
  INITIAL_COMPLETED_LESSONS,
  INITIAL_ENROLLED_IDS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PORTFOLIO,
  IMAGES,
  INSTRUCTORS,
  QUIZZES,
} from '../data/mockData';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CERTIFICATE_RECORDS,
  INITIAL_CLASS_SESSIONS,
  INITIAL_ENROLLMENTS,
  INITIAL_INSTRUCTOR_RECORDS,
  INITIAL_QUIZ_ATTEMPTS,
  INITIAL_STUDENTS,
  INITIAL_SUBMISSIONS,
  ROLE_DEMO_ACCOUNTS,
} from '../data/roleMockData';
import {
  AppNotification,
  Assignment,
  AssignmentStatus,
  AttendanceMark,
  AuditLogEntry,
  AuthAccount,
  CertificateIssuanceRecord,
  ClassSession,
  Course,
  CourseStatus,
  EnrollmentRecord,
  InstructorAccountRecord,
  Lesson,
  PlatformAnnouncement,
  PortfolioProject,
  Quiz,
  QuizAttemptRecord,
  QuizQuestion,
  StudentAccountRecord,
  StudentSubmission,
  SubmissionReviewStatus,
  UserRole,
} from '../types';

interface QuizResultRecord {
  quizId: string;
  score: number;
  total: number;
  completedAt: string;
}

interface PlatformSettingsState {
  schoolName: string;
  tagline: string;
  requireCourseApproval: boolean;
  allowQuizRetakes: boolean;
  minPassingPercent: number;
  autoBackupEnabled: boolean;
}

interface AppContextValue {
  // Auth & Role
  currentRole: UserRole | null;
  currentAccount: AuthAccount | null;
  loginWithCredentials: (
    identifier: string,
    password: string
  ) => { ok: boolean; role?: UserRole; error?: string };
  logout: () => void;
  updateCurrentAccountProfile: (updates: {
    displayName?: string;
    title?: string;
    email?: string;
    avatar?: ImageSourcePropType;
  }) => void;

  // Student Learning State (Preserved)
  enrolledCourseIds: string[];
  completedLessonIds: string[];
  assignments: Assignment[];
  portfolioProjects: PortfolioProject[];
  notifications: AppNotification[];
  quizResults: Record<string, QuizResultRecord>;
  unreadNotificationCount: number;
  enrollInCourse: (courseId: string) => void;
  isCourseEnrolled: (courseId: string) => boolean;
  toggleLessonComplete: (lessonId: string) => void;
  markLessonComplete: (lessonId: string) => void;
  isLessonComplete: (lessonId: string) => boolean;
  getCourseProgress: (courseId: string) => {
    completed: number;
    total: number;
    percent: number;
    nextLessonId: string;
  };
  uploadAssignmentFile: (
    assignmentId: string,
    image: ImageSourcePropType,
    fileName: string
  ) => void;
  clearAssignmentUpload: (assignmentId: string) => void;
  submitAssignment: (assignmentId: string) => void;
  setAssignmentStatusDemo: (assignmentId: string, status: AssignmentStatus) => void;
  saveQuizResult: (quizId: string, score: number, total: number) => void;
  addPortfolioProject: (project: {
    title: string;
    category: PortfolioProject['category'];
    courseTag: string;
    summary: string;
    materials: string;
    image?: ImageSourcePropType;
  }) => void;
  toggleProjectPublished: (projectId: string) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;

  // Shared / Instructor / Admin Managed Catalog & Records
  courses: Course[];
  createOrUpdateCourse: (payload: {
    id?: string;
    title: string;
    subtitle: string;
    overview: string;
    category: Course['category'];
    level: Course['level'];
    outcomes: string[];
    image: ImageSourcePropType;
    status: CourseStatus;
    instructorId?: string;
    capacity?: number;
  }) => Course;
  updateCourseStatus: (courseId: string, status: CourseStatus) => void;
  assignInstructorToCourse: (courseId: string, instructorId: string) => void;

  // Lesson Management
  saveLesson: (courseId: string, lesson: Lesson) => void;
  moveLessonOrder: (courseId: string, lessonId: string, direction: 'up' | 'down') => void;
  toggleLessonPublished: (courseId: string, lessonId: string) => void;

  // Instructor Assignments & Grading
  createAssignmentBrief: (payload: {
    courseId: string;
    title: string;
    description: string;
    dueDate: string;
    maxMarks: number;
    deliverables: string[];
  }) => void;
  submissions: StudentSubmission[];
  gradeSubmission: (
    submissionId: string,
    payload: {
      status: SubmissionReviewStatus;
      grade?: number;
      feedback: string;
    }
  ) => void;

  // Quizzes & Attempts
  quizzes: Quiz[];
  quizAttempts: QuizAttemptRecord[];
  saveQuizConfig: (quiz: Quiz) => void;
  addQuestionToQuiz: (quizId: string, question: QuizQuestion) => void;
  addAttemptFeedback: (attemptId: string, feedback: string) => void;

  // Students & Instructors Roster / Accounts
  students: StudentAccountRecord[];
  instructors: InstructorAccountRecord[];
  createStudentAccount: (payload: {
    name: string;
    email: string;
    program: string;
    cohort: string;
    courseIds: string[];
  }) => { username: string; tempPassword: string };
  updateStudentAccount: (
    studentId: string,
    updates: Partial<StudentAccountRecord>
  ) => void;
  toggleStudentStatus: (studentId: string) => void;
  toggleStudentSupport: (studentId: string) => void;
  recommendStudentCertificate: (studentId: string, courseId: string) => void;

  createInstructorAccount: (payload: {
    name: string;
    email: string;
    title: string;
    assignedCourseIds: string[];
  }) => { username: string; tempPassword: string };
  updateInstructorAccount: (
    instructorId: string,
    updates: Partial<InstructorAccountRecord>
  ) => void;
  toggleInstructorStatus: (instructorId: string) => void;

  // Classes & Attendance
  classSessions: ClassSession[];
  createClassSession: (payload: {
    courseId: string;
    title: string;
    date: string;
    time: string;
    room: string;
  }) => void;
  markSessionAttendance: (
    sessionId: string,
    studentId: string,
    mark: AttendanceMark
  ) => void;

  // Enrollments, Certificates, Announcements, Settings, Audit Logs
  enrollments: EnrollmentRecord[];
  addEnrollment: (studentId: string, courseId: string) => void;
  updateEnrollmentStatus: (
    enrollmentId: string,
    status: EnrollmentRecord['status']
  ) => void;
  removeEnrollment: (enrollmentId: string) => void;

  certificateRecords: CertificateIssuanceRecord[];
  updateCertificateStatus: (
    certId: string,
    status: CertificateIssuanceRecord['status']
  ) => void;

  announcements: PlatformAnnouncement[];
  sendAnnouncement: (payload: {
    title: string;
    body: string;
    audience: PlatformAnnouncement['audience'];
    category: PlatformAnnouncement['category'];
    courseTitle?: string;
  }) => void;

  auditLogs: AuditLogEntry[];
  platformSettings: PlatformSettingsState;
  updatePlatformSettings: (updates: Partial<PlatformSettingsState>) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const SEEDED_COURSES: Course[] = [
  ...COURSES.map((c) => ({
    ...c,
    status: 'Published' as CourseStatus,
    capacity: 32,
    lessons: c.lessons.map((l) => ({
      ...l,
      moduleName: `Module ${Math.ceil(l.number / 2)}`,
      required: true,
      published: true,
    })),
  })),
  {
    id: 'course-zero-waste-lab',
    title: 'Zero-Waste Tailoring Lab',
    subtitle: 'Modular geometric cutting with zero muslin offcut waste.',
    category: 'Pattern Making',
    level: 'Advanced',
    instructor: INSTRUCTORS.amara,
    rating: 4.9,
    reviewCount: 0,
    lessonCount: 2,
    duration: '1h 45m',
    image: IMAGES.patternMaking,
    overview:
      'Proposed advanced elective exploring full-width interlocking tailoring panels ready for Dean approval.',
    outcomes: [
      'Nest coat fronts, backs, and sleeves across 150 cm wool width with < 2% waste',
      'Balance mitered gussets for unrestricted sleeve articulation',
    ],
    status: 'Pending Approval',
    capacity: 24,
    lessons: [
      {
        id: 'zw-l1',
        courseId: 'course-zero-waste-lab',
        number: 1,
        title: 'Geometric Grid Nesting',
        duration: '24 min',
        overview: 'Establish selvedge-to-selvedge modular garment grids.',
        keyTakeaways: ['Align collar stands along negative armscye spaces.'],
        notes: [],
        resources: [],
        qa: [],
        moduleName: 'Module 1',
        required: true,
        published: true,
      },
      {
        id: 'zw-l2',
        courseId: 'course-zero-waste-lab',
        number: 2,
        title: 'Underarm Gusset Architecture',
        duration: '22 min',
        overview: 'Convert waste triangles into functional tailored sleeve gussets.',
        keyTakeaways: ['Stay-stitch bias gusset edges before basting.'],
        notes: [],
        resources: [],
        qa: [],
        moduleName: 'Module 1',
        required: false,
        published: false,
      },
    ],
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [accounts, setAccounts] = useState<AuthAccount[]>(ROLE_DEMO_ACCOUNTS);
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [currentAccountId, setCurrentAccountId] = useState<string | null>(null);

  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(
    INITIAL_ENROLLED_IDS
  );
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(
    INITIAL_COMPLETED_LESSONS
  );
  const [assignments, setAssignments] = useState<Assignment[]>(INITIAL_ASSIGNMENTS);
  const [portfolioProjects, setPortfolioProjects] = useState<PortfolioProject[]>(
    INITIAL_PORTFOLIO
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(
    INITIAL_NOTIFICATIONS
  );
  const [quizResults, setQuizResults] = useState<Record<string, QuizResultRecord>>(
    {}
  );

  const [courses, setCourses] = useState<Course[]>(SEEDED_COURSES);
  const [submissions, setSubmissions] =
    useState<StudentSubmission[]>(INITIAL_SUBMISSIONS);
  const [quizzes, setQuizzes] = useState<Quiz[]>(QUIZZES);
  const [quizAttempts, setQuizAttempts] =
    useState<QuizAttemptRecord[]>(INITIAL_QUIZ_ATTEMPTS);
  const [students, setStudents] =
    useState<StudentAccountRecord[]>(INITIAL_STUDENTS);
  const [instructors, setInstructors] = useState<InstructorAccountRecord[]>(
    INITIAL_INSTRUCTOR_RECORDS
  );
  const [classSessions, setClassSessions] = useState<ClassSession[]>(
    INITIAL_CLASS_SESSIONS
  );
  const [enrollments, setEnrollments] =
    useState<EnrollmentRecord[]>(INITIAL_ENROLLMENTS);
  const [certificateRecords, setCertificateRecords] = useState<
    CertificateIssuanceRecord[]
  >(INITIAL_CERTIFICATE_RECORDS);
  const [announcements, setAnnouncements] = useState<PlatformAnnouncement[]>(
    INITIAL_ANNOUNCEMENTS
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [platformSettings, setPlatformSettings] =
    useState<PlatformSettingsState>({
      schoolName: 'VOGUE School of Fashion',
      tagline: 'Paris · Milan · Digital Atelier',
      requireCourseApproval: true,
      allowQuizRetakes: true,
      minPassingPercent: 70,
      autoBackupEnabled: true,
    });

  const currentAccount = useMemo(
    () => accounts.find((a) => a.id === currentAccountId) ?? null,
    [accounts, currentAccountId]
  );

  const appendLog = (actor: string, role: UserRole, action: string, target: string) => {
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        actor,
        role,
        action,
        target,
        timestamp: 'Just now',
      },
      ...prev,
    ]);
  };

  const loginWithCredentials = (identifier: string, password: string) => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanPass = password.trim();

    const matched = accounts.find(
      (acc) =>
        (acc.username.toLowerCase() === cleanId ||
          acc.email.toLowerCase() === cleanId ||
          (acc.role === 'STUDENT' &&
            acc.username === 'nahom.m' &&
            cleanId === 'nahom m.')) &&
        acc.password === cleanPass
    );

    if (!matched) {
      return {
        ok: false,
        error:
          'Invalid username/email or password. Please check your VOGUE credentials and try again.',
      };
    }

    if (!matched.active) {
      return {
        ok: false,
        error:
          'This account is currently deactivated. Please contact your VOGUE Administrator.',
      };
    }

    setCurrentRole(matched.role);
    setCurrentAccountId(matched.id);
    appendLog(
      matched.displayName,
      matched.role,
      'Signed in via shared login',
      `${matched.role} Workspace`
    );
    return { ok: true, role: matched.role };
  };

  const logout = () => {
    setCurrentRole(null);
    setCurrentAccountId(null);
  };

  const updateCurrentAccountProfile = (updates: {
    displayName?: string;
    title?: string;
    email?: string;
    avatar?: ImageSourcePropType;
  }) => {
    if (!currentAccountId) return;
    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === currentAccountId ? { ...acc, ...updates } : acc
      )
    );
  };

  // Student Learning Helpers (Preserved)
  const enrollInCourse = (courseId: string) => {
    setEnrolledCourseIds((prev) =>
      prev.includes(courseId) ? prev : [...prev, courseId]
    );
  };

  const isCourseEnrolled = (courseId: string) =>
    enrolledCourseIds.includes(courseId);

  const toggleLessonComplete = (lessonId: string) => {
    setCompletedLessonIds((prev) =>
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const markLessonComplete = (lessonId: string) => {
    setCompletedLessonIds((prev) =>
      prev.includes(lessonId) ? prev : [...prev, lessonId]
    );
  };

  const isLessonComplete = (lessonId: string) =>
    completedLessonIds.includes(lessonId);

  const getCourseProgress = (courseId: string) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course || course.lessons.length === 0) {
      return { completed: 0, total: 0, percent: 0, nextLessonId: '' };
    }
    const completed = course.lessons.filter((l) =>
      completedLessonIds.includes(l.id)
    ).length;
    const total = course.lessons.length;
    const percent = Math.round((completed / total) * 100);
    const nextLesson =
      course.lessons.find((l) => !completedLessonIds.includes(l.id)) ??
      course.lessons[0];

    return {
      completed,
      total,
      percent,
      nextLessonId: nextLesson.id,
    };
  };

  const uploadAssignmentFile = (
    assignmentId: string,
    image: ImageSourcePropType,
    fileName: string
  ) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === assignmentId
          ? { ...a, uploadedImageUri: image, uploadedFileName: fileName }
          : a
      )
    );
  };

  const clearAssignmentUpload = (assignmentId: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === assignmentId
          ? { ...a, uploadedImageUri: null, uploadedFileName: null }
          : a
      )
    );
  };

  const submitAssignment = (assignmentId: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === assignmentId
          ? {
              ...a,
              status: 'In Review',
              uploadedImageUri: a.uploadedImageUri ?? IMAGES.assignmentBodice,
              uploadedFileName: a.uploadedFileName ?? 'Bodice Muslin Fitting.jpg',
              submittedAt: 'Just now',
            }
          : a
      )
    );
  };

  const setAssignmentStatusDemo = (
    assignmentId: string,
    status: AssignmentStatus
  ) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === assignmentId
          ? {
              ...a,
              status,
              uploadedImageUri:
                status === 'Not Started'
                  ? a.uploadedImageUri
                  : a.uploadedImageUri ?? IMAGES.assignmentBodice,
              uploadedFileName:
                status === 'Not Started'
                  ? a.uploadedFileName
                  : a.uploadedFileName ?? 'Bodice Muslin Fitting.jpg',
            }
          : a
      )
    );
  };

  const saveQuizResult = (quizId: string, score: number, total: number) => {
    setQuizResults((prev) => ({
      ...prev,
      [quizId]: {
        quizId,
        score,
        total,
        completedAt: 'Completed today',
      },
    }));
  };

  const addPortfolioProject = (project: {
    title: string;
    category: PortfolioProject['category'];
    courseTag: string;
    summary: string;
    materials: string;
    image?: ImageSourcePropType;
  }) => {
    const newItem: PortfolioProject = {
      id: `port-${Date.now()}`,
      title: project.title.trim() || 'Untitled Atelier Study',
      category: project.category,
      courseTag: project.courseTag,
      date: 'December 2026',
      image: project.image ?? IMAGES.portfolioDraped,
      summary:
        project.summary.trim() ||
        'Studio exploration created as part of VOGUE School of Fashion coursework.',
      materials: project.materials.trim() || 'Silk Crepe & Unbleached Muslin',
      published: true,
    };
    setPortfolioProjects((prev) => [newItem, ...prev]);
  };

  const toggleProjectPublished = (projectId: string) => {
    setPortfolioProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, published: !p.published } : p))
    );
  };

  const markNotificationRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  // Instructor & Admin Course Management
  const createOrUpdateCourse = (payload: {
    id?: string;
    title: string;
    subtitle: string;
    overview: string;
    category: Course['category'];
    level: Course['level'];
    outcomes: string[];
    image: ImageSourcePropType;
    status: CourseStatus;
    instructorId?: string;
    capacity?: number;
  }): Course => {
    const chosenInstructor =
      Object.values(INSTRUCTORS).find((i) => i.id === payload.instructorId) ??
      INSTRUCTORS.amara;

    if (payload.id) {
      let updatedCourse: Course | undefined;
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id !== payload.id) return c;
          updatedCourse = {
            ...c,
            title: payload.title,
            subtitle: payload.subtitle,
            overview: payload.overview,
            category: payload.category,
            level: payload.level,
            outcomes: payload.outcomes,
            image: payload.image,
            status: payload.status,
            instructor: chosenInstructor,
            capacity: payload.capacity ?? c.capacity ?? 30,
          };
          return updatedCourse;
        })
      );
      if (currentAccount && currentRole) {
        appendLog(
          currentAccount.displayName,
          currentRole,
          `Updated course (${payload.status})`,
          payload.title
        );
      }
      return updatedCourse ?? courses[0];
    }

    const newId = `course-${Date.now()}`;
    const created: Course = {
      id: newId,
      title: payload.title.trim() || 'Untitled Atelier Course',
      subtitle:
        payload.subtitle.trim() ||
        'Structured studio module for VOGUE School of Fashion.',
      overview:
        payload.overview.trim() ||
        'Hands-on garment construction and studio critique module.',
      category: payload.category,
      level: payload.level,
      instructor: chosenInstructor,
      rating: 5.0,
      reviewCount: 0,
      lessonCount: 1,
      duration: '1h 30m',
      image: payload.image,
      outcomes:
        payload.outcomes.length > 0
          ? payload.outcomes
          : ['Master foundational studio standards and seam finishing'],
      status: payload.status,
      capacity: payload.capacity ?? 28,
      lessons: [
        {
          id: `${newId}-l1`,
          courseId: newId,
          number: 1,
          title: 'Introduction & Atelier Briefing',
          duration: '20 min',
          overview: 'Orientation to tools, materials, and grading rubric.',
          keyTakeaways: ['Review reference specifications before cutting.'],
          notes: [],
          resources: [],
          qa: [],
          moduleName: 'Module 1',
          required: true,
          published: true,
        },
      ],
    };

    setCourses((prev) => [created, ...prev]);
    setInstructors((prev) =>
      prev.map((inst) =>
        inst.id === chosenInstructor.id
          ? { ...inst, assignedCourseIds: [newId, ...inst.assignedCourseIds] }
          : inst
      )
    );
    if (currentAccount && currentRole) {
      appendLog(
        currentAccount.displayName,
        currentRole,
        `Created course (${payload.status})`,
        created.title
      );
    }
    return created;
  };

  const updateCourseStatus = (courseId: string, status: CourseStatus) => {
    const targetCourse = courses.find((c) => c.id === courseId);
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, status } : c))
    );
    if (currentAccount && currentRole && targetCourse) {
      appendLog(
        currentAccount.displayName,
        currentRole,
        `Changed course status to ${status}`,
        targetCourse.title
      );
    }
  };

  const assignInstructorToCourse = (courseId: string, instructorId: string) => {
    const instRecord = instructors.find((i) => i.id === instructorId);
    const instructorObj =
      Object.values(INSTRUCTORS).find((i) => i.id === instructorId) ??
      (instRecord
        ? {
            id: instRecord.id,
            name: instRecord.name,
            title: instRecord.title,
            avatar: instRecord.avatar,
          }
        : INSTRUCTORS.amara);

    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, instructor: instructorObj } : c
      )
    );
    setInstructors((prev) =>
      prev.map((inst) => {
        const has = inst.assignedCourseIds.includes(courseId);
        if (inst.id === instructorId && !has) {
          return {
            ...inst,
            assignedCourseIds: [...inst.assignedCourseIds, courseId],
          };
        }
        if (inst.id !== instructorId && has) {
          return {
            ...inst,
            assignedCourseIds: inst.assignedCourseIds.filter(
              (id) => id !== courseId
            ),
          };
        }
        return inst;
      })
    );
    if (currentAccount && currentRole) {
      appendLog(
        currentAccount.displayName,
        currentRole,
        'Assigned instructor to course',
        `${instructorObj.name} -> ${courseId}`
      );
    }
  };

  // Lesson Management
  const saveLesson = (courseId: string, lesson: Lesson) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        const exists = c.lessons.some((l) => l.id === lesson.id);
        const updatedLessons = exists
          ? c.lessons.map((l) => (l.id === lesson.id ? lesson : l))
          : [...c.lessons, { ...lesson, number: c.lessons.length + 1 }];
        return {
          ...c,
          lessons: updatedLessons,
          lessonCount: updatedLessons.length,
        };
      })
    );
  };

  const moveLessonOrder = (
    courseId: string,
    lessonId: string,
    direction: 'up' | 'down'
  ) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        const idx = c.lessons.findIndex((l) => l.id === lessonId);
        if (idx < 0) return c;
        const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (targetIdx < 0 || targetIdx >= c.lessons.length) return c;
        const copy = [...c.lessons];
        const [moved] = copy.splice(idx, 1);
        copy.splice(targetIdx, 0, moved);
        const renumbered = copy.map((l, i) => ({ ...l, number: i + 1 }));
        return { ...c, lessons: renumbered };
      })
    );
  };

  const toggleLessonPublished = (courseId: string, lessonId: string) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        return {
          ...c,
          lessons: c.lessons.map((l) =>
            l.id === lessonId ? { ...l, published: !l.published } : l
          ),
        };
      })
    );
  };

  // Assignments & Grading
  const createAssignmentBrief = (payload: {
    courseId: string;
    title: string;
    description: string;
    dueDate: string;
    maxMarks: number;
    deliverables: string[];
  }) => {
    const course = courses.find((c) => c.id === payload.courseId) ?? courses[0];
    const newAssignment: Assignment = {
      id: `assign-${Date.now()}`,
      courseId: course.id,
      courseTitle: course.title,
      title: payload.title,
      description: payload.description,
      dueDate: payload.dueDate,
      deliverables: payload.deliverables,
      image: course.image,
      status: 'Not Started',
      instructorFeedback: '',
      instructorName: currentAccount?.displayName ?? course.instructor.name,
      maxMarks: payload.maxMarks,
    };
    setAssignments((prev) => [newAssignment, ...prev]);
  };

  const gradeSubmission = (
    submissionId: string,
    payload: {
      status: SubmissionReviewStatus;
      grade?: number;
      feedback: string;
    }
  ) => {
    const target = submissions.find((s) => s.id === submissionId);
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? {
              ...s,
              status: payload.status,
              grade: payload.grade,
              feedback: payload.feedback,
            }
          : s
      )
    );
    if (target && currentAccount && currentRole) {
      appendLog(
        currentAccount.displayName,
        currentRole,
        `Graded submission (${payload.status})`,
        `${target.studentName} · ${target.assignmentTitle}`
      );
    }
  };

  // Quizzes
  const saveQuizConfig = (quiz: Quiz) => {
    setQuizzes((prev) => {
      const exists = prev.some((q) => q.id === quiz.id);
      return exists
        ? prev.map((q) => (q.id === quiz.id ? quiz : q))
        : [quiz, ...prev];
    });
  };

  const addQuestionToQuiz = (quizId: string, question: QuizQuestion) => {
    setQuizzes((prev) =>
      prev.map((q) =>
        q.id === quizId ? { ...q, questions: [...q.questions, question] } : q
      )
    );
  };

  const addAttemptFeedback = (attemptId: string, feedback: string) => {
    setQuizAttempts((prev) =>
      prev.map((a) => (a.id === attemptId ? { ...a, feedback } : a))
    );
  };

  // Student & Instructor Account Management
  const createStudentAccount = (payload: {
    name: string;
    email: string;
    program: string;
    cohort: string;
    courseIds: string[];
  }) => {
    const slug = payload.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/^\.|\.$/g, '');
    const username = slug || `student.${Date.now().toString().slice(-4)}`;
    const tempPassword = `vogue${Math.floor(1000 + Math.random() * 9000)}`;
    const id = `stu-${Date.now()}`;

    const newStudent: StudentAccountRecord = {
      id,
      name: payload.name.trim(),
      username,
      email: payload.email.trim() || `${username}@vogue.edu`,
      program: payload.program.trim() || 'B.A. Womenswear & Couture',
      cohort: payload.cohort.trim() || 'Year 1 · Autumn Atelier',
      avatar: IMAGES.studentAvatar,
      status: 'Active',
      enrolledCourseIds: payload.courseIds,
      averageProgress: 0,
      averageScore: 0,
      attendanceRate: 100,
      needsSupport: false,
      portfolioCount: 0,
      lastActive: 'New account',
    };

    setStudents((prev) => [newStudent, ...prev]);
    setAccounts((prev) => [
      ...prev,
      {
        id: `acc-${id}`,
        username,
        email: newStudent.email,
        password: tempPassword,
        role: 'STUDENT',
        displayName: newStudent.name,
        title: newStudent.program,
        avatar: IMAGES.studentAvatar,
        active: true,
      },
    ]);
    payload.courseIds.forEach((cid) => {
      const c = courses.find((item) => item.id === cid);
      if (c) {
        setEnrollments((prev) => [
          {
            id: `enr-${Date.now()}-${cid}`,
            studentId: id,
            studentName: newStudent.name,
            courseId: cid,
            courseTitle: c.title,
            status: 'Active',
            enrolledAt: 'Just now',
            progressPercent: 0,
          },
          ...prev,
        ]);
      }
    });
    if (currentAccount && currentRole) {
      appendLog(
        currentAccount.displayName,
        currentRole,
        'Created student account',
        `${newStudent.name} (${username})`
      );
    }
    return { username, tempPassword };
  };

  const updateStudentAccount = (
    studentId: string,
    updates: Partial<StudentAccountRecord>
  ) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, ...updates } : s))
    );
  };

  const toggleStudentStatus = (studentId: string) => {
    const target = students.find((s) => s.id === studentId);
    const nextStatus = target?.status === 'Active' ? 'Inactive' : 'Active';
    setStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, status: nextStatus } : s))
    );
    if (target) {
      setAccounts((prev) =>
        prev.map((a) =>
          a.username === target.username
            ? { ...a, active: nextStatus === 'Active' }
            : a
        )
      );
    }
  };

  const toggleStudentSupport = (studentId: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId ? { ...s, needsSupport: !s.needsSupport } : s
      )
    );
  };

  const recommendStudentCertificate = (studentId: string, courseId: string) => {
    const stu = students.find((s) => s.id === studentId);
    const course = courses.find((c) => c.id === courseId) ?? courses[0];
    if (!stu) return;

    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId ? { ...s, certificateRecommended: true } : s
      )
    );
    const alreadyExists = certificateRecords.some(
      (cert) => cert.studentName === stu.name && cert.courseId === course.id
    );
    if (!alreadyExists) {
      setCertificateRecords((prev) => [
        {
          id: `cert-${Date.now()}`,
          courseId: course.id,
          courseTitle: course.title,
          studentName: stu.name,
          instructorName: currentAccount?.displayName ?? 'Abeba',
          completedDate: 'December 10, 2026',
          certificateCode: `VOGUE-AT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
          hours: `${course.duration} · Recommended by Instructor`,
          status: 'Pending Approval',
        },
        ...prev,
      ]);
    }
  };

  const createInstructorAccount = (payload: {
    name: string;
    email: string;
    title: string;
    assignedCourseIds: string[];
  }) => {
    const slug = payload.name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/^\.|\.$/g, '');
    const username = slug || `lecturer.${Date.now().toString().slice(-4)}`;
    const tempPassword = `inst${Math.floor(1000 + Math.random() * 9000)}`;
    const id = `inst-${Date.now()}`;

    const newInst: InstructorAccountRecord = {
      id,
      name: payload.name.trim(),
      username,
      email: payload.email.trim() || `${username}@vogue.edu`,
      title: payload.title.trim() || 'Fashion Faculty Lecturer',
      avatar: IMAGES.instructorAmara,
      status: 'Active',
      assignedCourseIds: payload.assignedCourseIds,
      lastActive: 'New account',
    };

    setInstructors((prev) => [newInst, ...prev]);
    setAccounts((prev) => [
      ...prev,
      {
        id: `acc-${id}`,
        username,
        email: newInst.email,
        password: tempPassword,
        role: 'INSTRUCTOR',
        displayName: newInst.name,
        title: newInst.title,
        avatar: IMAGES.instructorAmara,
        active: true,
      },
    ]);
    if (currentAccount && currentRole) {
      appendLog(
        currentAccount.displayName,
        currentRole,
        'Created instructor account',
        `${newInst.name} (${username})`
      );
    }
    return { username, tempPassword };
  };

  const updateInstructorAccount = (
    instructorId: string,
    updates: Partial<InstructorAccountRecord>
  ) => {
    setInstructors((prev) =>
      prev.map((i) => (i.id === instructorId ? { ...i, ...updates } : i))
    );
  };

  const toggleInstructorStatus = (instructorId: string) => {
    const target = instructors.find((i) => i.id === instructorId);
    const nextStatus = target?.status === 'Active' ? 'Inactive' : 'Active';
    setInstructors((prev) =>
      prev.map((i) =>
        i.id === instructorId ? { ...i, status: nextStatus } : i
      )
    );
    if (target) {
      setAccounts((prev) =>
        prev.map((a) =>
          a.username === target.username
            ? { ...a, active: nextStatus === 'Active' }
            : a
        )
      );
    }
  };

  // Classes & Attendance
  const createClassSession = (payload: {
    courseId: string;
    title: string;
    date: string;
    time: string;
    room: string;
  }) => {
    const course = courses.find((c) => c.id === payload.courseId) ?? courses[0];
    const initialAttendance: Record<string, AttendanceMark> = {};
    students
      .filter((s) => s.enrolledCourseIds.includes(course.id))
      .forEach((s) => {
        initialAttendance[s.id] = 'Present';
      });
    setClassSessions((prev) => [
      {
        id: `sess-${Date.now()}`,
        courseId: course.id,
        courseTitle: course.title,
        title: payload.title,
        date: payload.date,
        time: payload.time,
        room: payload.room,
        instructorName: currentAccount?.displayName ?? course.instructor.name,
        attendance: initialAttendance,
      },
      ...prev,
    ]);
  };

  const markSessionAttendance = (
    sessionId: string,
    studentId: string,
    mark: AttendanceMark
  ) => {
    setClassSessions((prev) =>
      prev.map((sess) =>
        sess.id === sessionId
          ? {
              ...sess,
              attendance: { ...sess.attendance, [studentId]: mark },
            }
          : sess
      )
    );
  };

  // Enrollments, Certificates, Announcements, Settings
  const addEnrollment = (studentId: string, courseId: string) => {
    const stu = students.find((s) => s.id === studentId);
    const course = courses.find((c) => c.id === courseId);
    if (!stu || !course) return;

    setStudents((prev) =>
      prev.map((s) =>
        s.id === studentId && !s.enrolledCourseIds.includes(courseId)
          ? { ...s, enrolledCourseIds: [...s.enrolledCourseIds, courseId] }
          : s
      )
    );
    setEnrollments((prev) => {
      const exists = prev.some(
        (e) => e.studentId === studentId && e.courseId === courseId
      );
      if (exists) return prev;
      return [
        {
          id: `enr-${Date.now()}`,
          studentId,
          studentName: stu.name,
          courseId,
          courseTitle: course.title,
          status: 'Active',
          enrolledAt: 'Just now',
          progressPercent: 0,
        },
        ...prev,
      ];
    });
  };

  const updateEnrollmentStatus = (
    enrollmentId: string,
    status: EnrollmentRecord['status']
  ) => {
    setEnrollments((prev) =>
      prev.map((e) => (e.id === enrollmentId ? { ...e, status } : e))
    );
  };

  const removeEnrollment = (enrollmentId: string) => {
    setEnrollments((prev) => prev.filter((e) => e.id !== enrollmentId));
  };

  const updateCertificateStatus = (
    certId: string,
    status: CertificateIssuanceRecord['status']
  ) => {
    setCertificateRecords((prev) =>
      prev.map((c) => (c.id === certId ? { ...c, status } : c))
    );
    if (currentAccount && currentRole) {
      appendLog(
        currentAccount.displayName,
        currentRole,
        `Certificate ${status}`,
        certId
      );
    }
  };

  const sendAnnouncement = (payload: {
    title: string;
    body: string;
    audience: PlatformAnnouncement['audience'];
    category: PlatformAnnouncement['category'];
    courseTitle?: string;
  }) => {
    const newAnn: PlatformAnnouncement = {
      id: `ann-${Date.now()}`,
      title: payload.title,
      body: payload.body,
      audience: payload.audience,
      category: payload.category,
      courseTitle: payload.courseTitle,
      sentAt: 'Just now',
      sentBy: currentAccount?.displayName ?? 'VOGUE Faculty',
    };
    setAnnouncements((prev) => [newAnn, ...prev]);

    if (payload.audience === 'All Users' || payload.audience === 'Students') {
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          type: 'course',
          title: payload.title,
          body: payload.body,
          timestamp: 'Just now',
          read: false,
        },
        ...prev,
      ]);
    }
  };

  const updatePlatformSettings = (updates: Partial<PlatformSettingsState>) => {
    setPlatformSettings((prev) => ({ ...prev, ...updates }));
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        currentAccount,
        loginWithCredentials,
        logout,
        updateCurrentAccountProfile,
        enrolledCourseIds,
        completedLessonIds,
        assignments,
        portfolioProjects,
        notifications,
        quizResults,
        unreadNotificationCount,
        enrollInCourse,
        isCourseEnrolled,
        toggleLessonComplete,
        markLessonComplete,
        isLessonComplete,
        getCourseProgress,
        uploadAssignmentFile,
        clearAssignmentUpload,
        submitAssignment,
        setAssignmentStatusDemo,
        saveQuizResult,
        addPortfolioProject,
        toggleProjectPublished,
        markNotificationRead,
        markAllNotificationsRead,
        courses,
        createOrUpdateCourse,
        updateCourseStatus,
        assignInstructorToCourse,
        saveLesson,
        moveLessonOrder,
        toggleLessonPublished,
        createAssignmentBrief,
        submissions,
        gradeSubmission,
        quizzes,
        quizAttempts,
        saveQuizConfig,
        addQuestionToQuiz,
        addAttemptFeedback,
        students,
        instructors,
        createStudentAccount,
        updateStudentAccount,
        toggleStudentStatus,
        toggleStudentSupport,
        recommendStudentCertificate,
        createInstructorAccount,
        updateInstructorAccount,
        toggleInstructorStatus,
        classSessions,
        createClassSession,
        markSessionAttendance,
        enrollments,
        addEnrollment,
        updateEnrollmentStatus,
        removeEnrollment,
        certificateRecords,
        updateCertificateStatus,
        announcements,
        sendAnnouncement,
        auditLogs,
        platformSettings,
        updatePlatformSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppProvider');
  }
  return ctx;
};
