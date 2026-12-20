import { Stack, useRouter, type Href } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { Glass } from '@/components/glass';
import { Screen } from '@/components/screen';
import { spacing } from '@/theme';
import { palette as p, styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/exercise';

const paths = {
  back: 'M15 5l-7 7 7 7',
  bookmark: 'M5 5q0-2 2-2h10q2 0 2 2v16l-7-5-7 5z',
  play: 'M6 4l14 8-14 8z',
  add: 'M12 4v16M4 12h16',
  down: 'M5 9l7 7 7-7',
  up: 'M5 15l7-7 7 7',
  enlarge: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  check: 'M4 12l5 5L20 6',
  warning: 'M10 4q2-3 4 0l8 14q1 3-2 3H4q-3 0-2-3zM12 9v5m0 3v.1',
};

export function ExerciseIcon({ name, size = 19, color = p.mint, filled }: {
  name: keyof typeof paths; size?: number; color?: string; filled?: boolean;
}) {
  return <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d={paths[name]} stroke={color} fill={filled ? color : 'none'} strokeWidth={1.9}
      strokeLinecap="round" strokeLinejoin="round" />
  </Svg>;
}

export function ExercisePage({ title, fallback, right, children, stepKey }: {
  title: string; fallback: Href; right?: ReactNode; children: (wide: boolean) => ReactNode; stepKey?: string | number;
}) {
  const router = useRouter();
  const { top, bottom } = useSafeAreaInsets();
  const [wide, setWide] = useState(false);
  return <View style={[ui.page, { paddingTop: top + spacing.sm }]}
    onLayout={event => setWide(event.nativeEvent.layout.width >= 820)}>
    <Stack.Screen options={{ headerShown: false, title }} />
    <View style={[s.split, ui.nav, wide && ui.wide]}>
      <Pressable accessibilityRole="button" accessibilityLabel="返回"
        onPress={() => router.canGoBack() ? router.back() : router.replace(fallback)}
        style={({ pressed }) => [s.more, pressed && s.pressed]}>
        <Glass /><ExerciseIcon name="back" size={24} color={p.light} />
      </Pressable>
      {typeof stepKey === 'number' && <Text accessibilityRole="header" style={[s.heroTitle, s.column, ui.center]}>{title}</Text>}
      {right}
    </View>
    <Screen key={stepKey} style={s.page} contentInsetAdjustmentBehavior="never"
      contentContainerStyle={[s.content, wide && ui.wide, { paddingBottom: bottom + spacing.xxl }]}>
      {children(wide)}
    </Screen>
  </View>;
}

export function ExerciseHeading({ title, large }: { title: string; large?: boolean }) {
  return <View>
    <Text accessibilityRole="header" style={large ? s.heading : s.title}>{title}</Text>
  </View>;
}

export function ExerciseButton({ label, onPress, secondary, icon }: {
  label: string; onPress: () => void; secondary?: boolean; icon?: 'add' | 'play';
}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
    style={({ pressed }) => [ui.button, secondary && ui.outline, pressed && s.pressed]}>
    {icon && <ExerciseIcon name={icon} size={17} filled={icon === 'play'} color={secondary ? p.mint : p.ink} />}
    <Text style={[ui.buttonText, secondary && ui.outlineText]}>{label}</Text>
  </Pressable>;
}
