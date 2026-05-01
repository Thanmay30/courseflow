export type Course = {
  id: string;
  code: string;
  title: string;
  description: string;
  instructor: string;
  level: string;
  tags: string[];
  moduleCount: number;
};

export type Module = {
  id: string;
  courseId: string;
  title: string;
  content: string;
  estimatedMinutes: number;
  order: number;
  learningOutcomes: string[];
};

export type AssignmentStatus = 'not-started' | 'in-progress' | 'submitted';

export type Assignment = {
  id: string;
  courseId: string;
  title: string;
  dueDate: string;
  status: AssignmentStatus;
};

export type Role = 'student' | 'instructor';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Progress = {
  courseId: string;
  completedModuleIds: string[];
};
