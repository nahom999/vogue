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
} from '../data/mockData';
import {
  AppNotification,
  Assignment,
  AssignmentStatus,
  Course,
  PortfolioProject,
} from '../types';

interface QuizResultRecord {
  quizId: string;
  score: number;
  total: number;
  completedAt: string;
}

interface AppContextValue {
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
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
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
  const [quizResults, setQuizResults] = useState<Record<string, QuizResultRecord>>({});

  const enrollInCourse = (courseId: string) => {
    setEnrolledCourseIds((prev) =>
      prev.includes(courseId) ? prev : [...prev, courseId]
    );
  };

  const isCourseEnrolled = (courseId: string) => enrolledCourseIds.includes(courseId);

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

  const isLessonComplete = (lessonId: string) => completedLessonIds.includes(lessonId);

  const getCourseProgress = (courseId: string) => {
    const course: Course | undefined = COURSES.find((c) => c.id === courseId);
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
        'Studio exploration created as part of VOGUE Atelier coursework.',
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

  return (
    <AppContext.Provider
      value={{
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
