import type { PropsWithChildren } from 'react';
import { ScrollView, type ScrollViewProps, useColorScheme } from 'react-native';

import { colors, spacing } from '@/theme';

export function Screen({ children, contentContainerStyle, ...props }: PropsWithChildren<ScrollViewProps>) {
  useColorScheme();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        {
          flexGrow: 1,
          gap: spacing.lg,
          padding: spacing.md,
          paddingBottom: spacing.xxl,
        },
        contentContainerStyle,
      ]}
      {...props}
    >
      {children}
    </ScrollView>
  );
}
