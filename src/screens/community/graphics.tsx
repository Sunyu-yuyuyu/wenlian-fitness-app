import Svg, { Path } from 'react-native-svg';
import { palette as p } from '@/theme/dashboard';

const shapes = {
  heart: 'M12 21 3.7 13C-2 7 6 0 12 6 18 0 26 7 20.3 13Z',
  comment: 'M21 11.5a9 8.5 0 0 1-12.7 7.7L3 21l1.5-5A9 8.5 0 1 1 21 11.5Z M8 10h8 M8 14h5',
  share: 'M12 15V2m-5 5 5-5 5 5 M6 10H4v11h16V10h-2',
  write: 'M15 5l4 4M4 20l5-1L21 7a2.8 2.8 0 0 0-4-4L5 15Z M14 20h7',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  device: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM11 18h2',
};

export function Mark({ name, color = p.muted, filled }: {
  name: keyof typeof shapes; color?: string; filled?: boolean;
}) {
  return <Svg width={18} height={18} viewBox="0 0 24 24">
    <Path d={shapes[name]} stroke={color} strokeWidth={1.7} strokeLinejoin="round" strokeLinecap="round"
      fill={filled ? color : 'none'} />
  </Svg>;
}
