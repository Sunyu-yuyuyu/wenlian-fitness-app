import type { Equipment } from '@/types/content';

export const equipment: Equipment[] = [
  {
    id: 'seated-chest-press-machine',
    name: '坐姿推胸机',
    aliases: ['推胸机', '坐姿胸推机', '练胸机器'],
    category: 'machine',
    targetMuscles: ['chest'],
    recognitionTips: [
      '有一张带靠背的座椅。',
      '座椅两侧各有一个胸部高度附近的握把。',
      '大多数机型旁边有一列带插销的配重片。',
    ],
    adjustmentSteps: [
      '先把配重插销放在较轻的一档。',
      '找到座椅下方或侧面的调节把手。',
      '让握把大约与胸中部同高。',
    ],
    usageSteps: [
      '坐稳后让背部贴住靠垫。',
      '双脚踩稳，握住两侧把手。',
      '向前推出，然后缓慢回程。',
    ],
    exerciseIds: ['seated-machine-chest-press'],
    defaultExerciseId: 'seated-machine-chest-press',
    imageAssetId: null,
  },
];
