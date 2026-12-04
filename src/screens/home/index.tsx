import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { ExploreScreen } from '@/screens/explore';
import { spacing } from '@/theme';

import { FeatureEntryCard } from './feature-entry-card';

export function HomeScreen() {
  const router = useRouter();
  return (
    <ExploreScreen fromHome>
      <View style={{ gap: spacing.md }}>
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
          onPress={() => router.push('/equipment')}
        />
      </View>
    </ExploreScreen>
  );
}
