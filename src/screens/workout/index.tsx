import { Link, useRouter } from 'expo-router';

import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { NativeButton } from '@/components/native-button';
import { ThemedText } from '@/components/themed-text';
import { findExercise } from '@/utils/content';
import { formatExerciseDose } from '@/utils/exercise-dose';
import { useTrainingPlan } from '@/utils/training-plan';

export default function WorkoutScreen() {
  const router = useRouter();
  const { ids, change, error } = useTrainingPlan();
  return <Screen>
    <ThemedText variant="title">我的训练计划</ThemedText>
    {!!error && <ThemedText>{error}</ThemedText>}
    {ids?.length === 0 && <ThemedText>从器械或肌肉地图选择动作，在动作详情点「加入训练计划」。计划保存在这台设备上。</ThemedText>}
    {ids?.map(id => {
      const exercise = findExercise(id)!;
      return <SectionCard key={id}>
        <Link href={{ pathname: '/exercise/[id]', params: { id, from: 'workout' } }}><ThemedText variant="headline">{exercise.name} →</ThemedText></Link>
        <ThemedText>{formatExerciseDose(exercise)}</ThemedText>
        <NativeButton variant="text" label={'移除' + exercise.name} onPress={() => change(id, false)} />
      </SectionCard>;
    })}
    <Link href="/equipment">按器械选择训练动作 →</Link>
    <NativeButton label="按肌肉选择训练动作" onPress={() => router.navigate('/explore')} />
  </Screen>;
}
