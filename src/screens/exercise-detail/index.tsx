import { Collapsible, Host, Text as NativeText } from '@expo/ui';
import { SymbolView } from 'expo-symbols';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BulletList } from '@/components/bullet-list';
import { NativeButton } from '@/components/native-button';
import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing, typography } from '@/theme';
import { findEquipment, findExercise, findMuscle } from '@/utils/content';

import { EquipmentOutline } from './equipment-outline';

const difficultyLabels = {
  'beginner-friendly': '新手友好',
  beginner: '新手',
  intermediate: '中级',
  advanced: '进阶',
} as const;

export function ExerciseDetailScreen({ exerciseId }: { exerciseId: string }) {
  const router = useRouter();
  const [isKnowledgeOpen, setIsKnowledgeOpen] = useState(false);
  const exercise = findExercise(exerciseId);

  if (!exercise) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '动作' }} />
        <ThemedText variant="title">内容暂时找不到</ThemedText>
        <ThemedText variant="body">请返回上一页，重新选择动作。</ThemedText>
      </Screen>
    );
  }

  const muscle = findMuscle(exercise.primaryMuscles[0]);
  const equipment = findEquipment(exercise.equipmentIds[0]);

  return (
    <Screen>
      <Stack.Screen options={{ title: exercise.name }} />

      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="title">{exercise.name}</ThemedText>
        <ThemedText variant="subhead">今天先把器械调好，用轻重量学会这个动作。</ThemedText>
      </View>

      <SectionCard>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          <Fact label="训练部位" value={muscle?.name ?? '胸'} />
          <Fact label="新手友好度" value={difficultyLabels[exercise.difficulty]} />
          <Fact
            label="建议组次"
            value={`${exercise.recommendedSets} 组 · ${exercise.recommendedRepRange.min}–${exercise.recommendedRepRange.max} 次`}
          />
          <Fact label="器械" value={equipment?.name ?? '坐姿推胸机'} />
        </View>
      </SectionCard>

      <NativeButton
        label="开始学习"
        onPress={() => router.push(`/exercise/${exercise.id}/learn`)}
      />

      <SectionCard>
        <View style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md }}>
          <View style={{ alignItems: 'center', flexDirection: 'row', gap: spacing.md }}>
            <DemoPosition label="起始" icon="arrow.backward" />
            <SymbolView
              name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
              size={22}
              tintColor={colors.secondaryLabel as string}
            />
            <DemoPosition label="推出" icon="arrow.forward" />
          </View>
          <ThemedText variant="caption">动作示范为 Stage 1 开发占位，正式素材确认后替换。</ThemedText>
        </View>
      </SectionCard>

      {equipment ? (
        <SectionCard>
          <View style={{ gap: spacing.xs }}>
            <ThemedText variant="headline">先认出这台机器</ThemedText>
            <ThemedText variant="subhead">找到以下特征就可以，不用记机型。</ThemedText>
          </View>
          <EquipmentOutline />
          <BulletList items={equipment.recognitionTips} />
        </SectionCard>
      ) : null}

      {exercise.deepKnowledge.length > 0 ? (
        <SectionCard>
          <Host
            matchContents={{ vertical: true }}
            seedColor={colors.accent}
            style={{ width: '100%' }}
          >
            <Collapsible
              isOpen={isKnowledgeOpen}
              label="深入了解（可选）"
              labelStyle={{ ...typography.headline, color: colors.label as string }}
              onOpenChange={setIsKnowledgeOpen}
            >
              <NativeText
                textStyle={{ ...typography.subhead, color: colors.secondaryLabel as string }}
              >
                {exercise.deepKnowledge[0].body}
              </NativeText>
            </Collapsible>
          </Host>
        </SectionCard>
      ) : null}
    </Screen>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <View
      style={{
        backgroundColor: colors.mutedSurface,
        borderCurve: 'continuous',
        borderRadius: radius.md,
        flex: 1,
        gap: spacing.xs,
        minWidth: 136,
        padding: spacing.md,
      }}
    >
      <ThemedText variant="caption">{label}</ThemedText>
      <ThemedText variant="headline">{value}</ThemedText>
    </View>
  );
}

function DemoPosition({ label, icon }: { label: string; icon: 'arrow.backward' | 'arrow.forward' }) {
  return (
    <View style={{ alignItems: 'center', gap: spacing.sm }}>
      <View
        style={{
          alignItems: 'center',
          backgroundColor: colors.accentSurface,
          borderCurve: 'continuous',
          borderRadius: radius.lg,
          height: 88,
          justifyContent: 'center',
          width: 88,
        }}
      >
        <SymbolView
          name={{
            ios: icon,
            android: icon === 'arrow.backward' ? 'arrow_back' : 'arrow_forward',
            web: icon === 'arrow.backward' ? 'arrow_back' : 'arrow_forward',
          }}
          size={32}
          tintColor={colors.accent as string}
        />
      </View>
      <ThemedText variant="caption">{label}</ThemedText>
    </View>
  );
}
