import coursesData from '../data/courses.json';
import modulesData from '../data/modules.json';
import assignmentsData from '../data/assignments.json';
import { delay, NotFoundError } from './client';
import type { Assignment, Course, Module } from './types';

const courses = coursesData as Course[];
const modules = modulesData as Module[];
const assignments = assignmentsData as Assignment[];

export async function getCourses(): Promise<Course[]> {
  await delay();
  return courses;
}

export async function getCourseById(courseId: string): Promise<Course> {
  await delay();
  const course = courses.find((c) => c.id === courseId);
  if (!course) {
    throw new NotFoundError(`No course with id "${courseId}"`);
  }
  return course;
}

export async function getModulesByCourse(courseId: string): Promise<Module[]> {
  await delay();
  // Verify the course exists so we can throw a clear 404 instead of returning [].
  const courseExists = courses.some((c) => c.id === courseId);
  if (!courseExists) {
    throw new NotFoundError(`No course with id "${courseId}"`);
  }
  return modules
    .filter((m) => m.courseId === courseId)
    .sort((a, b) => a.order - b.order);
}

export async function getModuleById(
  courseId: string,
  moduleId: string
): Promise<Module> {
  await delay();
  const mod = modules.find((m) => m.courseId === courseId && m.id === moduleId);
  if (!mod) {
    throw new NotFoundError(
      `No module "${moduleId}" in course "${courseId}"`
    );
  }
  return mod;
}

export async function getAssignmentsByCourse(
  courseId: string
): Promise<Assignment[]> {
  await delay();
  const courseExists = courses.some((c) => c.id === courseId);
  if (!courseExists) {
    throw new NotFoundError(`No course with id "${courseId}"`);
  }
  return assignments.filter((a) => a.courseId === courseId);
}
