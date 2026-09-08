import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BulletList } from '@/components/bullet-list';
import { NativeButton } from '@/components/native-button';
import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';
import { findEquipment, findExercise } from '@/utils/content';

export function ExerciseLearningScreen({ exerciseId }: { exerciseId: string }) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const exercise = findExercise(exerciseId);
  const equipment = findEquipment(exercise?.equipmentIds[0] ?? '');

  if (!exercise || exercise.steps.length === 0) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '开始学习' }} />
        <ThemedText variant="title">这个动作还没准备好</ThemedText>
        <ThemedText variant="body">请先返回动作列表，选择坐姿器械推胸。</ThemedText>
      </Screen>
    );
  }

  if (isComplete) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '本项完成' }} />
        <View style={{ gap: spacing.sm }}>
          <ThemedText variant="caption" style={{ color: colors.accent }}>
            本项完成
          </ThemedText>
          <ThemedText variant="title">你已经知道这台机器怎么开始了</ThemedText>
          <ThemedText variant="body" style={{ color: colors.secondaryLabel }}>
            今天最重要的不是重量，而是你已经知道下次可以怎么做。
          </ThemedText>
        </View>

        <SectionCard>
          <ThemedText variant="headline">你刚刚完成了</ThemedText>
          <BulletList
            items={['认出坐姿推胸机', '把握把调到胸中部高度', '用轻重量稳定试做']}
          />
        </SectionCard>

        <View style={{ gap: spacing.sm }}>
          <NativeButton label="回到胸部动作" onPress={() => router.replace('/muscle/chest')} />
          <NativeButton
            label="再看一次"
            variant="outlined"
            onPress={() => {
              setStepIndex(0);
              setIsComplete(false);
            }}
          />
        </View>
      </Screen>
    );
  }

  const support = getStepSupport(stepIndex, exercise.weightGuide, exercise.commonMistakes, equipment);
  const isLastStep = stepIndex === exercise.steps.length - 1;

  return (
    <Screen>
      <Stack.Screen options={{ title: exercise.name }} />

      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="caption" style={{ color: colors.accent }}>
          第 {stepIndex + 1} / {exercise.steps.length} 步
        </ThemedText>
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          {exercise.steps.map((_, index) => (
            <View
              key={index}
              style={{
                backgroundColor: index <= stepIndex ? colors.accent : colors.mutedSurface,
                borderRadius: radius.full,
                flex: 1,
                height: 6,
              }}
            />
          ))}
        </View>
      </View>

      <SectionCard style={{ minHeight: 220 }}>
        <View
          style={{
            alignItems: 'center',
            backgroundColor: colors.accentSurface,
            borderRadius: radius.full,
            height: 44,
            justifyContent: 'center',
            width: 44,
          }}
        >
          <ThemedText variant="headline" style={{ color: colors.accent, fontVariant: ['tabular-nums'] }}>
            {stepIndex + 1}
          </ThemedText>
        </View>
        <ThemedText variant="title">{exercise.steps[stepIndex]}</ThemedText>
        {support ? (
          <View style={{ gap: spacing.sm }}>
            <ThemedText variant="headline">{support.title}</ThemedText>
            <BulletList items={support.items} />
          </View>
        ) : null}
      </SectionCard>

      <View style={{ gap: spacing.sm }}>
        <NativeButton
          label={isLastStep ? '我做完了' : '下一步'}
          onPress={() => {
            if (isLastStep) {
              setIsComplete(true);
              return;
            }
            setStepIndex((current) => current + 1);
          }}
        />
        {stepIndex > 0 ? (
          <NativeButton
            label="上一步"
            variant="text"
            onPress={() => setStepIndex((current) => current - 1)}
          />
        ) : null}
      </View>
    </Screen>
  );
}

function getStepSupport(
  stepIndex: number,
  weightGuide: string[],
  commonMistakes: string[],
  equipment: ReturnType<typeof findEquipment>,
) {
  if (stepIndex === 0 && equipment) {
    return { title: '怎么认出它', items: equipment.recognitionTips };
  }

  if (stepIndex === 1 && equipment) {
    return { title: '调节时只看这几处', items: equipment.adjustmentSteps };
  }

  if (stepIndex === 3) {
    return { title: '重量怎么选', items: weightGuide };
  }

  if (stepIndex === 5) {
    return { title: '遇到这些情况就先停一下', items: commonMistakes };
  }

  return null;
}
