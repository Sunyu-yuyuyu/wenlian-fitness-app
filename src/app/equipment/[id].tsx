import { Stack, useLocalSearchParams } from 'expo-router';

import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { findEquipment } from '@/utils/content';

export default function EquipmentDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = findEquipment(id);

  return (
    <Screen>
      <Stack.Screen options={{ title: item?.name ?? '器械' }} />
      <ThemedText variant="title">{item?.name ?? '内容暂时找不到'}</ThemedText>
      <ThemedText variant="body">
        {item ? '器械识别、调节和使用步骤将在器械库阶段补齐。' : '请返回上一页，重新选择器械。'}
      </ThemedText>
    </Screen>
  );
}
