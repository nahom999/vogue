import { ImageSourcePropType } from 'react-native';

export type CourseCategory =
  | 'All'
  | 'Pattern Making'
  | 'Draping'
  | 'Textiles'
  | 'Technical Textiles'
  | 'Illustration'
  | 'Couture';

export type CourseLevel = 'All Levels' | 'Beginner' | 'Intermediate' | 'Advanced';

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
  type: 'PDF' | 'Guide' | 'Template';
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
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  courseTitle: string;
  title: string;
  duration: string;
  questions: QuizQuestion[];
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
