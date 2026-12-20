import { View } from 'react-native';
import { StudioPreview } from './studio-preview';
import { findExerciseIllustrations } from '@/data/exercise-illustrations';
import type { Exercise } from '@/types/content';
import { radius } from '@/theme';

// 缩略图只作导航提示，读屏沿用所在行的动作名。
export function ExerciseThumb({ exercise, size = 48 }: { exercise: Exercise; size?: number }) {
  const frame = findExerciseIllustrations(exercise)?.side.start;
  if (!frame) return null;
  return <View style={{ width: size, height: size, borderRadius: size > 60 ? radius.md : radius.sm, overflow: 'hidden' }}>
    <StudioPreview source={frame.source} compact={size <= 60} />
  </View>;
}
