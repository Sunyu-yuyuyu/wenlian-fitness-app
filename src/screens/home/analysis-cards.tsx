import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import { Switch } from '@/components/dashboard';
import { ThemedText } from '@/components/themed-text';
import { palette as p, styles as s } from '@/theme/dashboard';
import { shortDate, type Dashboard, type Period } from './dashboard';
import { Icon } from './graphics';

const fade = FadeIn.duration(220).reduceMotion(ReduceMotion.System);

function Heading({ title }: { title: string }) {
  return <ThemedText accessibilityRole="header" style={s.title}>{title}</ThemedText>;
}

function minutes(ms?: number) {
  if (!ms) return undefined;
  return ms < 60000 ? '<1' : Math.round(ms / 60000);
}

function formatted(n: number | string | undefined) {
  if (n === undefined) return '--';
  if (typeof n === 'string') return n;
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

type Cards = { data?: Dashboard; wide: boolean; message?: string };

export function Metrics({ data, wide, plan }: Cards & {
  plan?: { sets?: number; actions?: number; muscles?: number; days?: number };
}) {
  const current = data?.current;
  const rows = plan ? [
    [['volume', '计划动作', plan.actions, '个'], ['sets', '计划总组数', plan.sets, '组']],
    [['muscle', '计划肌群', plan.muscles, '个'], ['days', '训练天数', plan.days, '天']],
  ] as const : [
    [['sets', '训练总组数', current?.sets, '组'], ['time', '累计时长', minutes(current?.duration), '分钟']],
    [['volume', '训练总量', current?.volume, 'kg'], ['days', '训练天数', current?.days, '天']],
  ] as const;
  return <View style={[s.grid, wide && s.column]}>
    {rows.map(row => <View key={row[0][0]} style={s.gridLine}>
      {row.map(([icon, title, value, unit]) =>
        <View key={title} style={s.stat}>
          <View style={s.row}><Icon name={icon} /><Text style={s.label}>{title}</Text></View>
          <Text style={[s.number, !wide && formatted(value).length > 4 && s.longNumber]} adjustsFontSizeToFit minimumFontScale={0.6}>
            {formatted(value)} <Text style={s.unit}>{unit}</Text>
          </Text>
        </View>)}
    </View>)}
  </View>;
}

export function Progress({ fraction }: { fraction: number }) {
  return <View style={s.track}>
    <View style={[s.fill, { width: `${Math.min(1, fraction) * 100}%` }]} />
  </View>;
}

export function Trend({ data, wide, period, message }: Cards & { period: Period }) {
  const [metric, setMetric] = useState<'count' | 'volume'>('count');
  const points = data?.trend ?? [];
  const peak = Math.max(0, ...points.map(point => point[metric] ?? 0));
  const unit = metric === 'count' ? '次' : 'kg';
  const periodName = period === 'week' ? '周' : '个月';
  return <View style={[s.panel, wide && s.column]}>
    <View style={s.split}>
      <Heading title="训练趋势" />
      <Switch options={[['count', '次数'], ['volume', '总量']]} value={metric} change={setMetric} />
    </View>
    <Text style={s.sub}>近 7 {periodName} · {unit}</Text>
    <View style={s.chart}>
      <View style={s.plot}>
        {[0, 0.33, 0.66, 1].map(fraction =>
          <View key={fraction} style={[s.rule, { bottom: `${fraction * 100}%` }]} />)}
        {peak > 0 ? <Animated.View key={period + metric} entering={fade} style={[StyleSheet.absoluteFill, s.plot]}>
          {points.map((point, i) => {
            const value = point[metric];
            return <View key={i} style={s.barSlot}>
              {value !== undefined && <>
                <Text style={[s.tick, i === 6 && s.accent]}>{formatted(value)}</Text>
                <View style={[s.bar, { height: `${value / peak * 75}%` }, i === 6 && s.bright]} />
              </>}
            </View>;
          })}
        </Animated.View> : <View style={s.overlay}>
          <Text style={[s.hint, s.chartHint]}>{message ?? (metric === 'count' ? '暂无训练次数记录' : '暂无有效负重记录')}</Text>
        </View>}
      </View>
      <View style={s.axis}>
        {points.map(({ start }, i) =>
          <Text key={i} style={[s.column, s.tick, i === 6 && s.accent]}>
            {period === 'week' ? shortDate(start) : start.getMonth() + 1 + '月'}
          </Text>)}
      </View>
    </View>
  </View>;
}

export function Muscles({ data, wide, message, planGroups }: Cards & { planGroups?: [string, number][] }) {
  const groups = planGroups ?? data?.current.groups ?? [];
  const total = groups.reduce((sum, [, count]) => sum + count, 0);
  return <View style={[s.panel, wide && s.column]}>
    <Heading title={planGroups ? "计划肌群分布" : "肌群训练分布"} />
    {total ? <>
      {groups.map(([name, count]) => <View key={name}>
        <View style={s.split}>
          <ThemedText>{name}</ThemedText>
          <Text style={s.sub}>{count} 组 · {+(100 * count / total).toFixed(1)}%</Text>
        </View>
        <Progress fraction={count / total} />
      </View>)}
      <Text style={s.sub}>按可识别动作的首要肌群统计，共 {total} 组</Text>
    </> : <View style={s.empty}>
      <Icon name="muscle" size={40} color={p.history} />
      <Text style={s.hint}>{message ?? (planGroups ? '添加计划动作后查看肌群分布' : '暂无可统计的训练组')}</Text>
    </View>}
  </View>;
}

export function Recent({ data, message }: Omit<Cards, 'wide'>) {
  return <View style={s.panel}>
    <Heading title="最近训练" />
    {data?.recent.length ? data.recent.map(item => <View key={item.id} style={s.item}>
      <View style={s.split}>
        <ThemedText variant="headline">{item.name}</ThemedText>
        <Text style={s.sub}>{item.date.getFullYear()}/{shortDate(item.date)}</Text>
      </View>
      {item.sets !== undefined || item.duration ? <Text style={s.sub}>{[
        item.exercises !== undefined && item.exercises + ' 个动作',
        item.sets !== undefined && item.sets + ' 组',
        item.duration && minutes(item.duration) + ' 分钟',
      ].filter(Boolean).join('  ·  ')}</Text> : null}
    </View>) : <View style={s.empty}>
      <Icon name="recent" size={36} color={p.history} />
      <ThemedText variant="headline">{message ?? '还没有训练记录'}</ThemedText>
      {!message && <Text style={s.hint}>训练后到「我的」打卡，记录训练天数。</Text>}
    </View>}
  </View>;
}
