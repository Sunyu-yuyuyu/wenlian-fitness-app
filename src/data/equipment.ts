import type { Equipment, EquipmentCategory } from '@/types/content';

import { exercises } from './exercises';

const stations: [id: string, name: string, category: EquipmentCategory][] = [
  ['seated-chest-press-machine', '坐姿推胸机', 'machine'],
  ['incline-press-machine', '上斜推胸机', 'machine'],
  ['pec-deck-machine', '蝴蝶机', 'machine'],
  ['dumbbells', '哑铃', 'free-weight'],
  ['flat-bench', '平板训练凳', 'support'],
  ['lat-pulldown-machine', '高位下拉机', 'machine'],
  ['cable-row-station', '低位绳索划船机', 'cable'],
  ['chest-supported-row-machine', '带胸垫划船机', 'machine'],
  ['assisted-pull-up-machine', '辅助引体机', 'machine'],
  ['shoulder-press-machine', '肩推机', 'machine'],
  ['adjustable-bench', '可调靠背凳', 'support'],
  ['lateral-raise-machine', '侧平举机', 'machine'],
  ['cable-station', '龙门架', 'cable'],
  ['preacher-bench', '牧师凳', 'support'],
  ['seated-dip-machine', '坐姿双杠下压机', 'machine'],
  ['crunch-machine', '卷腹机', 'machine'],
  ['exercise-mat', '防滑训练垫', 'support'],
  ['hip-thrust-machine', '臀推机', 'machine'],
  ['hip-abduction-machine', '髋外展机', 'machine'],
  ['seated-leg-press-machine', '坐姿腿举机', 'machine'],
  ['leg-extension-machine', '腿屈伸机', 'machine'],
  ['hack-squat-machine', '哈克深蹲机', 'machine'],
  ['kettlebell', '壶铃', 'free-weight'],
  ['seated-leg-curl-machine', '坐姿腿弯举机', 'machine'],
  ['prone-leg-curl-machine', '俯卧腿弯举机', 'machine'],
  ['standing-calf-machine', '站姿提踵机', 'machine'],
  ['seated-calf-machine', '坐姿提踵机', 'machine'],
];

export const equipment: Equipment[] = stations.map(([id, name, category]) => {
  const lessons = exercises.filter((exercise) => exercise.equipmentIds.includes(id));
  const first = lessons[0];
  return {
    id,
    name,
    category,
    aliases: id === 'seated-chest-press-machine' ? ['推胸机', '坐姿胸推机', '练胸机器'] : [],
    targetMuscles: [...new Set(lessons.flatMap((lesson) => lesson.primaryMuscles))],
    recognitionTips: [first.recognition],
    adjustmentSteps: [first.steps[0].instruction],
    usageSteps: first.steps.slice(1).map((step) => step.instruction),
    exerciseIds: lessons.map((lesson) => lesson.id),
    defaultExerciseId: first.id,
    imageAssetId: null,
  };
});
