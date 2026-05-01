import { useOutletContext } from 'react-router-dom';
import type { Course, Module } from '../../api/types';

export type CourseContext = {
  course: Course;
  modules: Module[];
};

export function useCourseContext(): CourseContext {
  return useOutletContext<CourseContext>();
}
