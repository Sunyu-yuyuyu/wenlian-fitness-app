import { useRef, useState } from 'react';
import { Platform, View, type PointerEvent } from 'react-native';
import Svg, { Defs, Ellipse, G, Path, RadialGradient, Stop } from 'react-native-svg';

import { palette as p } from '@/theme/dashboard';
import { type AnatomyRegion, type RegionId, regions } from '@/data/anatomy/regions';
import { bodyHalf, deepFibres, head, localViewBoxes, musclePaths } from './anatomy-paths';

const frontLandmarks = [
  'M135 73 Q131 85 147 90 Q140 82 135 73 Z',
  'M101 131 Q107 139 117 143 L112 146 L105 143 Z M106 145 L120 151 L112 154 Z',
  'M109 197 Q122 200 141 219 L146 246 Q128 218 109 208 Z',
  'M108 218 Q121 228 134 267 L139 306 Q130 274 120 251 Z',
  'M114 347 Q120 343 127 348 L125 357 Q119 364 115 356 Z',
  'M126 366 Q137 378 128 411 L118 451 Q120 408 126 366 Z',
];
const backLandmarks = [
  'M137 72 Q134 80 124 83 L143 90 Z',
  'M112 106 L128 121 L116 118 L103 115 Z',
  'M127 174 L143 191 L147 215 Q137 200 122 196 Z',
  'M117 341 Q122 346 127 347 L123 355 L115 355 Z',
  'M117 418 Q122 413 126 403 Q120 443 115 474 Q111 461 117 418 Z',
];
const frontDetail = 'M131 150 Q138 147 148 149 M130 163 Q139 160 148 162 M131 176 Q139 173 148 175 M134 188 Q141 186 148 186 M111 145 L121 151 M110 152 L121 159 M109 159 L121 167 M113 93 Q129 91 144 98 M105 116 Q124 109 142 111 M109 122 Q127 117 142 116 M114 230 Q123 259 117 292 M102 260 Q102 292 111 316 M135 227 Q139 238 141 253 M88 132 Q84 147 76 158 M64 185 L49 214 M119 378 L115 424 M137 75 Q137 82 144 87 M107 94 Q98 100 91 115 M105 102 Q97 110 92 117 M145 95 Q123 91 105 105 M145 120 Q121 128 103 115 M145 128 Q129 137 115 132 M132 150 Q133 162 132 168 M131 179 Q133 191 141 203 M110 154 Q119 158 125 165 M110 165 Q117 170 127 177 M111 178 L128 187 M142 209 Q143 223 148 236 M109 226 Q107 242 109 263 M118 233 Q125 260 120 282 M131 294 Q129 316 122 330 M115 368 Q112 382 113 399 M111 442 L109 474';
const backDetail = 'M141 80 Q130 86 119 88 M141 110 L119 99 M145 137 L130 117 M106 131 Q120 145 138 152 M109 142 Q120 155 137 163 M108 227 Q124 207 138 206 M107 238 Q125 215 142 215 M115 246 Q130 228 143 226 M112 270 Q114 292 115 317 M133 268 Q126 291 126 310 M128 365 Q123 377 121 395 M111 367 Q108 383 110 389 M62 183 L48 216 M144 78 L123 86 M144 101 L129 92 M143 114 L124 102 M144 145 L128 119 M108 129 Q122 137 133 153 M108 147 Q120 164 136 172 M118 193 Q109 199 104 213 M107 245 Q125 223 140 219 M108 249 Q125 232 142 228 M109 266 Q106 280 112 303 M131 261 Q131 280 126 294 M121 365 Q117 386 119 398 M125 390 L120 407 M115 421 L111 465';

export function BodyMap({ selected, onSelect, zoomed, height, mapId }: {
  selected: AnatomyRegion;
  onSelect: (id: RegionId) => void;
  zoomed: boolean;
  height: number;
  mapId: string;
}) {
  const [active, setActive] = useState<RegionId>();
  const front = selected.side === 'front';
  const sameSide = regions.filter(r => r.side === selected.side);
  const surface = selected.layer === '表层';
  const enabledRegions = sameSide.filter(region => region.layer === selected.layer);
  const visibleRegions = surface ? enabledRegions : [
    ...sameSide.filter(region => region.layer === '表层'), ...enabledRegions,
  ];
  const start = useRef<{ x: number; y: number; id: RegionId } | undefined>(undefined);

  function regionAt(x: number, y: number) {
    const hit = document.elementFromPoint(x, y);
    const regionId = hit?.getAttribute('data-region');
    return enabledRegions.find(region => region.id === regionId)?.id;
  }

  // Touch browsers round client coordinates and can retarget synthesized clicks.
  // In a narrow gutter, accept only an unambiguous neighbouring region.
  function touchRegionAt(x: number, y: number) {
    const exact = regionAt(x, y);
    if (exact) return exact;
    const nearby = new Set<RegionId>();
    for (const dx of [-2, 0, 2]) {
      for (const dy of [-2, 0, 2]) {
        const id = regionAt(x + dx, y + dy);
        if (id) nearby.add(id);
      }
    }
    return nearby.size === 1 ? nearby.values().next().value : undefined;
  }

  const webPointer = Platform.OS === 'web' ? {
    onPointerDown: ({ nativeEvent: e }: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      const id = e.pointerType === 'touch' ? touchRegionAt(e.clientX, e.clientY) : regionAt(e.clientX, e.clientY);
      start.current = id ? { id, x: e.clientX, y: e.clientY } : undefined;
      setActive(id);
    },
    onPointerCancel: () => { start.current = undefined; setActive(undefined); },
    onPointerUp: ({ nativeEvent: e }: PointerEvent) => {
      if (!e.isPrimary) return;
      const from = start.current;
      start.current = undefined;
      setActive(undefined);
      if (from && Math.hypot(e.clientX - from.x, e.clientY - from.y) <= 10) onSelect(from.id);
    },
  } : {};
  return (
    <View style={{ alignItems: 'center', width: '100%', height, overflow: 'hidden' }}>
      <Svg {...webPointer} width="100%" height="100%" viewBox={zoomed ? localViewBoxes[selected.group] : '15 2 270 522'}>
        <Defs>
          <RadialGradient id={mapId + '-light'} cx="50%" cy="40%" rx="50%" ry="52%">
            <Stop offset="0" stopColor="#24514F" stopOpacity={0.65} />
            <Stop offset="1" stopColor="#0A131A" stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id={mapId + '-muscle'} cx="40%" cy="35%" rx="65%" ry="75%">
            <Stop offset="0" stopColor="#9DAEB9" />
            <Stop offset=".6" stopColor="#607382" />
            <Stop offset="1" stopColor="#273744" />
          </RadialGradient>
          <RadialGradient id={mapId + '-active'} cx="40%" cy="40%" rx="60%" ry="72%">
            <Stop offset="0" stopColor="#C8FFF0" />
            <Stop offset=".64" stopColor={p.mint} />
            <Stop offset="1" stopColor="#3FAE9B" />
          </RadialGradient>
        </Defs>
        <Ellipse pointerEvents="none" cx="150" cy="237" rx="240" ry="314" fill={'url(#' + mapId + '-light)'} />
        <Ellipse cx="150" cy="515" rx="60" ry="4" fill={p.ink} />
        {[false, true].map(mirror => (
          <G key={String(mirror)} transform={mirror ? 'translate(300 0) scale(-1 1)' : undefined}>
            <Path d={bodyHalf} fill="#31414D" stroke="#8D9EA9" strokeWidth=".85" />
            {(front ? frontLandmarks : backLandmarks).map(d => <Path key={d} d={d} fill={p.history} stroke={p.hero} strokeWidth="1" />)}
            {visibleRegions.map(r => {
              const enabled = r.layer === selected.layer;
              const id = r.id;
              const selectedHere = id === selected.id;
              const web = Platform.OS === 'web' && enabled ? {
                onMouseEnter: () => setActive(id), onMouseLeave: () => setActive(undefined),
                'aria-label': r.name, 'data-region': id, style: { cursor: 'pointer' } as const,
              } : {};
              return <Path key={id} id={mapId+'-'+id+(mirror ? '-r' : '-l')} d={musclePaths[id]}
                {...web} pointerEvents={enabled ? 'auto' : 'none'} onPress={enabled && Platform.OS !== 'web' ? () => onSelect(id) : undefined}
                onPressIn={enabled && Platform.OS !== 'web' ? () => setActive(id) : undefined} onPressOut={enabled && Platform.OS !== 'web' ? () => setActive(undefined) : undefined}
                fill={enabled && active === id ? p.light : 'url(#' + mapId + (selectedHere ? '-active)' : '-muscle)')}
                opacity={enabled ? 1 : .18} stroke={selectedHere ? p.light : '#17252C'} strokeWidth={selectedHere ? 1.4 : 1.05} strokeLinejoin="round" />;
            })}
            {!surface && <G pointerEvents="none" fill="none" stroke={p.light} strokeWidth=".72" opacity={.5}>
              {enabledRegions.map(r => <Path key={r.id} d={deepFibres[r.id]} />)}
            </G>}
            <G pointerEvents="none" fill="none" stroke="#101920" opacity={surface ? .26 : .1} strokeWidth=".82" strokeLinecap="round">
              <Path d={front ? frontDetail : backDetail} />
              <Path d="M45 228 L40 239 M47 230 L42 244 M113 474 Q116 480 112 488 M102 503 L98 510 M107 504 L104 512 M112 502 L111 509" />
            </G>
          </G>
        ))}
        <Path d={head} fill={'url(#' + mapId + '-muscle)'} stroke="#889CA7" strokeWidth=".85" />
      </Svg>
    </View>
  );
}
