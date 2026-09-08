import { View } from 'react-native';

import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { colors, spacing } from '@/theme';

import { BodyMap } from './body-map';

export function ExploreScreen() {
  return (
    <Screen>
      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="title">你想练哪里？</ThemedText>
        <ThemedText variant="subhead">点一下身体部位，先看适合新手的动作。</ThemedText>
      </View>

      <SectionCard>
        <BodyMap />
      </SectionCard>

      <ThemedText variant="caption" style={{ color: colors.secondaryLabel, textAlign: 'center' }}>
        Stage 1 先开放胸部，其他部位将按阶段补齐。
      </ThemedText>
    </Screen>
  );
}
