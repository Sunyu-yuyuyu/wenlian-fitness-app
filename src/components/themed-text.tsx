import { Text, type TextProps } from 'react-native';

import { typography } from '@/theme';

export type TextVariant = keyof typeof typography;

export function ThemedText({
  variant = 'body',
  selectable = true,
  style,
  ...props
}: TextProps & { variant?: TextVariant }) {
  return <Text selectable={selectable} style={[typography[variant], style]} {...props} />;
}
