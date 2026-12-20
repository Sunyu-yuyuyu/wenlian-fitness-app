import Svg, { Circle, Defs, G, LinearGradient, Path, Stop } from 'react-native-svg';
import { palette as p } from '@/theme/dashboard';
import type { Profile } from '@/utils/profile';

const paths = {
  settings: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  edit: 'M15 5l4 4M4 16L17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z',
  target: 'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l5-5m0 0V4l3-3v3h3l-3 3z',
  bookmark: 'M5 5q0-2 2-2h10q2 0 2 2v16l-7-5-7 5z',
  plan: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4M17 3v4M3 10h18M9 15l2 2 4-4',
  note: 'M6 3h12q2 0 2 2v14q0 2-2 2H6q-2 0-2-2V5q0-2 2-2M8 8h8m-8 4h8m-8 4h4',
  shield: 'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM9 12l2 2 4-5',
  next: 'M9 5l7 7-7 7',
  down: 'M5 9l7 7 7-7',
  个人: 'M8 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21q0-6 8-6t8 6',
  哑铃: 'M2 10v4M5 7v10M8 5v14M8 12h8M16 5v14M19 7v10M22 10v4',
  闪电: 'M14 2L4 14h7l-1 8 10-12h-7z',
  山峰: 'M2 20l8-16 5 10 3-6 5 12zM7 10l3 2 3-2',
};

export function Icon({ name, size = 21, color = p.mint }: { name: keyof typeof paths; size?: number; color?: string }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d={paths[name]} stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>;
}

export function Avatar({ name, size = 72, active = true }: { name: Profile['avatar']; size?: number; active?: boolean }) {
  return <Svg width={size} height={size} viewBox="0 0 72 72">
    <Circle cx={36} cy={36} r={34} stroke={active ? p.mint : p.track} strokeWidth={2} fill={p.hero} />
    <Circle cx={36} cy={36} r={29} fill={p.softMint} />
    <G transform="translate(18 18) scale(1.5)">
      <Path d={paths[name]} stroke={active ? p.light : p.muted} strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} fill="none" />
    </G>
  </Svg>;
}

export function Waves() {
  return <Svg width="100%" height="100%" viewBox="0 0 220 150" preserveAspectRatio="none">
    <Defs>
      <LinearGradient id="profile-wave" x1="0%" x2="100%" y1="0%" y2="0%">
        <Stop offset="0" stopColor={p.wire} stopOpacity={0} />
        <Stop offset="1" stopColor={p.mint} stopOpacity={1} />
      </LinearGradient>
    </Defs>
    {Array.from({ length: 17 }, (_, i) =>
      <Path key={i} d={`M0 ${138-i*2} Q${92+i*3} ${152-i*4} 164 ${82-i*4} T260 ${48+i*4}`}
        fill="none" stroke="url(#profile-wave)" strokeWidth={0.8} opacity={0.76 + i * 0.012} />)}
  </Svg>;
}
