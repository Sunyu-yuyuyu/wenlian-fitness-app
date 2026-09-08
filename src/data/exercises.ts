import type { Exercise } from '@/types/content';

export const exercises: Exercise[] = [
  {
    id: 'seated-machine-chest-press',
    name: '坐姿器械推胸',
    aliases: ['推胸机', '器械卧推', '练胸机器'],
    primaryMuscles: ['chest'],
    secondaryMuscles: [],
    equipmentIds: ['seated-chest-press-machine'],
    difficulty: 'beginner-friendly',
    recommendedSets: 3,
    recommendedRepRange: { min: 8, max: 12 },
    steps: [],
    commonMistakes: [],
    weightGuide: [],
    alternativeExerciseIds: [],
    demoMedia: null,
    deepKnowledge: [],
  },
];
