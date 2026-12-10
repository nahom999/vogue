import { ImageSourcePropType } from 'react-native';

export type UserRole = 'STUDENT' | 'INSTRUCTOR' | 'ADMIN';

export type CourseCategory =
  | 'All'
  | 'Pattern Making'
  | 'Draping'
  | 'Textiles'
  | 'Technical Textiles'
  | 'Illustration'
  | 'Couture';

export type CourseLevel = 'All Levels' | 'Beginner' | 'Intermediate' | 'Advanced';

export type CourseStatus = 'Published' | 'Pending Approval' | 'Draft' | 'Archived';

export interface Instructor {
  id: string;
  name: string;
  title: string;
  avatar: ImageSourcePropType;
}

export interface LessonNote {
  id: string;
  timestamp: string;
  text: string;
}

export interface LessonResource {
  id: string;
  title: string;
  type: 'PDF' | 'Guide' | 'Template' | 'Slides' | 'Video';
  size: string;
}

export interface LessonQA {
  id: string;
  studentName: string;
  question: string;
  instructorReply: string;
  timeAgo: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  number: number;
  title: string;
  duration: string;
  overview: string;
  keyTakeaways: string[];
  notes: LessonNote[];
  resources: LessonResource[];
  qa: LessonQA[];
  hasAssignment?: boolean;
  assignmentId?: string;
  hasQuiz?: boolean;
  quizId?: string;
  moduleName?: string;
  required?: boolean;
  published?: boolean;
  videoLabel?: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<CourseCategory, 'All'>;
  level: Exclude<CourseLevel, 'All Levels'>;
  instructor: Instructor;
  rating: number;
  reviewCount: number;
  lessonCount: number;
  duration: string;
  image: ImageSourcePropType;
  overview: string;
  outcomes: string[];
  lessons: Lesson[];
  featured?: boolean;
  status?: CourseStatus;
  capacity?: number;
}

export type AssignmentStatus = 'Not Started' | 'In Review' | 'Approved';

export interface Assignment {
  id: string;
  courseId: string;
  courseTitle: string;
  title: string;
  description: string;
  dueDate: string;
  deliverables: string[];
  image: ImageSourcePropType;
  status: AssignmentStatus;
  uploadedImageUri?: ImageSourcePropType | null;
  uploadedFileName?: string | null;
  instructorFeedback: string;
  instructorName: string;
  submittedAt?: string;
  maxMarks?: number;
}

export type QuizQuestionType = 'multiple-choice' | 'true-false' | 'short-answer';

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  type?: QuizQuestionType;
  marks?: number;
  sampleAnswer?: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  courseTitle: string;
  title: string;
  duration: string;
  questions: QuizQuestion[];
  passingScore?: number;
  timeLimitMinutes?: number;
  allowRetakes?: boolean;
  availableUntil?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category:
    | 'Fashion Sketches'
    | 'Garment Construction'
    | 'Textile Experiments'
    | 'Finished Creative Work';
  courseTag: string;
  date: string;
  image: ImageSourcePropType;
  summary: string;
  materials: string;
  published: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  earnedDate?: string;
  icon: 'scissors' | 'award' | 'layers' | 'sparkles';
}

export interface Certificate {
  id: string;
  courseTitle: string;
  studentName: string;
  instructorName: string;
  completedDate: string;
  certificateCode: string;
  hours: string;
}

export type NotificationType =
  | 'assignment'
  | 'feedback'
  | 'course'
  | 'completion';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
  targetScreen?: 'Assignment' | 'CourseDetails' | 'Achievements';
  targetId?: string;
}

export interface AuthAccount {
  id: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  displayName: string;
  title: string;
  avatar: ImageSourcePropType;
  active: boolean;
}

export type SubmissionReviewStatus =
  | 'Needs Grading'
  | 'Approved'
  | 'Returned'
  | 'Resubmit Requested';

export interface StudentSubmission {
  id: string;
  assignmentId: string;
  assignmentTitle: string;
  courseId: string;
  courseTitle: string;
  studentId: string;
  studentName: string;
  studentAvatar: ImageSourcePropType;
  submittedAt: string;
  isLate: boolean;
  image: ImageSourcePropType;
  attachmentName: string;
  notes: string;
  status: SubmissionReviewStatus;
  grade?: number;
  maxMarks: number;
  feedback: string;
}

export interface StudentAccountRecord {
  id: string;
  name: string;
  username: string;
  email: string;
  program: string;
  cohort: string;
  avatar: ImageSourcePropType;
  status: 'Active' | 'Pending' | 'Inactive';
  enrolledCourseIds: string[];
  averageProgress: number;
  averageScore: number;
  attendanceRate: number;
  needsSupport: boolean;
  portfolioCount: number;
  certificateRecommended?: boolean;
  lastActive: string;
}

export interface InstructorAccountRecord {
  id: string;
  name: string;
  username: string;
  email: string;
  title: string;
  avatar: ImageSourcePropType;
  status: 'Active' | 'Inactive';
  assignedCourseIds: string[];
  lastActive: string;
}

export type AttendanceMark = 'Present' | 'Late' | 'Absent';

export interface ClassSession {
  id: string;
  courseId: string;
  courseTitle: string;
  title: string;
  date: string;
  time: string;
  room: string;
  instructorName: string;
  attendance: Record<string, AttendanceMark>;
}

export interface QuizAttemptRecord {
  id: string;
  quizId: string;
  quizTitle: string;
  studentName: string;
  score: number;
  total: number;
  submittedAt: string;
  durationUsed: string;
  feedback?: string;
}

export interface CertificateIssuanceRecord extends Certificate {
  courseId: string;
  status: 'Issued' | 'Pending Approval' | 'Revoked';
}

export interface PlatformAnnouncement {
  id: string;
  title: string;
  body: string;
  audience: 'All Users' | 'Instructors' | 'Students' | 'Selected Course';
  category:
    | 'Deadline Reminder'
    | 'Exam Notice'
    | 'New Course'
    | 'Account Activation'
    | 'Platform Update';
  courseTitle?: string;
  sentAt: string;
  sentBy: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: UserRole;
  action: string;
  target: string;
  timestamp: string;
}

export interface EnrollmentRecord {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  status: 'Active' | 'Pending' | 'Completed';
  enrolledAt: string;
  progressPercent: number;
}
