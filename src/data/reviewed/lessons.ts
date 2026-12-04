import type { Exercise } from '../../types/content';
import { exerciseTargets } from '../anatomy/exercise-targets';
import { findRegion, type RegionId } from '../anatomy/regions';
import { getExerciseDemoMedia } from '../exercise-illustrations';
import { relatedEquipment } from './relations';
import { reviewedLessons } from './reviewedLessons';
import type { ReviewedLesson } from './types';

const groupForRegion: Record<string, string> = {
  胸部: 'chest', 肩部: 'shoulders', 肩背: 'back', 腰背: 'back', 前臂: 'forearms',
  腹部与核心: 'core', 臀部: 'glutes', 大腿前侧: 'quads', 大腿后侧: 'hamstrings',
  大腿内侧: 'inner-thigh', 小腿: 'calves',
};
function muscleGroup(id: RegionId) {
  const region = findRegion(id)!;
  if (region.group === '上臂') return id.startsWith('triceps-') ? 'triceps' : 'biceps';
  return groupForRegion[region.group];
}

export function makeReviewedExercise(card: ReviewedLesson): Exercise {
  const primaryMuscles = [...new Set([card.group, ...card.primary.map(muscleGroup)])];
  const secondaryMuscles = [...new Set(card.secondary.map(muscleGroup))].filter(group => !primaryMuscles.includes(group));
  return {
    id: card.id, name: card.name, aliases: card.aliases, primaryMuscles, secondaryMuscles,
    anatomy: exerciseTargets[card.id], review: card, equipmentOptions: card.options,
    equipmentIds: relatedEquipment(card.id, card.options), difficulty: card.difficulty,
    recognition: card.required, breathing: card.breathing, correction: card.steps.join('；'),
    steps: [
      { illustration: 'start', instruction: card.start, caution: card.safety },
      { illustration: 'move', instruction: card.steps.join('；'), caution: card.mistake.startsWith('不要') || card.mistake.startsWith('避免') ? card.mistake : '留意这些常见错误：' + card.mistake },
      { instruction: '完成后稳住身体，放稳所用器材。' },
    ],
    recommendedSets: 0, recommendedRepRange: { min: 0, max: 0 }, doseUnit: 'reps',
    weightGuide: [card.safety], commonMistakes: [card.mistake], alternativeExerciseIds: [],
    sources: card.sources, deepKnowledge: [{ title: '动作与发力', body: card.movement + '。主要目标：' + card.primaryLabel }],
    demoMedia: getExerciseDemoMedia(card.id, card.name),
  };
}

export function reviewedGroup(group: string) {
  return reviewedLessons.filter(card => card.group === group).map(makeReviewedExercise);
}
