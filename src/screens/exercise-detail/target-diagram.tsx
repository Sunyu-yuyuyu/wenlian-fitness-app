import { View } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';

import { findRegion, regions, type RegionId } from '@/data/anatomy/regions';
import { bodyHalf, head, localViewBoxes, musclePaths } from '@/screens/explore/anatomy-paths';
import { palette as p } from '@/theme/dashboard';
import { ui } from '@/theme/exercise';

// 复用探索页的局部视野，只标出当前视角、当前层次可见的主要目标。
export function TargetDiagram({ primary, emphasis }: { primary: readonly RegionId[]; emphasis: readonly RegionId[] }) {
  const focus = findRegion(emphasis[0] ?? primary[0]);
  if (!focus) return null;
  const [x, y, width, height] = localViewBoxes[focus.group].split(' ').map(Number);
  const size = Math.max(width, height) * 1.13;
  const cx = x + width / 2;
  const cy = y + height / 2;
  const surface = regions.filter(r => r.side === focus.side && r.layer === '表层');
  const targets = regions.filter(r => r.side === focus.side && r.layer === focus.layer && primary.includes(r.id));
  return <View style={ui.diagram} pointerEvents="none" accessible accessibilityRole="image"
    accessibilityLabel={'主要目标示意，' + targets.map(t => t.name).join('、')}>
    <Svg width="100%" height="100%" viewBox={`${cx-size/2} ${cy-size/2} ${size} ${size}`}>
      <G stroke={p.wire} strokeWidth={0.75} opacity={0.28} fill="none">
        {[-2, -1, 0, 1, 2].map(i =>
          <Path key={i} d={`M${cx+i*size/6} ${cy-size/2}v${size}M${cx-size/2} ${cy+i*size/6}h${size}`} />)}
        <Circle cx={cx} cy={cy} r={size * 0.44} strokeDasharray="4 4" />
      </G>
      <Path d={head} fill="#34404C" stroke={p.history} />
      {[false, true].map(mirror => <G key={String(mirror)} transform={mirror ? 'translate(300 0) scale(-1 1)' : undefined}>
        <Path d={bodyHalf} fill="#34404C" stroke={p.history} />
        {surface.map(r => <Path key={r.id} d={musclePaths[r.id]} fill={p.history} stroke={p.background} strokeWidth={0.75} />)}
        {targets.map(r => <Path key={'target-' + r.id} d={musclePaths[r.id]}
          fill={!emphasis.length || emphasis.includes(r.id) ? p.mint : p.wire}
          stroke={p.hero} strokeWidth={1} />)}
      </G>)}
    </Svg>
  </View>;
}
