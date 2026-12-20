import { StyleSheet } from 'react-native';
import { colors } from './colors';
import { radius } from './radius';
import { spacing } from './spacing';
import { typography } from './typography';

export const palette = {
  background: colors.background, card: colors.card, edge: colors.separator,
  hero: '#102328', heroEdge: '#284346', ink: colors.onAccent,
  mint: colors.accent, softMint: colors.accentSurface, muted: colors.secondaryLabel,
  faint: '#97A6B5', track: colors.mutedSurface, history: '#637887',
  wire: '#6CB8AC', shade: '#193331', light: '#DBFFF6',
};

const panel = {
  borderRadius: radius.lg, borderCurve: 'continuous',
  borderWidth: 1, borderColor: palette.edge, borderTopColor: '#414D57', backgroundColor: palette.card,
} as const;

export const styles = StyleSheet.create({
  page: { backgroundColor: palette.background },
  content: { maxWidth: 1100, gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  split: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: spacing.sm },
  column: { flex: 1, minWidth: 0 },
  stack: { gap: spacing.md },
  pair: { flexDirection: 'row', alignItems: 'stretch', gap: spacing.md },
  panel: { ...panel, padding: spacing.md, gap: spacing.md },
  hero: { ...panel, backgroundColor: palette.hero, borderColor: palette.heroEdge, overflow: 'hidden', padding: 20, gap: spacing.md },
  photo: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  heroTop: { minHeight: 132, justifyContent: 'center', gap: spacing.xs },
  goal: { ...typography.title, letterSpacing: 0, fontWeight: '500', color: '#D9E5EE' },
  heroTitle: { ...typography.headline, color: colors.label },
  score: { fontSize: 60, lineHeight: 68, fontWeight: '700', letterSpacing: -0.4, color: colors.label, fontVariant: ['tabular-nums'] },
  summary: { maxWidth: '50%' },
  divider: { marginVertical: -spacing.sm, paddingHorizontal: spacing.xs },
  heading: { ...typography.largeTitle, fontSize: 32, lineHeight: 40 },
  brand: { ...typography.title, fontSize: 21, lineHeight: 28 },
  sub: { ...typography.caption, color: palette.muted },
  hint: { ...typography.subhead, color: palette.muted, textAlign: 'center' },
  label: { ...typography.subhead, color: palette.muted, fontWeight: '500', flexShrink: 1 },
  accent: { color: palette.mint, fontWeight: '600' },
  link: { minHeight: 44, justifyContent: 'center' },
  more: { width: 44, height: 44, borderRadius: 22, overflow: 'hidden', backgroundColor: '#232E37', borderColor: colors.glassEdge, borderTopColor: '#8B9BA6', borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.74, transform: [{ scale: 0.975 }] },
  switch: { flexDirection: 'row', padding: 3, borderRadius: radius.full, backgroundColor: palette.card, borderWidth: 1, borderColor: '#414D57' },
  switchItem: { minHeight: 36, minWidth: 52, paddingHorizontal: 10, justifyContent: 'center', alignItems: 'center', borderRadius: radius.full, overflow: 'hidden' },
  selected: { backgroundColor: '#30665E', borderWidth: 1, borderColor: '#75B7AA' },
  option: { ...typography.caption, fontSize: 14, fontWeight: '600', color: palette.muted },
  selectedText: { color: colors.label },
  grid: { gap: 12 },
  axis: { flexDirection: 'row' },
  gridLine: { flexDirection: 'row', gap: 12, flexGrow: 1 },
  stat: { ...panel, flex: 1, minWidth: 0, padding: spacing.md, justifyContent: 'space-between', gap: 12 },
  longNumber: { fontSize: 23, lineHeight: 39 },
  number: { ...typography.largeTitle, fontVariant: ['tabular-nums'], fontWeight: '700' },
  unit: { ...typography.caption, color: palette.muted, fontWeight: '500' },
  chart: { gap: spacing.sm, paddingTop: spacing.sm },
  plot: { height: 134, flexDirection: 'row', alignItems: 'flex-end' },
  rule: { position: 'absolute', width: '100%', borderTopColor: palette.track, borderTopWidth: 1, borderStyle: 'dashed' },
  barSlot: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: '100%' },
  bar: { width: '46%', maxWidth: 32, borderRadius: 6, backgroundColor: palette.history },
  bright: { backgroundColor: palette.mint },
  tick: { ...typography.caption, fontSize: 11, color: palette.faint, textAlign: 'center', fontVariant: ['tabular-nums'] },
  track: { marginTop: spacing.xs, height: 6, borderRadius: radius.full, backgroundColor: palette.track, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: palette.mint, borderRadius: radius.full },
  empty: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingVertical: spacing.lg },
  overlay: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  chartHint: { backgroundColor: palette.card, paddingHorizontal: 12, paddingVertical: spacing.xs },
  item: { borderTopWidth: 1, borderColor: palette.track, paddingTop: 12, gap: spacing.xs },
  title: { ...typography.headline, fontSize: 21, lineHeight: 28 },
});
