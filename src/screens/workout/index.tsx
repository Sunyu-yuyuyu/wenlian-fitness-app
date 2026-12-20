import { Link, Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExerciseThumb } from '@/components/exercise-thumb';
import { Glass } from '@/components/glass';
import { ExerciseIcon } from '@/components/exercise-page';
import { PlanEditor } from '@/components/plan-editor';
import { Screen } from '@/components/screen';
import { Muscles } from '@/screens/home/analysis-cards';
import { Dumbbell, Icon } from '@/screens/home/graphics';
import { spacing } from '@/theme';
import { styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/workout';
import { findExercise, findMuscle } from '@/utils/content';
import { difficultyLabels } from '@/utils/exercise-dose';
import { summarizePlan, useTrainingPlan, type PlanEntry } from '@/utils/training-plan';

export default function WorkoutScreen() {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const [wide, setWide] = useState(false);
  const [editing, setEditing] = useState<PlanEntry>();
  const [removing, setRemoving] = useState('');
  const { items, save, remove, error, retry } = useTrainingPlan();
  const summary = summarizePlan(items ?? []);
  const add = () => router.navigate('/explore');

  return <Screen style={s.page} contentInsetAdjustmentBehavior="never"
    contentContainerStyle={[s.content, { paddingTop: top + spacing.sm }, wide && { paddingHorizontal: spacing.xl }]}
    onLayout={event => setWide(event.nativeEvent.layout.width >= 840)}>
    <Stack.Screen options={{ headerShown: false, title: '我的训练计划' }} />
    <View style={s.split}>
      <Pressable accessibilityRole="button" accessibilityLabel="← 返回" onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
        style={({ pressed }) => [s.more, pressed && s.pressed]}>
        <Glass /><ExerciseIcon name="back" size={24} color="white" />
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="添加动作" onPress={add}
        style={({ pressed }) => [s.more, pressed && s.pressed]}>
        <Glass /><ExerciseIcon name="add" size={22} color="white" />
      </Pressable>
    </View>
    <View>
      <Text accessibilityRole="header" style={s.heading}>我的训练计划</Text>
    </View>
    {!!error && <Pressable accessibilityRole="button" onPress={retry} style={s.link}>
      <Text style={ui.warning}>{error}</Text>
    </Pressable>}
    {items && <View style={wide ? [s.pair, ui.columns] : s.stack}>
      <View style={[s.stack, wide && s.column]}>
        <View style={s.hero}>
          <Dumbbell />
          <View style={s.heroTop}>
            <Text style={s.heroTitle}>计划总组数</Text>
            <Text style={[s.score, s.summary]} adjustsFontSizeToFit numberOfLines={1}>{summary.sets} <Text style={s.heroTitle}>组</Text></Text>
            <Text style={[s.sub, s.summary]}>{items.length} 个动作 · {summary.groups.length} 个肌群</Text>
          </View>
          {!!summary.missing && <Text style={s.sub}>{summary.missing} 个动作待设置，暂未计入组数和肌群。</Text>}
        </View>
        {wide && !!summary.sets && <Muscles wide={false} planGroups={summary.groups} />}
      </View>
      <View style={[s.stack, wide && s.column]}>
        <View style={s.panel}>
          <View style={s.split}>
            <Text style={s.title}>动作清单</Text>
            <Link href="/equipment" style={[s.option, s.accent]}>按器械添加 ↗</Link>
          </View>
          {!items.length && <View style={s.empty}>
            <Icon name="sets" size={36} />
            <Text style={s.hint}>从器械或肌肉地图选择动作，设置重量和组数后加入计划。</Text>
          </View>}
          {items.map((item) => {
            const exercise = findExercise(item.id)!;
            const muscle = findMuscle(exercise.primaryMuscles[0]);
            return <View key={item.id} style={ui.line}>
              <View style={s.row}>
                <ExerciseThumb exercise={exercise} size={54} />
                <View style={[s.column, ui.group]}>
                  <Link href={{ pathname: '/exercise/[id]', params: { id: item.id, from: 'workout' } }}
                    style={s.heroTitle}>{exercise.name} →</Link>
                  <Text style={s.sub}>{[muscle?.name, difficultyLabels[exercise.difficulty]].filter(Boolean).join(' · ')}</Text>
                </View>
              </View>
              <View style={s.split}>
                {item.sets === null ? <Text style={s.label}>重量和组数待设置</Text> :
                  <Text style={ui.counter}>{item.sets} 组 · {item.kg} kg</Text>}
                {removing === item.id ? <View style={s.row}>
                  <Pressable accessibilityRole="button" onPress={() => setRemoving('')} style={s.link}>
                    <Text style={s.label}>取消</Text>
                  </Pressable>
                  <Pressable accessibilityRole="button" onPress={async () => {
                    if (await remove(item.id)) setRemoving('');
                  }} style={s.link}><Text style={ui.warning}>确认移除</Text></Pressable>
                </View> : <View style={s.row}>
                  <Pressable accessibilityRole="button" accessibilityLabel={'编辑' + exercise.name}
                    onPress={() => { setRemoving(''); setEditing(item); }} style={ui.action}>
                    <Text style={[s.option, s.accent]}>{item.sets === null ? '设置' : '编辑'}</Text>
                  </Pressable>
                  <Pressable accessibilityRole="button" accessibilityLabel={'移除' + exercise.name}
                    onPress={() => setRemoving(item.id)} style={s.link}><Text style={s.label}>移除</Text></Pressable>
                </View>}
              </View>
            </View>;
          })}
        </View>
        <Pressable accessibilityRole="button" onPress={add} style={({ pressed }) => [ui.primary, pressed && s.pressed]}>
          <Text style={ui.actionText}>＋ 从探索添加动作</Text>
        </Pressable>
        {!wide && !!summary.sets && <Muscles wide={false} planGroups={summary.groups} />}
        <Text style={s.hint}>计划保存在本机。训练后到「我的」打卡，记录训练天数。</Text>
      </View>
    </View>}
    {editing && <PlanEditor exercise={findExercise(editing.id)!} entry={editing} save={save} close={() => setEditing(undefined)} />}
  </Screen>;
}
