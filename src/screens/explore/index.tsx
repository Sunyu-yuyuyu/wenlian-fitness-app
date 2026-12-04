import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Platform, View } from 'react-native';

import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { exercises, equipment } from '@/data';
import { findRegion, regions, type AnatomyRegion } from '@/data/anatomy/regions';
import { ExerciseCard } from '@/screens/muscle-detail/exercise-card';
import { difficultyLabels } from '@/utils/exercise-dose';
import { BodyMap } from './body-map';
import { Choice } from './choice';

const wrap = { flexDirection: 'row', flexWrap: 'wrap', gap: 6 } as const;

function MuscleActions({ region, fromHome }: { region: AnatomyRegion; fromHome: boolean }) {
  const [showFilters, setShowFilters] = useState(false);
  const [station, setStation] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const linked = exercises.filter(e => e.anatomy.primary.includes(region.id) || e.anatomy.secondary.includes(region.id));
  const filtered = linked.filter(e => (!station || e.equipmentIds.includes(station)) && (!difficulty || e.difficulty === difficulty));
  const availableEquipment = equipment.filter(s => linked.some(e => e.equipmentIds.includes(s.id)));
  const levels = [...new Set(linked.map(e => e.difficulty))];
  return <View style={{ flex: 1, minWidth: 0, gap: 16 }}>
    <SectionCard>
      <ThemedText variant="caption">{region.group}  /  {region.kind}</ThemedText>
      <ThemedText variant="title" accessibilityRole="header">{region.name}</ThemedText>
      <ThemedText>{region.action}</ThemedText>
    </SectionCard>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <ThemedText variant="headline">相关动作 · {filtered.length}</ThemedText>
      <Choice label={'筛选' + (station || difficulty ? ' · 已启用' : '')} selected={showFilters} onPress={() => setShowFilters(!showFilters)} />
    </View>
    {showFilters && <SectionCard>
      <ThemedText variant="caption">器械或用品</ThemedText>
      <View style={wrap}><Choice label="全部器械" selected={!station} onPress={() => setStation('')} />
        {availableEquipment.map(s => <Choice key={s.id} label={s.name} selected={station === s.id} onPress={() => setStation(s.id)} />)}
      </View>
      {!!station && <Link href={{ pathname: '/equipment/[id]', params: { id: station } }}>
        查看{availableEquipment.find(item => item.id === station)?.name}的使用方法 →
      </Link>}
      <ThemedText variant="caption">难度</ThemedText>
      <View style={wrap}><Choice label="全部难度" selected={!difficulty} onPress={() => setDifficulty('')} />
        {levels.map(d => <Choice key={d} label={difficultyLabels[d]} selected={difficulty === d} onPress={() => setDifficulty(d)} />)}
      </View>
    </SectionCard>}
    {(['primary','secondary'] as const).map(role => {
      const items = filtered.filter(e => e.anatomy[role].includes(region.id));
      items.sort((a, b) => Number(b.anatomy.emphasis.includes(region.id)) - Number(a.anatomy.emphasis.includes(region.id)));
      return <View key={role} style={{ gap: 8 }}>
        <ThemedText variant="headline">{role === 'primary' ? '主要目标' : '次要参与'}</ThemedText>
        {items.length ? items.map(e => <ExerciseCard key={e.id} exercise={e} regionId={region.id} fromHome={fromHome} />)
          : <ThemedText variant="subhead">{station || difficulty ? '当前筛选下没有匹配动作。' : role === 'primary' ? '现有教程通过下方的协同动作练到这里。' : '当前没有单列的辅助动作。'}</ThemedText>}
      </View>;
    })}
  </View>;
}

export function ExploreScreen({ children, fromHome = false }: { children?: ReactNode; fromHome?: boolean }) {
  const router = useRouter();
  const { region } = useLocalSearchParams<{ region?: string }>();
  // The static web export always renders the default region before reading the URL.
  const [ready, setReady] = useState(Platform.OS !== 'web');
  useEffect(() => setReady(true), []);
  const selected = (ready && findRegion(region)) || regions[0];
  const [namesOpen, setNamesOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [mapHeight, setMapHeight] = useState(400);
  const sideRegions = regions.filter(r => r.side === selected.side);
  function choose(r: AnatomyRegion) {
    router.setParams({ region: r.id });
    setNamesOpen(false);
  }
  return <Screen contentContainerStyle={{ maxWidth: 1000 }}
    onLayout={({ nativeEvent }) => setMapHeight(Math.min(440, Math.max(220, nativeEvent.layout.height - 240)))}>
    <View style={{ gap: 4 }}>
      <ThemedText variant="title" accessibilityRole="header">肌肉地图</ThemedText>
      <ThemedText variant="subhead">点选身体上的一块肌肉，查看可以怎么练。</ThemedText>
    </View>
    <View onLayout={event => setWide(event.nativeEvent.layout.width >= 780)} style={{ flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'flex-start' : 'stretch', gap: 18 }}>
      <View style={{ width: wide ? '46%' : '100%', gap: 10 }}>
        <View style={{ backgroundColor: '#f3f4e9', borderRadius: 20, borderColor: '#d5dcca', borderWidth: 1, padding: 12, gap: 8 }}>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {(['front','back'] as const).map(side => <Choice key={side} label={side === 'front' ? '正面' : '背面'} stretch selected={selected.side === side}
              onPress={() => { if (side !== selected.side) choose(regions.find(r => r.side === side)!); }} />)}
          </View>
          <View style={wrap}>
            {[...new Set(sideRegions.map(r => r.layer))].map(layer => <Choice key={layer} label={layer} selected={selected.layer === layer}
              onPress={() => { if (layer !== selected.layer) choose(sideRegions.find(r => r.layer === layer)!); }} />)}
          </View>
          <BodyMap mapId={fromHome ? 'home-map' : 'explore-map'} selected={selected} zoomed={zoomed} height={mapHeight} onSelect={id => choose(findRegion(id)!)} />
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 7 }}>
            <ThemedText variant="subhead" style={{ color: '#304a38' }}>{selected.name}</ThemedText>
            <Choice label={zoomed ? '查看全身' : '放大选区'} selected={zoomed} onPress={() => setZoomed(!zoomed)} />
          </View>
        </View>
        <Choice label={namesOpen ? '收起肌肉名称' : '按肌肉名称选择'} onPress={() => setNamesOpen(!namesOpen)} selected={namesOpen} />
        {namesOpen && <SectionCard>
          {[...new Set(sideRegions.map(r => r.group))].map(group => <View key={group} style={{ gap: 5 }}>
            <ThemedText variant="caption">{group}</ThemedText>
            <View style={wrap}>{sideRegions.filter(r => r.group === group).map(r =>
              <Choice key={r.id} label={r.name} selected={r.id === selected.id} onPress={() => choose(r)} />)}</View>
          </View>)}
        </SectionCard>}
      </View>
      <MuscleActions fromHome={fromHome} key={selected.id} region={selected} />
    </View>
    {children}
  </Screen>;
}
