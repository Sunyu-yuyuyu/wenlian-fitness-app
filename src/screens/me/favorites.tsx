import { Stack, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { ExerciseThumb } from '@/components/exercise-thumb';
import { Screen } from '@/components/screen';
import { byLearningLevel } from '@/data/learning-guidance';
import { palette as p, styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/me';
import { findExercise, findMuscle } from '@/utils/content';
import { difficultyLabels } from '@/utils/exercise-dose';
import { useProfile } from '@/utils/profile';
import { useFavorites } from '@/utils/training-plan';
import { Icon } from './graphics';

export default function FavoritesScreen() {
  const router = useRouter();
  const { ids, change, error } = useFavorites();
  const { profile } = useProfile();
  const items = ids?.map(id => findExercise(id)!).reverse() ?? [];
  if (profile?.order === 'level') items.sort(byLearningLevel);

  return <Screen style={s.page} contentContainerStyle={s.stack}>
    <Stack.Screen options={{ title: '收藏的动作' }} />
    {!!error && <Text accessibilityLiveRegion="polite" style={ui.warning}>{error}</Text>}
    {ids && (items.length ? <>
      <View style={s.split}>
        <Text style={s.title}>{items.length} 个动作</Text>
        <Pressable accessibilityRole="button" onPress={() => router.push('/profile?section=settings')} style={[s.row, s.link]}>
          <Icon name="settings" size={16} />
          <Text style={[s.option, s.accent]}>{profile?.order === 'level' ? '从易到难' : '最近收藏'}</Text>
        </Pressable>
      </View>
      <View style={s.stack}>
        {items.map(exercise => <View key={exercise.id} style={[s.panel, { gap: 0, paddingBottom: 6 }]}>
          <Pressable accessibilityRole="button" onPress={() => router.push({
            pathname: '/exercise/[id]', params: { id: exercise.id, from: 'favorites' },
          })} style={({ pressed }) => [s.row, s.link, pressed && s.pressed]}>
            <View style={[s.column, ui.group]}>
              <Text style={ui.entry}>{exercise.name}</Text>
              <Text style={s.sub}>{[findMuscle(exercise.primaryMuscles[0])?.name, difficultyLabels[exercise.difficulty]].filter(Boolean).join(' · ')}</Text>
            </View>
            <ExerciseThumb exercise={exercise} size={108} />
            <Icon name="next" size={16} color={p.faint} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel={'取消收藏' + exercise.name} onPress={() => change(exercise.id, false)}
            style={({ pressed }) => [s.link, pressed && s.pressed]}>
            <View style={s.row}><Icon name="bookmark" size={17} /><Text style={[s.sub, s.accent]}>取消收藏</Text></View>
          </Pressable>
        </View>)}
      </View>
    </> : <View style={[s.hero, s.empty]}>
      <Icon name="bookmark" size={32} />
      <Text style={s.heroTitle}>还没有收藏动作</Text>
      <Text style={s.hint}>打开动作详情，点「收藏动作」就能在这里找到它。</Text>
    </View>)}
    <Pressable accessibilityRole="button" onPress={() => router.push('/equipment?focus=search')}
      style={({ pressed }) => [ui.primary, pressed && s.pressed]}>
      <Text style={ui.primaryText}>搜索动作</Text>
    </Pressable>
  </Screen>;
}
