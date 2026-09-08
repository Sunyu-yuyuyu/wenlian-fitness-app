import { Button, Host } from '@expo/ui';

import { colors, radius } from '@/theme';

export function NativeButton({
  label,
  onPress,
  variant = 'filled',
}: {
  label: string;
  onPress: () => void;
  variant?: 'filled' | 'outlined' | 'text';
}) {
  return (
    <Host seedColor={colors.accent} style={{ height: 52, width: '100%' }}>
      <Button
        label={label}
        onPress={onPress}
        variant={variant}
        style={{ borderRadius: radius.md, height: 52, width: '100%' }}
      />
    </Host>
  );
}
