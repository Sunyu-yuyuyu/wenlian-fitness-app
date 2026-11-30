import type { Exercise, ExerciseSource, Muscle } from '@/types/content';

type Lesson = Omit<
  Exercise,
  'primaryMuscles' | 'alternativeExerciseIds' | 'demoMedia' | 'deepKnowledge' |
  'recommendedRepRange' | 'recommendedSets' | 'difficulty' | 'doseUnit'
> & {
  why: string;
  doseUnit?: Exercise['doseUnit'];
  recommendedSets?: number;
  range?: [min: number, max: number];
  difficulty?: Exercise['difficulty'];
};

export function defineGroup(
  muscle: Omit<Muscle, 'recommendedExerciseIds' | 'allExerciseIds'>,
  lessons: Lesson[],
) {
  const ids = lessons.map(({ id }) => id);
  const exercises: Exercise[] = lessons.map(({
    why, range = [8, 12], recommendedSets = 2, difficulty = 'beginner-friendly',
    doseUnit = 'reps', ...lesson
  }) => ({
    ...lesson,
    difficulty,
    doseUnit,
    recommendedSets,
    recommendedRepRange: { min: range[0], max: range[1] },
    primaryMuscles: [muscle.id],
    alternativeExerciseIds: ids.filter((id) => id !== lesson.id),
    deepKnowledge: [{ title: '为什么这样做？', body: why }],
    demoMedia: null,
  }));
  return {
    muscle: { ...muscle, recommendedExerciseIds: ids, allExerciseIds: ids },
    exercises,
  };
}

export function source(name: string, url: ExerciseSource['url']): ExerciseSource {
  return { name, url };
}

export const lightLoad = [
  '用轻重量试做 10 次，先看每次能否做得一样稳。',
  '10 次都很轻松，可以在下一组加最小一档。动作变形或做不到 8 次，先减轻。以稳定做 8–12 次、最后几次略吃力为目标。',
];
