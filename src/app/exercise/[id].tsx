import { Stack, useLocalSearchParams } from 'expo-router';

import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { findExercise } from '@/utils/content';

export default function ExerciseDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const exercise = findExercise(id);

  return (
    <Screen>
      <Stack.Screen options={{ title: exercise?.name ?? '动作' }} />
      <ThemedText variant="title">{exercise?.name ?? '内容暂时找不到'}</ThemedText>
      <ThemedText variant="body">
        {exercise
          ? `建议 ${exercise.recommendedSets} 组，每组 ${exercise.recommendedRepRange.min}–${exercise.recommendedRepRange.max} 次。`
          : '请返回上一页，重新选择动作。'}
      </ThemedText>
    </Screen>
  );
}
