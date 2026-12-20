import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '@/theme';
import { palette as p } from './dashboard';

export const ui = StyleSheet.create({
  group: { gap: spacing.sm },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 72 },
  name: { ...typography.title, color: colors.label },
  art: { position: 'absolute', top: 0, right: 0, width: '56%', height: 124 },
  goal: { borderTopWidth: 1, borderColor: p.heroEdge, paddingTop: spacing.md, gap: 12 },
  line: { minHeight: 54, gap: 12, flexGrow: 1 },
  icon: { width: 28, height: 32,
    alignItems: 'center', justifyContent: 'center' },
  entry: { ...typography.headline, flexShrink: 1, fontSize: 16 },
  count: { ...typography.headline, fontVariant: ['tabular-nums'], color: p.mint },
  list: { gap: 0, paddingVertical: spacing.sm },
  separator: { borderTopWidth: 1, borderColor: p.edge, paddingVertical: spacing.sm },
  first: { paddingVertical: spacing.sm },
  footer: { ...typography.caption, color: p.faint, textAlign: 'center', paddingHorizontal: spacing.sm },
  input: { ...typography.body, borderWidth: 1, borderColor: p.track, borderRadius: radius.md,
    backgroundColor: p.background, paddingHorizontal: 12, paddingVertical: 11, minHeight: 48 },
  primary: { minHeight: 48, paddingHorizontal: spacing.md, backgroundColor: p.mint, borderRadius: radius.full,
    alignItems: 'center', justifyContent: 'center' },
  primaryText: { ...typography.headline, color: p.ink },
  choice: { borderRadius: radius.full, backgroundColor: p.track, paddingHorizontal: 14,
    minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  warning: { ...typography.subhead, color: colors.warning },
});
