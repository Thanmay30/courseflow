import { delay } from './client';
import type { Progress } from './types';

const STORAGE_KEY = 'courseflow:progress';

function readAll(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeAll(data: Record<string, string[]>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage can fail in private mode — fail silently for the demo.
  }
}

export async function getProgressForCourse(
  courseId: string
): Promise<Progress> {
  await delay(150, 300);
  const all = readAll();
  return {
    courseId,
    completedModuleIds: all[courseId] ?? [],
  };
}

/**
 * Toggle a module's completion state. Returns the updated progress object
 * so the caller can re-render without an extra fetch.
 */
export async function updateModuleProgress(
  courseId: string,
  moduleId: string
): Promise<Progress> {
  await delay(100, 200);
  const all = readAll();
  const current = new Set(all[courseId] ?? []);
  if (current.has(moduleId)) {
    current.delete(moduleId);
  } else {
    current.add(moduleId);
  }
  all[courseId] = Array.from(current);
  writeAll(all);
  return { courseId, completedModuleIds: all[courseId] };
}
