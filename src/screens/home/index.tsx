import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { spacing } from '@/theme';

import { FeatureEntryCard } from './feature-entry-card';

export function HomeScreen() {
  const router = useRouter();

  return (
    <Screen>
      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="title">今天需要我怎么陪你？</ThemedText>
        <ThemedText variant="subhead">不用先把一切学会。我们只看你现在最需要的一步。</ThemedText>
      </View>

      <View style={{ gap: spacing.md }}>
        <FeatureEntryCard
          title="我想练一个部位"
          description="从肌肉图开始，找到适合新手的动作。"
          icon={{ ios: 'figure.strengthtraining.traditional', android: 'accessibility', web: 'accessibility' }}
          onPress={() => router.push('/explore')}
        />
        <FeatureEntryCard
          title="第一次来健身房"
          description="今天只认识三台机器，一台一台来。"
          icon={{ ios: 'figure.walk', android: 'directions_walk', web: 'directions_walk' }}
          disabled
        />
        <FeatureEntryCard
          title="我面前有一台不会用的机器"
          description="通过器械图片和名称找到使用方法。"
          icon={{ ios: 'dumbbell.fill', android: 'fitness_center', web: 'fitness_center' }}
          disabled
        />
      </View>
    </Screen>
  );
}
