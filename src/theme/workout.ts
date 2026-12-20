import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '@/theme';
import { palette as p } from './dashboard';

export const ui = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0, 4, 8, 0.52)' },
  center: { flexGrow: 1, justifyContent: 'flex-end', alignItems: 'center' },
  sheet: { width: '100%', maxWidth: 520, gap: spacing.md, padding: 20, overflow: 'hidden',
    borderTopLeftRadius: 32, borderTopRightRadius: 32, borderCurve: 'continuous',
    borderColor: colors.glassEdge, borderWidth: 1, borderBottomWidth: 0 },
  sheetTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: -8 },
  group: { gap: spacing.sm },
  quantities: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.lg, backgroundColor: p.card,
    borderWidth: 1, borderColor: p.edge },
  quantityLabel: { ...typography.subhead, color: p.muted, minWidth: 76 },
  quantity: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap', paddingVertical: 9 },
  rule: { height: 1, backgroundColor: p.edge },
  controls: { flexDirection: 'row', alignItems: 'center', flexGrow: 1, flexBasis: 168, gap: 4 },
  input: { ...typography.title, flex: 1, minWidth: 0, fontVariant: ['tabular-nums'],
    textAlign: 'center', padding: 0, height: 52, backgroundColor: 'transparent' },
  primary: { minHeight: 50, paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    borderRadius: radius.full, backgroundColor: p.mint, alignItems: 'center', justifyContent: 'center' },
  actionText: { ...typography.subhead, fontWeight: '700', color: p.ink },
  warning: { ...typography.subhead, color: colors.warning },
  action: { minHeight: 44, paddingHorizontal: 12, borderRadius: radius.full, backgroundColor: p.shade,
    justifyContent: 'center', alignItems: 'center', alignSelf: 'flex-start' },
  counter: { ...typography.headline, fontVariant: ['tabular-nums'], color: p.mint },
  line: { borderTopWidth: 1, borderColor: p.edge, paddingTop: 12, gap: 12 },
  day: { flex: 1, alignItems: 'center', gap: spacing.sm },
  dot: { width: 28, height: 28, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: p.history },
  today: { borderWidth: 1, borderColor: p.mint },
  columns: { alignItems: 'flex-start' },
});
