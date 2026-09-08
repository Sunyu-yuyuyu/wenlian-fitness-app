import type { Muscle } from '@/types/content';

export const muscles: Muscle[] = [
  {
    id: 'chest',
    name: '胸',
    bodySide: 'front',
    briefDescription: '胸部训练主要帮助你完成向前推的动作。',
    recommendedExerciseIds: [
      'seated-machine-chest-press',
      'incline-machine-chest-press',
      'pec-deck-fly',
      'dumbbell-bench-press',
    ],
    allExerciseIds: [
      'seated-machine-chest-press',
      'incline-machine-chest-press',
      'pec-deck-fly',
      'dumbbell-bench-press',
    ],
  },
];
