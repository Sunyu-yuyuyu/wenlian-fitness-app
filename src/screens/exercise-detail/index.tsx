import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useQueryReady } from '@/utils/use-query-ready';
import { BulletList } from '@/components/bullet-list';
import { ExerciseAnglePicker } from '@/components/exercise-angle-picker';
import { ExerciseCautions, exerciseStopNote } from '@/components/exercise-cautions';
import { ExerciseFigure } from '@/components/exercise-figure';
import { ExerciseButton, ExerciseHeading, ExerciseIcon, ExercisePage } from '@/components/exercise-page';
import { Glass } from '@/components/glass';
import { PlanEditor } from '@/components/plan-editor';
import { findRegion } from '@/data/anatomy/regions';
import { findExerciseIllustrations, type ExerciseAngle } from '@/data/exercise-illustrations';
import { byLearningLevel, easierStarts, learningNote, levelOrder } from '@/data/learning-guidance';
import { exerciseForStation } from '@/data/reviewed/attachment-variant';
import { styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/exercise';
import { findEquipment, findExercise } from '@/utils/content';
import { planDose, useFavorites, useTrainingPlan } from '@/utils/training-plan';

import { ExerciseOverview, regionNames } from './overview';

export function ExerciseDetailScreen({ exerciseId }: { exerciseId: string }) {
  const router = useRouter();
  const plan = useTrainingPlan();
  const [editing, setEditing] = useState(false);
  const entry = plan.items?.find(item => item.id === exerciseId);
  const favorites = useFavorites();
  const saved = favorites.ids?.includes(exerciseId);
  const { region, from, station: source } = useLocalSearchParams();
  const base = findExercise(exerciseId);
  const ready = useQueryReady();
  const station = ready && typeof source === 'string' && base?.equipmentIds.includes(source) ? source : undefined;
  const origin = findRegion(region);
  const [isKnowledgeOpen, setIsKnowledgeOpen] = useState(false);
  const [selectedAngle, setAngle] = useState<ExerciseAngle>();
  const exercise = exerciseForStation(base, station);

  if (!exercise) return <ExercisePage title="动作" fallback="/explore">{() => <>
    <Text style={s.title}>内容暂时找不到</Text>
    <ExerciseButton label="返回人体图" onPress={() => router.dismissTo('/explore')} />
  </>}</ExercisePage>;

  const originParams = origin ? { region: origin.id, ...(from === 'home' && { from }) } : {};
  const entryParams = typeof station === 'string' && findEquipment(station) ? { station } :
    from === 'workout' || from === 'favorites' || from === 'search' || (from === 'home' && !origin) ? { from } : originParams;
  const equipmentItems = exercise.equipmentIds.map(findEquipment).filter((item) => item !== undefined);
  const usesMachine = equipmentItems.some(({ category }) => category === 'machine' || category === 'cable');
  const cautions = exercise.steps.flatMap((step) => step.caution ? [step.caution] : []);
  const note = learningNote(exercise);
  const easier = findExercise(easierStarts[exercise.id]);
  const alternatives = exercise.alternativeExerciseIds.map(findExercise)
    .filter(item => item !== undefined)
    .filter(item => item.id !== easier?.id &&
      levelOrder[item.difficulty] <= levelOrder[exercise.difficulty] &&
      item.anatomy.primary.some(id => exercise.anatomy.primary.includes(id)) &&
      (!station || !item.equipmentIds.includes(station)))
    .sort(byLearningLevel);
  const gallery = findExerciseIllustrations(exercise, station);
  const angle = selectedAngle ?? 'side';
  const illustrations = gallery?.[angle] ?? gallery?.side;
  const compareViews = gallery?.compareSideStartAndRearMove;

  const intro = <View style={ui.hero}>
    <ExerciseOverview exercise={exercise} preview={illustrations &&
      <ExerciseFigure studio hideCaption description={exercise.name + illustrations.view} illustration={illustrations.start} />} />
    {(note || easier) && <View style={ui.group}>
      {note && <ExerciseCautions items={[note]} />}
      {easier && <Link style={ui.link} href={{ pathname: '/exercise/[id]', params: { id: easier.id } }} push>
        想从基础练起？先看{easier.name} →
      </Link>}
    </View>}
    <View style={ui.group}>
      <ExerciseButton label="开始学习" icon="play" onPress={() => router.push({
        pathname: '/exercise/[id]/learn',
        params: {
          id: exercise.id,
          ...entryParams,
          ...(selectedAngle && (compareViews || selectedAngle === 'rear') ? { angle: selectedAngle } : {}),
        },
      })} />
      {plan.items && <ExerciseButton label={entry ? '编辑计划 · ' + planDose(entry) : '加入训练计划'}
        secondary icon={entry ? undefined : 'add'} onPress={() => setEditing(true)} />}
      {entry && <Link style={[ui.link, ui.center]} href="/workout">查看我的训练计划 →</Link>}
    </View>
    {!!plan.error && <Text style={ui.warning}>{plan.error}</Text>}
  </View>;

  const demo = gallery && illustrations && <View style={s.panel}>
    <View style={s.split}>
      <ExerciseHeading title="动作怎么做" />
      <Text style={s.sub}>点图放大</Text>
    </View>
    <ExerciseAnglePicker gallery={gallery} value={angle} onChange={setAngle} />
    <View style={ui.pair}>
      {(['start', 'move'] as const).map(phase => {
        const start = phase === 'start';
        const view = compareViews && gallery.rear ? (start ? gallery.side : gallery.rear) : illustrations;
        return <View key={phase} style={[s.column, ui.group]}>
          <Text style={[s.sub, s.accent]}>{start ? '01  起始姿势' : '02  动作过程'}</Text>
          <ExerciseFigure compact description={exercise.name + view.view} illustration={view[phase]}
            selected={compareViews && view === illustrations} />
        </View>;
      })}
    </View>
  </View>;

  const safety = <View style={s.panel}>
    <Text style={s.title}>开始前先看这几点</Text>
    <ExerciseCautions items={cautions} />
    <Text style={ui.stop} selectable>{exerciseStopNote}</Text>
  </View>;

  const setup = <View style={s.panel}>
    <Text style={s.title}>{exercise.equipmentIds.length ? '器械或用品怎么认' : '练习环境'}</Text>
    <Text style={ui.body} selectable>{exercise.recognition}</Text>
    {illustrations && <ExerciseFigure description={exercise.name + illustrations.view} illustration={illustrations.setup} />}
    {usesMachine && <Text style={s.sub}>示意图以一种常见机型为例，调节件位置以机身标示为准。</Text>}
    {!!equipmentItems.length && <View style={ui.rule}>
      {equipmentItems.map(item => <Link style={ui.link} key={item.id}
        href={{ pathname: '/equipment/[id]', params: { id: item.id } }}>查看{item.name}的调节方法 →</Link>)}
    </View>}
  </View>;

  const review = <View style={s.panel}>
    <ExerciseHeading title="动作自查" />
    <BulletList dashboard items={exercise.commonMistakes} />
    <View style={[ui.rule, ui.group]}>
      <Text style={s.heroTitle}>对照正确做法</Text>
      <Text style={ui.body}>{exercise.correction}</Text>
      <Text style={ui.secondary}>{exercise.breathing}</Text>
    </View>
  </View>;

  const more = <View style={s.stack}>
    {alternatives.length > 0 && <View style={s.panel}>
      <Text style={s.title}>同部位的其他练习</Text>
      <Text style={ui.secondary}>训练侧重和器械可能不同。选一个你能控制的动作即可。</Text>
      <View style={ui.rule}>
        {alternatives.map(item => <Link key={item.id} style={ui.link}
          href={{ pathname: '/exercise/[id]', params: { id: item.id } }} push>{item.name} →</Link>)}
      </View>
    </View>}
    <View style={s.panel}>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: isKnowledgeOpen }}
        onPress={() => setIsKnowledgeOpen(v => !v)} style={({ pressed }) => [s.split, s.link, pressed && s.pressed]}>
        <Text style={ui.fact}>深入了解（可选）</Text>
        <ExerciseIcon name={isKnowledgeOpen ? 'up' : 'down'} />
      </Pressable>
      {isKnowledgeOpen && <>
        <Text style={ui.secondary}>{[
          exercise.anatomy.movement,
          exercise.review?.primaryLabel ?? ('主要目标为' + regionNames(exercise.anatomy.primary)),
          exercise.anatomy.secondary.length ? '次要参与包括' + regionNames(exercise.anatomy.secondary) : '',
        ].filter(Boolean).join('。') + '。'}</Text>
        {exercise.deepKnowledge.map(({ title, body }) => <View key={title} style={ui.group}>
          <Text style={s.heroTitle}>{title}</Text>
          <Text style={ui.body}>{body}</Text>
        </View>)}
        <View style={ui.rule}>
          <Text style={s.sub}>动作与器械参考资料</Text>
          {exercise.sources.map(source =>
            <Link style={ui.link} key={source.url} href={source.url}>{source.name} ↗</Link>)}
        </View>
      </>}
    </View>
  </View>;

  return <ExercisePage title={exercise.name} fallback={origin ? { pathname: '/explore', params: { region: origin.id } } : '/explore'}
    right={favorites.ids && <Pressable accessibilityRole="button" accessibilityLabel={saved ? '取消收藏' : '收藏动作'} accessibilityState={{ selected: saved }}
      onPress={() => favorites.change(exerciseId, !saved)}
      style={({ pressed }) => [s.more, pressed && s.pressed]}>
      <Glass /><ExerciseIcon name="bookmark" color={saved ? undefined : 'white'} filled={saved} />
    </Pressable>}>
    {wide => <>
      <ExerciseHeading large title={exercise.name} />
      {!!favorites.error && <Text style={ui.warning}>{favorites.error}</Text>}
      {wide ? <View style={[s.pair, ui.columns]}>
        <View style={[s.column, s.stack]}>{intro}{safety}{review}{more}</View>
        <View style={[s.column, s.stack]}>{demo}{setup}</View>
      </View> : <>{intro}{demo}{safety}{setup}{review}{more}</>}
      {editing && <PlanEditor exercise={exercise} entry={entry} save={plan.save} close={() => setEditing(false)}
        onSaved={() => {
          if (origin) router.dismissTo({ pathname: '/explore', params: { region: origin.id } });
          else if (from === 'workout') router.dismissTo('/workout');
        }} />}
    </>}
  </ExercisePage>;
}
