import { Stack, useLocalSearchParams } from 'expo-router';

import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { findMuscle } from '@/utils/content';

export default function MuscleDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const muscle = findMuscle(id);

  return (
    <Screen>
      <Stack.Screen options={{ title: muscle?.name ?? '训练部位' }} />
      <ThemedText variant="title">{muscle?.name ?? '内容暂时找不到'}</ThemedText>
      <ThemedText variant="body">
        {muscle?.briefDescription ?? '请返回上一页，重新选择训练部位。'}
      </ThemedText>
    </Screen>
  );
}
