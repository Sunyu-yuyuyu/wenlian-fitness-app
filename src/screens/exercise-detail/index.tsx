import { Collapsible, Host, Text as NativeText } from '@expo/ui';
import { Link, Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BulletList } from '@/components/bullet-list';
import { ExerciseCautions, exerciseStopNote } from '@/components/exercise-cautions';
import { NativeButton } from '@/components/native-button';
import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing, typography } from '@/theme';
import { findEquipment, findExercise, findMuscle } from '@/utils/content';
import { difficultyLabels, formatExerciseDose } from '@/utils/exercise-dose';

import { EquipmentOutline } from './equipment-outline';

export function ExerciseDetailScreen({ exerciseId }: { exerciseId: string }) {
  const router = useRouter();
  const [isKnowledgeOpen, setIsKnowledgeOpen] = useState(false);
  const exercise = findExercise(exerciseId);

  if (!exercise) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '动作' }} />
        <ThemedText variant="title">内容暂时找不到</ThemedText>
        <NativeButton label="返回人体图" onPress={() => router.dismissTo('/explore')} />
      </Screen>
    );
  }

  const muscle = findMuscle(exercise.primaryMuscles[0]);
  const equipment = exercise.equipmentIds
    .map((id) => findEquipment(id)?.name)
    .filter(Boolean)
    .join('、');
  const cautions = exercise.steps.flatMap((step) => step.caution ? [step.caution] : []);
  const alternatives = exercise.alternativeExerciseIds.map(findExercise);

  return (
    <Screen>
      <Stack.Screen options={{ title: exercise.name }} />
      <ThemedText variant="title">{exercise.name}</ThemedText>
      <SectionCard>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          <Fact label="训练部位" value={muscle?.name ?? '力量训练'} />
          <Fact label="难度" value={difficultyLabels[exercise.difficulty]} />
          <Fact label="建议组次" value={formatExerciseDose(exercise)} />
          <Fact label="器械或用品" value={equipment || '徒手'} />
        </View>
      </SectionCard>
      <NativeButton
        label="开始学习"
        onPress={() => router.push({ pathname: '/exercise/[id]/learn', params: { id: exercise.id } })}
      />

      <SectionCard>
        <ThemedText variant="headline">开始前先看这几点</ThemedText>
        <ExerciseCautions items={cautions} />
        <ThemedText variant="subhead" selectable>{exerciseStopNote}</ThemedText>
      </SectionCard>

      <SectionCard>
        <ThemedText variant="headline">器械或用品怎么认</ThemedText>
        {exercise.equipmentIds.includes('seated-chest-press-machine') ? <EquipmentOutline /> : null}
        <ThemedText selectable>{exercise.recognition}</ThemedText>
        <ThemedText variant="caption">动作示范图待补充，可先看分步说明。</ThemedText>
      </SectionCard>

      <SectionCard>
        <ThemedText variant="headline">常见错误</ThemedText>
        <BulletList items={exercise.commonMistakes} />
      </SectionCard>

      <SectionCard>
        <ThemedText variant="headline">器械被占了？</ThemedText>
        <ThemedText variant="subhead">可以问对方能不能交替用。想直接换一个，也可以选下面的动作。</ThemedText>
        {alternatives.map((alternative) => alternative && (
          <Link
            key={alternative.id}
            href={{ pathname: '/exercise/[id]', params: { id: alternative.id } }}
            push
          >
            <ThemedText style={{ color: colors.accent, paddingVertical: spacing.sm }}>
              {alternative.name} →
            </ThemedText>
          </Link>
        ))}
      </SectionCard>

      <SectionCard>
        <Host matchContents={{ vertical: true }} seedColor={colors.accent} style={{ width: '100%' }}>
          <Collapsible
            isOpen={isKnowledgeOpen}
            label="深入了解（可选）"
            labelStyle={{ ...typography.headline, color: colors.label as string }}
            onOpenChange={setIsKnowledgeOpen}
          >
            {exercise.deepKnowledge.map(({ title, body }) => (
              <NativeText key={title} textStyle={{ ...typography.subhead, color: colors.secondaryLabel as string }}>
                {body}
              </NativeText>
            ))}
          </Collapsible>
        </Host>
        {isKnowledgeOpen && (
          <View style={{ gap: spacing.sm }}>
            <ThemedText variant="caption">动作与器械参考资料</ThemedText>
            {exercise.sources.map((source) => (
              <Link key={source.url} href={source.url}>
                <ThemedText variant="subhead" style={{ color: colors.accent }}>{source.name} ↗</ThemedText>
              </Link>
            ))}
          </View>
        )}
      </SectionCard>
    </Screen>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <View style={{
      backgroundColor: colors.mutedSurface, borderCurve: 'continuous', borderRadius: radius.md,
      flexGrow: 1, flexBasis: 120, gap: spacing.xs, padding: spacing.md,
    }}>
      <ThemedText variant="caption">{label}</ThemedText>
      <ThemedText variant="headline">{value}</ThemedText>
    </View>
  );
}
