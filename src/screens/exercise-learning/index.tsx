import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BulletList } from '@/components/bullet-list';
import { ExerciseCautions, exerciseStopNote } from '@/components/exercise-cautions';
import { NativeButton } from '@/components/native-button';
import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';
import { findExercise } from '@/utils/content';

export function ExerciseLearningScreen({ exerciseId }: { exerciseId: string }) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const exercise = findExercise(exerciseId);

  if (!exercise || exercise.steps.length === 0) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '开始学习' }} />
        <ThemedText variant="title">这个动作还没准备好</ThemedText>
        <NativeButton label="返回人体图" onPress={() => router.dismissTo('/explore')} />
      </Screen>
    );
  }

  if (isComplete) {
    return (
      <Screen key="complete">
        <Stack.Screen options={{ title: '学习完成' }} />
        <ThemedText variant="title">已看完{exercise.name}的步骤</ThemedText>
        <ThemedText>下次想试时，可以先从能控制的范围开始。</ThemedText>
        <View style={{ gap: spacing.sm }}>
          <NativeButton
            label="回到部位动作列表"
            onPress={() => router.dismissTo({
              pathname: '/muscle/[id]', params: { id: exercise.primaryMuscles[0] },
            })}
          />
          <NativeButton label="再看一次" variant="outlined" onPress={() => {
            setStepIndex(0);
            setIsComplete(false);
          }} />
        </View>
      </Screen>
    );
  }

  const step = exercise.steps[stepIndex];
  const isLastStep = stepIndex === exercise.steps.length - 1;

  return (
    <Screen key={stepIndex}>
      <Stack.Screen options={{ title: exercise.name }} />
      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="caption" style={{ color: colors.accent }}>
          第 {stepIndex + 1} / {exercise.steps.length} 步
        </ThemedText>
        <View style={{ flexDirection: 'row', gap: spacing.xs }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {exercise.steps.map((_, index) => (
            <View key={index} style={{
              backgroundColor: index <= stepIndex ? colors.accent : colors.mutedSurface,
              borderRadius: radius.full, flex: 1, height: 6,
            }} />
          ))}
        </View>
      </View>

      <SectionCard>
        {stepIndex === 0 && <ThemedText variant="subhead">{exercise.recognition}</ThemedText>}
        <ThemedText variant="title" selectable>{step.instruction}</ThemedText>
        {step.caution && <ExerciseCautions items={[step.caution]} />}
      </SectionCard>

      {stepIndex === 0 && (
        <SectionCard>
          <ThemedText variant="headline">先用能控制的难度</ThemedText>
          <BulletList items={exercise.weightGuide} />
        </SectionCard>
      )}

      <View style={{ gap: spacing.sm }}>
        <NativeButton
          label={isLastStep ? '完成学习' : '下一步'}
          onPress={() => {
            if (isLastStep) setIsComplete(true);
            else setStepIndex((current) => Math.min(current + 1, exercise.steps.length - 1));
          }}
        />
        {stepIndex > 0 && (
          <NativeButton label="上一步" variant="text" onPress={() => {
            setStepIndex((current) => Math.max(0, current - 1));
          }} />
        )}
      </View>
      <ThemedText variant="subhead" selectable>{exerciseStopNote}</ThemedText>
    </Screen>
  );
}
