import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { useQueryReady } from '@/utils/use-query-ready';
import { BulletList } from '@/components/bullet-list';
import { ExerciseAnglePicker } from '@/components/exercise-angle-picker';
import { ExerciseCautions, exerciseStopNote } from '@/components/exercise-cautions';
import { ExerciseFigure } from '@/components/exercise-figure';
import { ExerciseButton, ExerciseIcon, ExercisePage } from '@/components/exercise-page';
import { styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/exercise';
import { findExerciseIllustrations, type ExerciseAngle } from '@/data/exercise-illustrations';
import { exerciseForStation } from '@/data/reviewed/attachment-variant';
import { firstChecks, learningNote } from '@/data/learning-guidance';
import { findRegion } from '@/data/anatomy/regions';
import { findEquipment, findExercise } from '@/utils/content';

export function ExerciseLearningScreen({
  exerciseId,
  initialAngle,
}: {
  exerciseId: string;
  initialAngle?: ExerciseAngle;
}) {
  const router = useRouter();
  const { region, from, station: source } = useLocalSearchParams();
  const base = findExercise(exerciseId);
  const ready = useQueryReady();
  const station = ready && typeof source === 'string' && base?.equipmentIds.includes(source) ? source : undefined;
  const equipment = typeof station === 'string' ? findEquipment(station) : undefined;
  const origin = findRegion(region);
  const [stepIndex, setStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [selectedAngle, setAngle] = useState<ExerciseAngle>();
  const exercise = exerciseForStation(base, station);

  if (!exercise || exercise.steps.length === 0) return <ExercisePage title="开始学习" fallback="/explore">{() => <>
    <Text style={s.title}>这个动作还没准备好</Text>
    <ExerciseButton label="返回人体图" onPress={() => router.dismissTo('/explore')} />
  </>}</ExercisePage>;

  const note = learningNote(exercise);
  const detail = { pathname: '/exercise/[id]', params: { id: exercise.id, ...(station && { station }),
    ...(origin && { region: origin.id }), ...(typeof from === 'string' && { from }) } } as const;
  if (isComplete) {
    return <ExercisePage title="学习完成" fallback={detail} stepKey="complete">{() =>
      <View style={ui.complete}>
        <View style={s.hero}>
          <View style={ui.badge}><ExerciseIcon name="check" size={34} /></View>
          <Text style={[s.title, ui.center]}>已看完{exercise.name}的步骤</Text>
          <Text style={ui.body}>{note ?? '看完后先确认起点、回程和停下的方法。还不确定时，请工作人员示范。'}</Text>
        </View>
        <ExerciseButton
          label={equipment ? '回到' + equipment.name : from === 'favorites' ? '回到收藏的动作' : from === 'workout' ? '回到我的训练计划' : origin ? `回到${origin.name}动作列表` : from === 'home' ? '回到首页' : from === 'search' ? '回到搜索' : '回到部位动作列表'}
          onPress={() => router.dismissTo(equipment ? { pathname: '/equipment/[id]', params: { id: equipment.id } } : from === 'favorites' ? '/favorites' : from === 'workout' ? '/workout' : origin ? { pathname: from === 'home' ? '/' : '/explore', params: { region: origin.id } } : from === 'home' ? '/' : from === 'search' ? '/equipment' : {
              pathname: '/muscle/[id]', params: { id: exercise.primaryMuscles[0] },
            })}
        />
        <ExerciseButton label="再看一次" secondary onPress={() => {
          setStepIndex(0);
          setIsComplete(false);
        }} />
      </View>}
    </ExercisePage>;
  }

  const step = exercise.steps[stepIndex];
  const gallery = findExerciseIllustrations(exercise, station);
  // 手动选择视角之前，根据姿势展示对应示范。
  const angle = selectedAngle ?? (ready ? initialAngle : undefined) ?? (gallery?.compareSideStartAndRearMove && step.illustration === 'move' ? 'rear' : 'side');
  const illustrations = gallery?.[angle] ?? gallery?.side;
  const illustration = step.illustration && illustrations?.[step.illustration];
  const isLastStep = stepIndex === exercise.steps.length - 1;

  const first = stepIndex === 0;
  const picture = gallery && illustrations && illustration && <View style={ui.group}>
    <ExerciseAnglePicker gallery={gallery} value={angle} onChange={setAngle} />
    <ExerciseFigure studio={step.illustration !== 'setup'} description={exercise.name + illustrations.view} illustration={illustration}
      hideCaption={illustration.label === step.instruction} />
  </View>;
  const instructions = <View style={ui.hero}>
    {first && <Text style={s.heroTitle}>先看完再试做，动作中不用翻页</Text>}
    {first && note && <ExerciseCautions items={[note]} />}
    <Text style={ui.step} selectable>{step.instruction}</Text>
    {first && <View style={[ui.rule, ui.group]}>
      <Text style={ui.secondary}>{exercise.recognition}</Text>
      {exercise.review && exercise.review.start !== step.instruction &&
        <Text style={ui.body}>起始姿势 · {exercise.review.start}</Text>}
      {equipment?.review && equipment.review.reviewId !== exercise.review?.reviewId &&
        <Text style={ui.body}>{equipment.name}：{equipment.review.guide}</Text>}
    </View>}
    {step.illustration === 'move' && <Text style={ui.body}>{exercise.breathing}</Text>}
    {step.caution && <ExerciseCautions items={[step.caution]} />}
  </View>;
  const controls = <>
    {first && <View style={s.panel}>
      <Text style={s.title}>先用能控制的难度</Text>
      {firstChecks[exercise.id] && <Text style={ui.body}>{firstChecks[exercise.id]}</Text>}
      <BulletList dashboard items={exercise.weightGuide} />
    </View>}
    <View style={ui.actions}>
      {!first && <View style={s.column}>
        <ExerciseButton label="上一步" secondary onPress={() => setStepIndex(current => Math.max(0, current - 1))} />
      </View>}
      <View style={s.column}>
        <ExerciseButton label={isLastStep ? '完成学习' : '下一步'} onPress={() => {
          if (isLastStep) setIsComplete(true);
          else setStepIndex(current => Math.min(current + 1, exercise.steps.length - 1));
        }} />
      </View>
    </View>
    <Text style={ui.stop} selectable>{exerciseStopNote}</Text>
  </>;

  return <ExercisePage title={exercise.name} fallback={detail} stepKey={stepIndex}
    right={<Text style={[s.option, s.accent]} accessibilityLiveRegion="polite">第 {stepIndex + 1} / {exercise.steps.length} 步</Text>}>
    {wide => <>
      <View style={ui.progress} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {exercise.steps.map((_, index) => <View key={index} style={[ui.segment, index <= stepIndex && s.bright]} />)}
      </View>
      {wide && picture ? <View style={[s.pair, ui.columns]}>
        <View style={[s.column, s.stack]}>{instructions}{controls}</View>
        <View style={s.column}>{picture}</View>
      </View> : <View style={ui.complete}>{picture}{instructions}{controls}</View>}
    </>}
  </ExercisePage>;
}
