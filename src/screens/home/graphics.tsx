import { useIsFocused } from 'expo-router';
import { Image } from 'expo-image';
import Svg, { Circle, Path } from 'react-native-svg';
import { palette as p, styles as s } from '@/theme/dashboard';

const paths = {
  sets: 'M12 3l10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5',
  time: 'M9 2h6 M12 2v3 M18 7l2-2 M20 14a8 8 0 1 1-16 0 8 8 0 0 1 16 0 M12 14l3-4',
  volume: 'M2 10v4 M5 7v10 M8 5v14 M8 12h8 M16 5v14 M19 7v10 M22 10v4',
  days: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2 M7 3v4 M17 3v4 M3 10h18 M8 15l3 3 5-5',
  date: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2 M7 3v4 M17 3v4 M3 10h18',
  recent: 'M3 11a9 9 0 1 1 2 7 M3 5v6h6 M12 7v6l3 2',
  muscle: 'M9 3l-5 2-2 5 3 1 2-3 M15 3l5 2 2 5-3 1-2-3 M6 10l2 7-1 4h10l-1-4 2-7 M6 10l4 1 2-1 2 1 4-1 M12 6v11 M8 14h8',
  arrow: 'M5 19L19 5M6 5h13v13',
};

export function Icon({ name, size = 21, color = p.mint }: { name: keyof typeof paths; size?: number; color?: string }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d={paths[name]} stroke={color} strokeWidth={size > 24 ? 1.25 : 1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>;
}

export function More() {
  return <Svg width={24} height={24} viewBox="0 0 24 24">
    {[5, 12, 19].map(cx => <Circle key={cx} cx={cx} cy={12} r={1.8} fill={p.light} />)}
  </Svg>;
}

export function Dumbbell() {
  const focused = useIsFocused();
  if (!focused) return null;
  return <Image accessible={false} style={s.photo} source={require('../../../assets/images/mint-dumbbell.jpg')} />;
}
