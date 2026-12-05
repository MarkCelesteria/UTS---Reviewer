import { LessonModule } from '../types/course';
import { lessonsPart2 } from './lessonsPart2';
import { lessonsPart3A } from './lessonsPart3A';
import { lessonsPart3B } from './lessonsPart3B';

export const LESSONS: LessonModule[] = [
  ...lessonsPart2,
  ...lessonsPart3A,
  ...lessonsPart3B
];

export const LESSON_BY_ID: Record<string, LessonModule> = Object.fromEntries(
  LESSONS.map((lesson) => [lesson.id, lesson])
);
