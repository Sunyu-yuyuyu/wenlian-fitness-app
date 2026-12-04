import { Collapsible, Host, Text as NativeText } from '@expo/ui';
import { Link, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BulletList } from '@/components/bullet-list';
import { ExerciseAnglePicker } from '@/components/exercise-angle-picker';
import { ExerciseCautions, exerciseStopNote } from '@/components/exercise-cautions';
import { ExerciseFigure } from '@/components/exercise-figure';
import { NativeButton } from '@/components/native-button';
import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { findExerciseIllustrations, type ExerciseAngle, type ExerciseIllustration } from '@/data/exercise-illustrations';
import { findRegion } from '@/data/anatomy/regions';
import { exerciseForStation } from '@/data/reviewed/attachment-variant';
import { colors, radius, spacing, typography } from '@/theme';
import { findEquipment, findExercise, findMuscle } from '@/utils/content';
import { useTrainingPlan } from '@/utils/training-plan';
import { difficultyLabels, formatExerciseDose } from '@/utils/exercise-dose';

export function ExerciseDetailScreen({ exerciseId }: { exerciseId: string }) {
  const router = useRouter();
  const plan = useTrainingPlan();
  const { region, from, station } = useLocalSearchParams();
  const origin = findRegion(region);
  const [isKnowledgeOpen, setIsKnowledgeOpen] = useState(false);
  const [selectedAngle, setAngle] = useState<ExerciseAngle>();
  const exercise = exerciseForStation(findExercise(exerciseId), station);

  if (!exercise) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '动作' }} />
        <ThemedText variant="title">内容暂时找不到</ThemedText>
        <NativeButton label="返回人体图" onPress={() => router.dismissTo('/explore')} />
      </Screen>
    );
  }

  const originParams = origin ? { region: origin.id, ...(from === 'home' && { from }) } : {};
  const entryParams = typeof station === 'string' && findEquipment(station) ? { station } :
    from === 'workout' ? { from } : originParams;
  const muscle = findMuscle(exercise.primaryMuscles[0]);
  const equipmentItems = exercise.equipmentIds.map(findEquipment).filter((item) => item !== undefined);
  const equipment = exercise.equipmentOptions.map(options => options.map(id => findEquipment(id)?.name).join('或')).join(' ＋ ');
  const usesMachine = equipmentItems.some(({ category }) => category === 'machine' || category === 'cable');
  const cautions = exercise.steps.flatMap((step) => step.caution ? [step.caution] : []);
  const alternatives = exercise.alternativeExerciseIds.map(findExercise);
  const gallery = findExerciseIllustrations(exercise, station);
  const angle = selectedAngle ?? 'side';
  const illustrations = gallery?.[angle] ?? gallery?.side;
  const compareViews = gallery?.compareSideStartAndRearMove;

  return (
    <Screen>
      <Stack.Screen options={{ title: exercise.name }} />
      <ThemedText variant="title">{exercise.name}</ThemedText>
      <ThemedText>{exercise.deepKnowledge[0]?.body}</ThemedText>
      <SectionCard>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          <Fact label="训练部位" value={exercise.review?.reviewId.startsWith('EX-') ? exercise.review.classification.split(' · ')[0] : muscle?.name ?? '训练辅助'} />
          {exercise.anatomy.emphasis.length > 0 && <Fact label="训练侧重"
            value={exercise.anatomy.emphasis.map(id => findRegion(id)!.name).join('、')} />}
          <Fact label="主要目标" value={exercise.review?.primaryLabel ?? exercise.anatomy.primary.map(id => findRegion(id)!.name).join('、')} />
          <Fact label="次要参与" value={exercise.review?.secondaryLabel ?? exercise.anatomy.secondary.map(id => findRegion(id)!.name).join('、')} />
          <Fact label="动作类型" value={exercise.anatomy.movement} />
          <Fact label="难度" value={difficultyLabels[exercise.difficulty]} />
          <Fact label="建议组次" value={formatExerciseDose(exercise)} />
          <Fact label="器械或用品" value={equipment || '徒手'} />
        </View>
      </SectionCard>
      <NativeButton
        label="开始学习"
        onPress={() => router.push({
          pathname: '/exercise/[id]/learn',
          params: {
            id: exercise.id,
            ...entryParams,
            ...(selectedAngle && (compareViews || selectedAngle === 'rear') ? { angle: selectedAngle } : {}),
          },
        })}
      />

      {plan.ids && (plan.ids.includes(exercise.id)
        ? <Link href="/workout">查看我的训练计划 →</Link>
        : <NativeButton variant="outlined" label="加入训练计划" onPress={() => plan.change(exercise.id, true)} />)}
      {!!plan.error && <ThemedText>{plan.error}</ThemedText>}
      {gallery && illustrations && (
        <SectionCard>
          <ThemedText variant="headline">动作怎么做</ThemedText>
          <ExerciseAnglePicker gallery={gallery} value={angle} onChange={setAngle} />
          {compareViews && gallery.rear ? (
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <ComparisonCard description={exercise.name + gallery.side.view} illustration={gallery.side.start} active={angle === 'side'} />
              <ComparisonCard description={exercise.name + gallery.rear.view} illustration={gallery.rear.move} active={angle === 'rear'} />
            </View>
          ) : (
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <View style={{ flex: 1 }}>
                <ExerciseFigure description={exercise.name + illustrations.view} illustration={illustrations.start} />
              </View>
              <View style={{ flex: 1 }}>
                <ExerciseFigure description={exercise.name + illustrations.view} illustration={illustrations.move} />
              </View>
            </View>
          )}
        </SectionCard>
      )}

      <SectionCard>
        <ThemedText variant="headline">开始前先看这几点</ThemedText>
        <ExerciseCautions items={cautions} />
        <ThemedText variant="subhead" selectable>{exerciseStopNote}</ThemedText>
      </SectionCard>

      <SectionCard>
        <ThemedText variant="headline">器械或用品怎么认</ThemedText>
        <ThemedText selectable>{exercise.recognition}</ThemedText>
        {equipmentItems.map(item => <Link key={item.id} href={{ pathname: '/equipment/[id]', params: { id: item.id } }}>
          <ThemedText variant="subhead" style={{ color: colors.accent }}>查看{item.name}的调节方法 →</ThemedText>
        </Link>)}
        {illustrations && (
          <>
            <ExerciseFigure description={exercise.name + illustrations.view} illustration={illustrations.setup} />
            {usesMachine && (
              <ThemedText variant="caption">示意图以一种常见机型为例，调节件位置以机身标示为准。</ThemedText>
            )}
          </>
        )}
      </SectionCard>

      <SectionCard>
        <ThemedText variant="headline">常见错误</ThemedText>
        <BulletList items={exercise.commonMistakes} />
        <ThemedText variant="headline">对照正确做法</ThemedText>
        <ThemedText>{exercise.correction}</ThemedText>
        <ThemedText variant="subhead">{exercise.breathing}</ThemedText>
      </SectionCard>

      {alternatives.length > 0 && <SectionCard>
        <ThemedText variant="headline">器械被占了？</ThemedText>
        <ThemedText variant="subhead">可以问对方能不能交替用。想直接换一个，也可以选下面的动作。</ThemedText>
        {alternatives.map((alternative) => alternative && (
          <Link
            key={alternative.id}
            href={{ pathname: '/exercise/[id]', params: { id: alternative.id, ...entryParams } }}
            push
          >
            <ThemedText style={{ color: colors.accent, paddingVertical: spacing.sm }}>
              {alternative.name} →
            </ThemedText>
          </Link>
        ))}
      </SectionCard>}

      <SectionCard>
        <Host matchContents={{ vertical: true }} seedColor={colors.accent} style={{ width: '100%' }}>
          <Collapsible
            isOpen={isKnowledgeOpen}
            label="深入了解（可选）"
            labelStyle={{ ...typography.headline, color: colors.label as string }}
            onOpenChange={setIsKnowledgeOpen}
          >
            <NativeText textStyle={{ ...typography.subhead, color: colors.secondaryLabel as string }}>
              {[
                exercise.anatomy.movement,
                exercise.review?.primaryLabel ?? ('主要目标为' + exercise.anatomy.primary.map(id => findRegion(id)?.name).join('、')),
                exercise.anatomy.secondary.length ? '次要参与包括' + exercise.anatomy.secondary.map(id => findRegion(id)?.name).join('、') : '',
              ].filter(Boolean).join('。') + '。'}
            </NativeText>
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

function ComparisonCard({ illustration, active, description }: { description: string; illustration: ExerciseIllustration; active: boolean }) {
  return (
    <View style={{
      flex: 1,
      minWidth: 0,
      padding: spacing.xs,
      paddingBottom: spacing.sm,
      backgroundColor: colors.mutedSurface,
      borderRadius: radius.lg,
      borderCurve: 'continuous',
      borderWidth: 1,
      borderColor: active ? colors.accent : colors.separator,
    }}>
      <ExerciseFigure description={description} illustration={illustration} compact />
    </View>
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
