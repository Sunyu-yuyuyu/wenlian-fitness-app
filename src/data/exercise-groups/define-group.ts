import type { Exercise, ExerciseSource, Muscle } from '@/types/content';

import { commercialLessons } from './commercial-gym';
import { formCorrections } from './form-cues';
import { learningLevel } from '../learning-guidance';
import { equipmentOptions } from '../equipment-options';
import { exerciseTargets } from '../anatomy/exercise-targets';
import { getExerciseDemoMedia } from '../exercise-illustrations';

import { existingReviews } from '../reviewed/existingReviews';
import { reviewedGroup } from '../reviewed/lessons';
import { relatedEquipment, reviewedOptions } from '../reviewed/relations';

export type Lesson = Omit<
  Exercise,
  'equipmentOptions' | 'correction' | 'breathing' | 'anatomy' | 'primaryMuscles' | 'alternativeExerciseIds' | 'demoMedia' | 'deepKnowledge' |
  'recommendedRepRange' | 'recommendedSets' | 'difficulty' | 'doseUnit'
> & {
  why: string;
  correction?: string;
  alternativeExerciseIds?: string[];
  doseUnit?: Exercise['doseUnit'];
  recommendedSets?: number;
  range?: [min: number, max: number];
  difficulty?: Exercise['difficulty'];
};

export function defineGroup(
  muscle: Omit<Muscle, 'recommendedExerciseIds' | 'allExerciseIds'>,
  lessons: Lesson[],
) {
  lessons = [...lessons, ...commercialLessons.filter(item => item.group === muscle.id)];
  const ids = new Set(lessons.map(({ id }) => id));
  const defaultIds = lessons.filter(lesson => lesson.alternativeExerciseIds === undefined).map(lesson => lesson.id);
  const exercises: Exercise[] = lessons.map(({
    why, range = [8, 12], recommendedSets = 2, difficulty = 'beginner-friendly',
    doseUnit = 'reps', ...lesson
  }) => {
    const options = reviewedOptions(lesson.id, equipmentOptions(lesson.id, lesson.equipmentIds));
    return {
      ...lesson,
      equipmentOptions: options,
      review: existingReviews[lesson.id],
      sources: existingReviews[lesson.id]?.sources ?? lesson.sources,
      equipmentIds: relatedEquipment(lesson.id, options),
      anatomy: exerciseTargets[lesson.id],
      correction: lesson.correction ?? formCorrections[lesson.id],
      breathing: doseUnit === 'seconds' || lesson.id === 'dead-bug'
        ? '保持自然、连续的呼吸，能呼气时仍稳住躯干。'
        : '克服阻力时轻轻呼气，控制回位时吸气。避免屏住呼吸。',
      difficulty,
      doseUnit,
      recommendedSets,
      recommendedRepRange: { min: range[0], max: range[1] },
      primaryMuscles: [muscle.id],
      alternativeExerciseIds: lesson.alternativeExerciseIds ?? defaultIds.filter((id) => id !== lesson.id),
      deepKnowledge: [{ title: '为什么这样做？', body: why }],
      demoMedia: getExerciseDemoMedia(lesson.id, lesson.name),
    };
  });
  exercises.push(...reviewedGroup(muscle.id));
  for (const exercise of exercises) exercise.difficulty = learningLevel(exercise);
  const recommendedExerciseIds = exercises.filter(e => ids.has(e.id) && e.difficulty === 'beginner-friendly')
    .slice(0, 4).map(e => e.id);
  return {
    muscle: { ...muscle, recommendedExerciseIds, allExerciseIds: exercises.map(item => item.id) },
    exercises,
  };
}

export function source(name: string, url: ExerciseSource['url']): ExerciseSource {
  return { name, url };
}

export const lightLoad = [
  '先用能轻松控制的重量试做几次，观察起步和回程是否一样平稳。',
  '一旦需要借力或无法控制回程，就停下来减轻重量。熟悉动作后再逐渐增加，第一次不用做满参考组次。',
];
