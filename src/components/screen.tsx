import type { PropsWithChildren } from 'react';
import { ScrollView, type ScrollViewProps } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme';

export function Screen({ children, contentContainerStyle, tabs, ...props }: PropsWithChildren<ScrollViewProps & { tabs?: boolean }>) {
  const { bottom } = useSafeAreaInsets();
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[
        {
          alignSelf: 'center',
          flexGrow: 1,
          gap: spacing.md,
          maxWidth: 720,
          padding: spacing.md,
          paddingBottom: tabs ? 94 + Math.max(12, bottom) : spacing.xxl + bottom,
          width: '100%',
        },
        contentContainerStyle,
      ]}
      {...props}
    >
      {children}
    </ScrollView>
  );
}
