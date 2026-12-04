import { Image } from 'expo-image';
import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import { BulletList } from '@/components/bullet-list';
import { exerciseStopNote } from '@/components/exercise-cautions';
import { LinkPressable } from '@/components/link-pressable';
import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { findRegion, type RegionId } from '@/data/anatomy/regions';
import { equipmentTypes } from '@/data/equipment';
import { findExerciseIllustrations } from '@/data/exercise-illustrations';
import { colors, radius, spacing } from '@/theme';
import { findEquipment, findExercise } from '@/utils/content';

function MuscleLinks({ title, ids }: { title: string; ids: RegionId[] }) {
  return <View style={{ gap: spacing.sm }}>
    <ThemedText variant="headline">{title}</ThemedText>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
      {ids.map(id => <Link key={id} href={{ pathname: '/explore', params: { region: id } }} asChild>
        <LinkPressable style={{ padding: 10, backgroundColor: colors.accentSurface, borderRadius: radius.md }}>
          <ThemedText variant="subhead">{findRegion(id)!.name} ↗</ThemedText>
        </LinkPressable>
      </Link>)}
      {!ids.length && <ThemedText variant="subhead">当前动作在此栏没有单列的地图区域。</ThemedText>}
    </View>
  </View>;
}

export function EquipmentDetail({ id }: { id: string }) {
  const item = findEquipment(id);
  if (!item) return <Screen><ThemedText>找不到这项器械。</ThemedText><Link href="/equipment">返回器械知识库</Link></Screen>;
  const representative = findExercise(item.defaultExerciseId)!;
  return <Screen>
    <Stack.Screen options={{ title: item.name }} />
    <ThemedText variant="caption">{item.review?.reviewedCategory ?? equipmentTypes[item.category]} · {item.bodyParts.join('、')}</ThemedText>
    <ThemedText variant="title">{item.name}</ThemedText>
    <ThemedText variant="subhead">{item.englishName}</ThemedText>
    <Image loading="eager" source={item.imageSource} accessible accessibilityLabel={item.name + '结构示意'} contentFit="contain"
      style={{ width: '100%', height: 270, backgroundColor: '#faf8f4', borderRadius: radius.lg }} />
    <ThemedText>{item.description}</ThemedText>
    <SectionCard>
      <ThemedText variant="headline">怎样认出它</ThemedText>
      <ThemedText>{item.recognitionTips.join(' ')}</ThemedText>
      <ThemedText variant="subhead">也叫{item.aliases.join('、')}。图示为常见结构，调节件以现场机型为准。</ThemedText>
    </SectionCard>
    <SectionCard>
      <ThemedText variant="headline">适合谁使用</ThemedText>
      <ThemedText>{item.audience}</ThemedText>
      <ThemedText variant="headline">动作原理</ThemedText>
      <ThemedText>{[...new Set(item.exerciseIds.map(key => findExercise(key)!.anatomy.movement))].join('、')}。具体关节运动随所选动作变化。</ThemedText>
      <ThemedText>主要目标：{item.review?.primaryLabel}</ThemedText>
      <ThemedText variant="subhead">次要参与：{item.review?.secondaryLabel}</ThemedText>
      <MuscleLinks title="关联动作的主要目标" ids={item.primaryRegions} />
      <MuscleLinks title="次要参与肌肉" ids={item.secondaryRegions} />
      <ThemedText variant="caption">按已收录动作汇总。同一肌肉在不同动作中的作用，请看对应动作教学。</ThemedText>
    </SectionCard>
    <SectionCard>
      <ThemedText variant="headline">部件与相似器械的区别</ThemedText>
      <ThemedText>{item.review?.difference}</ThemedText>
      <ThemedText variant="headline">使用前怎样调整</ThemedText>
      <BulletList items={item.adjustmentSteps} />
      {item.attachments.length > 0 && <>
        <ThemedText variant="headline">可换附件</ThemedText>
        <ThemedText variant="subhead">仅限机身标示允许更换的接口。卸下张力，确认扣环闭合后再试拉。</ThemedText>
        <BulletList items={item.attachments.map(a => a.name + ' · ' + a.guide)} />
      </>}
      <ThemedText variant="headline">试做与安全</ThemedText>
      <ThemedText variant="subhead">以{representative.name}为例</ThemedText>
      <BulletList items={item.usageSteps} />
      <ThemedText variant="headline">常见错误</ThemedText>
      <BulletList items={representative.commonMistakes} />
      <BulletList items={item.safety} />
      <ThemedText variant="subhead">{exerciseStopNote}</ThemedText>
    </SectionCard>
    <ThemedText variant="headline">可以进行的动作 · {item.exerciseIds.length}</ThemedText>
    <ThemedText>{item.review?.supported}</ThemedText>
    {item.exerciseIds.map(exerciseId => {
      const exercise = findExercise(exerciseId)!;
      const frame = findExerciseIllustrations(exercise, item.id)?.side.move;
      return <Link key={exerciseId} href={{ pathname: '/exercise/[id]', params: { id: exerciseId, station: id } }} asChild>
        <LinkPressable accessibilityLabel={exercise.name}><SectionCard style={{ flexDirection: 'row', alignItems: 'center' }}>
          {frame && <Image loading="eager" accessible accessibilityLabel={frame.label} source={frame.source} contentFit="contain" style={{ width: 84, height: 96 }} />}
          <View style={{ flex: 1, gap: spacing.xs }}>
            <ThemedText variant="headline">{exercise.name}</ThemedText>
            <ThemedText variant="caption">{exercise.anatomy.movement} · {exercise.anatomy.primary.map(key => findRegion(key)!.name).join('、')}</ThemedText>
            <ThemedText variant="subhead">{exercise.steps.find(step => step.illustration === 'move')?.instruction ?? exercise.recognition}</ThemedText>
          </View>
        </SectionCard></LinkPressable>
      </Link>;
    })}
    {!!item.review?.sources.length && <SectionCard>
      <ThemedText variant="headline">资料来源</ThemedText>
      {item.review.sources.map(source => <Link key={source.url} href={source.url}>{source.name} ↗</Link>)}
    </SectionCard>}
    <Link dismissTo href="/equipment">返回器械知识库</Link>
  </Screen>;
}
