import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { useQueryReady } from '@/utils/use-query-ready';
import { Logo, Switch } from '@/components/dashboard';
import { Glass } from '@/components/glass';
import { PlanEditor } from '@/components/plan-editor';
import { ui as workout } from '@/theme/workout';
import { planDose, useTrainingPlan } from '@/utils/training-plan';
import type { Exercise } from '@/types/content';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { exercises, equipment } from '@/data';
import { findRegion, regions, type AnatomyRegion } from '@/data/anatomy/regions';
import { byLearningLevel } from '@/data/learning-guidance';
import { ExerciseCard } from '@/screens/muscle-detail/exercise-card';
import { spacing } from '@/theme';
import { palette as p, styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/explore';
import { difficultyLabels } from '@/utils/exercise-dose';
import { BodyMap } from './body-map';
import { Choice } from './choice';

const icons = {
  names: 'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
  zoom: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  restore: 'M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4',
  filter: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
};

function MapButton({ label, icon, onPress, expanded }: {
  label: string; icon: keyof typeof icons; onPress: () => void; expanded?: boolean;
}) {
  const round = icon !== 'filter';
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ expanded }} onPress={onPress}
    style={({ pressed }) => [round ? s.more : [s.row, s.link], pressed && s.pressed]}>
    {round && <Glass />}
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path d={icons[icon]} stroke={p.mint} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
    {!round && <Text style={[s.option, s.accent]}>{label}</Text>}
  </Pressable>;
}

function MuscleActions({ region, fromHome }: { region: AnatomyRegion; fromHome: boolean }) {
  const plan = useTrainingPlan();
  const [editing, setEditing] = useState<Exercise>();
  const [showFilters, setShowFilters] = useState(false);
  const [station, setStation] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const linked = exercises.filter(e => e.anatomy.primary.includes(region.id) || e.anatomy.secondary.includes(region.id));
  const filtered = linked.filter(e => (!station || e.equipmentIds.includes(station)) && (!difficulty || e.difficulty === difficulty));
  const availableEquipment = equipment.filter(s => linked.some(e => e.equipmentIds.includes(s.id)));
  const levels = [...new Set(linked.map(e => e.difficulty))];
  return <View style={s.stack}>
    <View style={s.split}>
      <View>
        <Text style={s.title} accessibilityRole="header">相关动作 · {filtered.length}</Text>
      </View>
      <MapButton icon="filter" label={'筛选' + (station || difficulty ? ' · 已启用' : '')}
        expanded={showFilters} onPress={() => setShowFilters(!showFilters)} />
    </View>
    {editing && <PlanEditor exercise={editing} entry={plan.items?.find(e => e.id === editing.id)}
      save={plan.save} close={() => setEditing(undefined)} />}
    {!!plan.error && <Pressable accessibilityRole="button" onPress={plan.retry} style={s.link}>
      <Text style={workout.warning}>{plan.error}</Text>
    </Pressable>}
    {showFilters && <View style={s.panel}>
      <View style={ui.field}>
        <Text style={s.label}>器械或用品</Text>
        <View style={ui.wrap}>
          <Choice label="全部器械" selected={!station} onPress={() => setStation('')} />
          {availableEquipment.map(item => <Choice key={item.id} label={item.name}
            selected={station === item.id} onPress={() => setStation(item.id)} />)}
        </View>
      </View>
      {!!station && <Link style={[s.label, s.accent]} href={{ pathname: '/equipment/[id]', params: { id: station } }}>
        查看{availableEquipment.find(item => item.id === station)?.name}的使用方法 →
      </Link>}
      <View style={ui.field}>
        <Text style={s.label}>难度</Text>
        <View style={ui.wrap}>
          <Choice label="全部难度" selected={!difficulty} onPress={() => setDifficulty('')} />
          {levels.map(d => <Choice key={d} label={difficultyLabels[d]}
            selected={difficulty === d} onPress={() => setDifficulty(d)} />)}
        </View>
      </View>
    </View>}
    {(['primary','secondary'] as const).map(role => {
      const items = filtered.filter(e => e.anatomy[role].includes(region.id));
      items.sort((a, b) => byLearningLevel(a, b) || Number(b.anatomy.emphasis.includes(region.id)) - Number(a.anatomy.emphasis.includes(region.id)));
      return <View key={role} style={[s.panel, ui.group]}>
        <View style={s.split}>
          <Text style={[s.label, s.accent]}>{role === 'primary' ? '主要目标' : '次要参与'}</Text>
          <Text style={s.sub}>{items.length} 个动作</Text>
        </View>
        {items.length ? items.map(e => {
          const entry = plan.items?.find(item => item.id === e.id);
          return <View key={e.id} style={[workout.group, !entry && s.row]}>
            <View style={!entry && s.column}><ExerciseCard variant="row" exercise={e} regionId={region.id} fromHome={fromHome} /></View>
            {plan.items && <Pressable accessibilityRole="button"
              accessibilityLabel={(entry ? '编辑计划' : '加入训练计划') + ' · ' + e.name} onPress={() => setEditing(e)}
              style={({ pressed }) => [entry ? workout.action : s.more, pressed && s.pressed]}>
              {entry ? <Text style={[s.option, s.accent]}>已加入 · {planDose(entry)}  编辑</Text> : <><Glass /><Text style={[s.title, s.accent]}>＋</Text></>}
            </Pressable>}
          </View>;
        })
          : <Text style={s.label}>{station || difficulty ? '当前筛选下没有匹配动作。' : role === 'primary' ? '现有教程通过下方的协同动作练到这里。' : '当前没有单列的辅助动作。'}</Text>}
      </View>;
    })}
  </View>;
}

export function ExploreScreen({ children, fromHome = false }: { children?: ReactNode; fromHome?: boolean }) {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const { region } = useLocalSearchParams<{ region?: string }>();
  const ready = useQueryReady();
  const selected = (ready && findRegion(region)) || regions[0];
  const [namesOpen, setNamesOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [viewportHeight, setViewportHeight] = useState<number>();
  // 给页头、层次切换和两行肌肉说明留出空间。短屏允许滚动，保留点选面积。
  const mapHeight = viewportHeight === undefined ? 400 : Math.min(440, Math.max(260, viewportHeight - top - 450));
  const sideRegions = regions.filter(r => r.side === selected.side);
  const layers = [...new Set(sideRegions.map(r => r.layer))];
  function choose(r: AnatomyRegion) {
    router.setParams({ region: r.id });
    setNamesOpen(false);
  }
  return <Screen tabs style={s.page} contentInsetAdjustmentBehavior="never"
    contentContainerStyle={[s.content, { paddingTop: top + spacing.sm }, wide && { paddingHorizontal: spacing.xl }]}
    onLayout={({ nativeEvent: { layout } }) => {
      setWide(layout.width >= 840);
      setViewportHeight(layout.height);
    }}>
    {children}
    <View style={s.split}>
      <View style={s.row}><Logo /><Text style={s.brand}>稳练</Text></View>
      <MapButton icon="names" label={namesOpen ? '收起肌肉名称' : '按肌肉名称选择'}
        expanded={namesOpen} onPress={() => setNamesOpen(!namesOpen)} />
    </View>
    <View style={s.split}>
      <View>
        <Text style={s.heading} accessibilityRole="header">肌肉地图</Text>
      </View>
      <Switch options={[['front', '正面'], ['back', '背面']]} value={selected.side}
        change={side => { if (side !== selected.side) choose(regions.find(r => r.side === side)!); }} />
    </View>
    <View style={wide ? [s.pair, ui.columns] : s.stack}>
      <View style={[s.stack, wide && ui.mapColumn]}>
        {namesOpen && <View style={s.panel}>
          {[...new Set(sideRegions.map(r => r.group))].map(group => <View key={group} style={ui.field}>
            <Text style={s.label}>{group}</Text>
            <View style={ui.wrap}>{sideRegions.filter(r => r.group === group).map(r =>
              <Choice key={r.id} label={r.name} selected={r.id === selected.id} onPress={() => choose(r)} />)}</View>
          </View>)}
        </View>}
        <View style={ui.map}>
          <View style={ui.center}>
            <Switch options={layers.map(layer => [layer, layer] as const)} value={selected.layer}
              change={layer => { if (layer !== selected.layer) choose(sideRegions.find(r => r.layer === layer)!); }} />
            <Text style={s.sub}>点选肌肉，查看相关动作</Text>
          </View>
          <BodyMap mapId={fromHome ? 'home-map' : 'explore-map'} selected={selected} zoomed={zoomed}
            height={mapHeight} onSelect={id => choose(findRegion(id)!)} />
          <View style={[s.panel, ui.summary]}>
            <View style={s.split}>
              <View>
                <Text style={[s.sub, s.accent]}>{selected.group} · {selected.kind}</Text>
                <ThemedText style={ui.name} accessibilityRole="header">{selected.name}</ThemedText>
              </View>
              <MapButton icon={zoomed ? 'restore' : 'zoom'} label={zoomed ? '查看全身' : '放大选区'}
                onPress={() => setZoomed(!zoomed)} />
            </View>
            <ThemedText style={ui.description}>{selected.action}</ThemedText>
          </View>
        </View>
      </View>
      <View style={wide && s.column}>
        <MuscleActions fromHome={fromHome} key={selected.id} region={selected} />
      </View>
    </View>
  </Screen>;
}
