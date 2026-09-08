import type { Equipment } from '@/types/content';

export const equipment: Equipment[] = [
  {
    id: 'seated-chest-press-machine',
    name: '坐姿推胸机',
    aliases: ['推胸机', '坐姿胸推机', '练胸机器'],
    category: 'machine',
    targetMuscles: ['chest'],
    recognitionTips: [],
    adjustmentSteps: [],
    usageSteps: [],
    exerciseIds: ['seated-machine-chest-press'],
    defaultExerciseId: 'seated-machine-chest-press',
    imageAssetId: null,
  },
];
