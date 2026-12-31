import type { LessonContent } from '../../types/models';
import { LEVEL_1_LESSONS } from './level1';
import { LEVEL_2_LESSONS } from './level2';
import { LEVEL_3_LESSONS } from './level3';
import { LEVEL_4_LESSONS } from './level4';
import { LEVEL_5_LESSONS } from './level5';
import { LEVEL_6_LESSONS } from './level6';

export const ALL_LESSONS: LessonContent[] = [
  ...LEVEL_1_LESSONS,
  ...LEVEL_2_LESSONS,
  ...LEVEL_3_LESSONS,
  ...LEVEL_4_LESSONS,
  ...LEVEL_5_LESSONS,
  ...LEVEL_6_LESSONS,
];

export const TOTAL_LESSONS_COUNT = ALL_LESSONS.length;

export function getLessonsByLevel(levelNumber: number): LessonContent[] {
  return ALL_LESSONS.filter((lesson) => lesson.levelNumber === levelNumber).sort(
    (a, b) => a.order - b.order,
  );
}

export function getLessonById(lessonId: string): LessonContent | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === lessonId);
}

export function getPreviousLesson(lesson: LessonContent): LessonContent | undefined {
  if (lesson.order > 1) {
    return ALL_LESSONS.find(
      (l) => l.levelNumber === lesson.levelNumber && l.order === lesson.order - 1,
    );
  }
  return undefined;
}

export function getNextLesson(lesson: LessonContent): LessonContent | undefined {
  return ALL_LESSONS.find(
    (l) => l.levelNumber === lesson.levelNumber && l.order === lesson.order + 1,
  );
}

export function isLessonUnlockedInLevel(
  lesson: LessonContent,
  completedLessonIds: Set<string>,
  levelUnlocked: boolean,
): boolean {
  if (!levelUnlocked) return false;
  if (lesson.order === 1) return true;
  const previous = getPreviousLesson(lesson);
  return previous ? completedLessonIds.has(previous.id) : true;
}
