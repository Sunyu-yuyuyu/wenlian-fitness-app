import type { Exercise } from '@/types/content';

export const difficultyLabels = {
  'beginner-friendly': '新手友好',
  beginner: '先练基础动作',
  intermediate: '建议有人指导',
  advanced: '进阶 · 先学基础',
} as const;

const unitLabels = {
  reps: '次',
  'reps-per-side': '次／侧',
  seconds: '秒',
} as const;

export function formatExerciseDose(exercise: Exercise) {
  const { min, max } = exercise.recommendedRepRange;
  if (!exercise.recommendedSets) return exercise.difficulty === 'advanced' || exercise.difficulty === 'intermediate'
    ? '请教练评估后安排' : '先熟悉动作，不设固定组次';
  return `${exercise.recommendedSets} 组 · ${min === max ? min : min + '–' + max} ${unitLabels[exercise.doseUnit]}`;
}
