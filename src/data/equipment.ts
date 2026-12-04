import { compatibleAttachments } from './cable-attachments';
import { originalStationImages } from './equipment-expansion';
import type { Equipment, EquipmentCategory } from '../types/content';
import { findRegion, type RegionGroup } from './anatomy/regions';
import { exercises } from './exercises';

import { stationCards } from './reviewed/stationCards';
import { stationImages } from './reviewed/images';

export const equipmentTypes: Record<EquipmentCategory, string> = {
  machine: '固定力量器械', cable: '绳索器械', 'free-weight': '杠铃及自由重量',
  dumbbell: '哑铃器械', bodyweight: '自重训练设备', cardio: '有氧器械', support: '辅助训练凳', rack: '深蹲与综合训练架', functional: '功能训练工具', attachment: '器械附件',
};

const bodyPart: Record<RegionGroup, string> = {
  胸部: '胸部', 肩背: '背部', 腰背: '背部', 肩部: '肩部', 上臂: '手臂', 前臂: '手臂',
  腹部与核心: '腹部', 臀部: '臀部', 大腿前侧: '大腿', 大腿后侧: '大腿', 大腿内侧: '大腿', 小腿: '小腿',
};
export const bodyParts = [...new Set(Object.values(bodyPart))];

const referenceLessons: Record<string, string> = {
  'fixed-barbell': 'barbell-curl',
  'kettlebell': 'goblet-squat', 'assisted-pull-up-machine': 'assisted-pull-up',
  dumbbells: 'hammer-curl', 'adjustable-bench': 'incline-dumbbell-press',
  'flat-bench': 'dumbbell-bench-press', 'cable-station': 'pallof-press',
};
export const equipment: Equipment[] = Object.entries(stationCards).map(([id, card]) => {
  const lessons = exercises.filter(exercise => exercise.equipmentIds.includes(id));
  const first = lessons.find(exercise => exercise.id === referenceLessons[id])
    ?? lessons.find(exercise => exercise.review?.reviewId.startsWith('EX-') && !exercise.id.startsWith('ex-'))
    ?? lessons[0];
  if (!first) throw new Error('器械缺少已确认的动作关联：' + id);
  const primaryRegions = [...new Set(lessons.flatMap(exercise => exercise.anatomy.primary))];
  const secondaryRegions = [...new Set(lessons.flatMap(exercise => exercise.anatomy.secondary))]
    .filter(key => !primaryRegions.includes(key));
  const attachments = compatibleAttachments(id);
  const aliases = card.aliases;
  const parts = [...new Set(primaryRegions.map(key => bodyPart[findRegion(key)!.group]))];
  if (!parts.length && id === 'eq-087') parts.push('大腿', '小腿');
  return {
    id, review: card, name: card.name, englishName: card.englishName, aliases, category: card.category,
    attachments, description: card.description, bodyParts: parts, primaryRegions, secondaryRegions,
    targetMuscles: [...new Set(lessons.flatMap(exercise => exercise.primaryMuscles))],
    imageSource: stationImages[id] ?? originalStationImages[id],
    recognitionTips: [card.recognition], adjustmentSteps: [card.guide], usageSteps: first.steps.map(step => step.instruction),
    safety: [...new Set([card.guide, ...first.steps.flatMap(step => step.caution ? [step.caution] : [])])],
    audience: card.category === 'attachment' ? '先确认与主体器械的接口和尺寸匹配。' : '初次使用先熟悉支撑位置、负荷和安全退出方法。',
    exerciseIds: lessons.map(exercise => exercise.id), defaultExerciseId: first.id,
    searchTerms: [id, card.reviewId, card.name, card.englishName, card.reviewedCategory, ...aliases,
      ...attachments.map(a => a.name), ...lessons.flatMap(exercise => [exercise.name, ...exercise.aliases])],
  };
});

export function matchesEquipment(item: Equipment, query: string, part = '', type = '') {
  const normalize = (text: string) => text.toLowerCase().replace(/\s/g, '');
  const keyword = normalize(query);
  return (!part || item.bodyParts.includes(part)) && (!type || type === item.category) &&
    item.searchTerms.some(term => normalize(term).includes(keyword));
}
