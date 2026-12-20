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

// These source cards describe a multi-use attachment. Keep only the setup for this movement.
const setupChecks: Record<string, string> = {
  'eq-051-lesson-1': '配重落稳后连接单手柄，检查扣环闭合。让握把停在胸侧，先确认能稳住躯干再向前推。',
  'eq-052-lesson-1': '配重落稳后连接低位滑轮，把绑带固定在远侧腿的脚踝上方，轻拉检查扣点。扶稳后再向侧方移动。',
  'eq-088-lesson-1': '确认场地允许拖行、拖带连接牢固，身后没有人或障碍物。请同伴看护，先空载试走。',
};

export function makeReviewedExercise(card: ReviewedLesson): Exercise {
  const primaryMuscles = [...new Set([card.group, ...card.primary.map(muscleGroup)])];
  const secondaryMuscles = [...new Set(card.secondary.map(muscleGroup))].filter(group => !primaryMuscles.includes(group));
  const isCue = /^(不要|避免|避开|防止|倒走前|勿|切勿)/.test(card.mistake);
  const cue = isCue ? card.mistake : '留意这些常见错误：' + card.mistake;
  const finish = card.id === 'eq-087-lesson-1'
    ? '停稳后离开滚筒。回想刚才的压力是否舒适。'
    : '回想刚才的动作，能否平稳结束，过程中有没有疼痛？';
  return {
    id: card.id, name: card.name, aliases: card.aliases, primaryMuscles, secondaryMuscles,
    anatomy: exerciseTargets[card.id], review: card, equipmentOptions: card.options,
    equipmentIds: relatedEquipment(card.id, card.options), difficulty: card.difficulty,
    recognition: card.required,
    breathing: card.reviewId.startsWith('EQ-') ? '保持自然呼吸，不要憋气。' : card.breathing,
    correction: card.steps.join('；'),
    steps: [
      { illustration: 'start', instruction: card.start, caution: setupChecks[card.id] ?? card.safety },
      { illustration: 'move', instruction: card.steps.join('；'), caution: cue },
      { instruction: finish, caution: '出现疼痛或头晕就停止，不必凑次数。' },
    ],
    recommendedSets: 0, recommendedRepRange: { min: 0, max: 0 }, doseUnit: 'reps',
    weightGuide: [card.id === 'eq-087-lesson-1' ? '保持轻柔，出现疼痛立即停止。' : '先确认能控制全程，包括回到起点。需要借力或失去平衡时，停止这一组。'],
    commonMistakes: [card.mistake], alternativeExerciseIds: [],
    sources: card.sources, deepKnowledge: [{ title: '动作与发力', body: card.movement + '。主要目标：' + card.primaryLabel }],
    demoMedia: getExerciseDemoMedia(card.id, card.name),
  };
}

export function reviewedGroup(group: string) {
  return reviewedLessons.filter(card => card.group === group).map(makeReviewedExercise);
}
