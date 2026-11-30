import { Stack, useRouter } from 'expo-router';
import { View } from 'react-native';

import { Screen } from '@/components/screen';
import { NativeButton } from '@/components/native-button';
import { ThemedText } from '@/components/themed-text';
import { exercises } from '@/data';
import { colors, spacing } from '@/theme';
import { findMuscle } from '@/utils/content';

import { ExerciseCard } from './exercise-card';

export function MuscleDetailScreen({ muscleId }: { muscleId: string }) {
  const router = useRouter();
  const muscle = findMuscle(muscleId);

  if (!muscle) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '训练部位' }} />
        <ThemedText variant="title">内容暂时找不到</ThemedText>
        <ThemedText variant="body">请返回上一页，重新选择训练部位。</ThemedText>
        <NativeButton label="返回人体图" onPress={() => router.dismissTo('/explore')} />
      </Screen>
    );
  }

  const recommendedExercises = muscle.recommendedExerciseIds
    .map((id) => exercises.find((exercise) => exercise.id === id))
    .filter((exercise) => exercise !== undefined);

  return (
    <Screen>
      <Stack.Screen options={{ title: muscle.name }} />

      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="title">{muscle.name}</ThemedText>
        <ThemedText variant="body" style={{ color: colors.secondaryLabel }}>
          {muscle.briefDescription}
        </ThemedText>
      </View>

      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="headline">适合新手的动作</ThemedText>
        <ThemedText variant="subhead">挑一个手边有条件做的就好。</ThemedText>
      </View>

      <View style={{ gap: spacing.md }}>
        {recommendedExercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </View>
    </Screen>
  );
}
