import type { DemoMedia, Exercise, ExerciseStep } from '@/types/content';

import { libraryIllustrations } from './exercise-illustrations-library';

// These stable keys also support links saved before the view labels became exercise-specific.
export type ExerciseAngle = 'side' | 'rear';

export interface ExerciseIllustration {
  source: number;
  label: string;
  aspectRatio: number;
}

type View = Record<NonNullable<ExerciseStep['illustration']>, ExerciseIllustration> & {
  view: string;
};

export type ExerciseIllustrationSet = {
  side: View;
  rear?: View;
  compareSideStartAndRearMove?: boolean;
};

export function getExerciseDemoMedia(id: string, name: string): DemoMedia | null {
  if (!libraryIllustrations[id]) return null;
  return { type: 'image-sequence', assetId: id, alt: `${name}的器械或用品、起始姿势与动作示范` };
}

const dumbbellGoblet: ExerciseIllustrationSet = {
  side: {
    view: '哑铃正面',
    setup: { source: require('../../assets/exercise-illustrations/teaching/hammer-curl-side-setup.jpg'), label: '选两端固定牢靠的轻哑铃', aspectRatio: 1 },
    start: { source: require('../../assets/exercise-illustrations/teaching/goblet-squat-dumbbell-start.jpg'), label: '双掌托住上端，哑铃贴近胸口', aspectRatio: 1 },
    move: { source: require('../../assets/exercise-illustrations/teaching/goblet-squat-dumbbell-move.jpg'), label: '脚掌踩稳，屈髋屈膝下蹲', aspectRatio: 1 },
  },
};

const straightBarPushdown: ExerciseIllustrationSet = {
  side: {
    view: '短直杆示范',
    setup: { source: require('../../assets/reviewed/eq-048.jpg'), label: '短直杆在中央接高滑轮，检查扣环闭合', aspectRatio: 1 },
    start: { source: require('../../assets/reviewed/short-bar-pushdown-start.jpg'), label: '正握短杆，上臂贴近身侧', aspectRatio: 1 },
    move: { source: require('../../assets/reviewed/short-bar-pushdown-move.jpg'), label: '保持上臂位置，伸肘把短杆压向大腿', aspectRatio: 1 },
  },
};

export function findExerciseIllustrations(exercise: Exercise, station?: unknown) {
  if (exercise.id === 'rope-pushdown' && station === 'eq-048') return straightBarPushdown;
  if (exercise.id === 'goblet-squat' && station === 'dumbbells') return dumbbellGoblet;
  if (!exercise.demoMedia) return libraryIllustrations[exercise.id];
  if (exercise.demoMedia.type === 'image-sequence') {
    return libraryIllustrations[exercise.demoMedia.assetId];
  }
}
