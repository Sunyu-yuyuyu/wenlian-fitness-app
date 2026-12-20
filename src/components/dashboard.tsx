import { Pressable, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Glass } from './glass';
import { palette as p, styles as s } from '@/theme/dashboard';

export function Logo() {
  return <Svg width={28} height={20} viewBox="0 0 32 21">
    <Path fill={p.mint} d="M0 21L11 0H20L9 21ZM13 21L24 0H32L21 21Z" />
  </Svg>;
}

export function Switch<T extends string>({ options, value, change, stretch }: {
  options: readonly (readonly [T, string])[]; stretch?: boolean; value: T; change: (value: T) => void;
}) {
  return <View style={s.switch}>
    {options.map(([id, label]) => <Pressable key={id} accessibilityRole="button"
      accessibilityState={{ selected: value === id }} hitSlop={2} onPress={() => change(id)}
      style={({ pressed }) => [s.switchItem, stretch && s.column, value === id && s.selected, pressed && s.pressed]}>
      {value === id && <Glass />}
      <Text style={[s.option, value === id && s.selectedText]}>{label}</Text>
    </Pressable>)}
  </View>;
}
