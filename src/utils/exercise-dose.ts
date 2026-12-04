import type { Exercise } from '@/types/content';

export const difficultyLabels = {
  'beginner-friendly': '新手友好',
  beginner: '先用轻负荷练习',
  intermediate: '中级',
  advanced: '进阶',
} as const;

const unitLabels = {
  reps: '次',
  'reps-per-side': '次／侧',
  seconds: '秒',
} as const;

export function formatExerciseDose(exercise: Exercise) {
  const { min, max } = exercise.recommendedRepRange;
  if (!exercise.recommendedSets) return '组次待补充';
  return `${exercise.recommendedSets} 组 · ${min}–${max} ${unitLabels[exercise.doseUnit]}`;
}
