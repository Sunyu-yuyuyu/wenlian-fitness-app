import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { colors, radius, spacing } from '@/theme';

export function StagePlaceholder({
  title,
  description,
  stage,
  children,
}: {
  title: string;
  description: string;
  stage: string;
  children?: ReactNode;
}) {
  return (
    <Screen>
      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="caption" style={{ color: colors.accent }}>
          {stage}
        </ThemedText>
        <ThemedText variant="title">{title}</ThemedText>
        <ThemedText variant="body" style={{ color: colors.secondaryLabel }}>
          {description}
        </ThemedText>
      </View>

      {children}
      <View
        style={{
          backgroundColor: colors.card,
          borderColor: colors.separator,
          borderCurve: 'continuous',
          borderRadius: radius.lg,
          borderWidth: 1,
          gap: spacing.sm,
          padding: spacing.lg,
        }}
      >
        <ThemedText variant="headline">当前状态</ThemedText>
        <ThemedText variant="subhead">页面骨架已就绪，功能将按产品计划逐阶段完成。</ThemedText>
      </View>
    </Screen>
  );
}
