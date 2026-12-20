import { StyleSheet } from 'react-native';
import { radius, spacing, typography } from '@/theme';
import { palette as p } from './dashboard';

export const ui = StyleSheet.create({
  columns: { alignItems: 'flex-start' },
  mapColumn: { width: '46%' },
  map: { gap: spacing.sm },
  center: { alignItems: 'center', gap: spacing.sm },
  summary: { gap: spacing.sm },
  name: { ...typography.title, fontSize: 23, lineHeight: 30 },
  description: { ...typography.subhead, lineHeight: 23, color: p.muted },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  field: { gap: spacing.sm },
  choice: { minHeight: 44, maxWidth: '100%', paddingHorizontal: 12, paddingVertical: spacing.xs,
    justifyContent: 'center', alignItems: 'center', borderRadius: radius.full, backgroundColor: p.track },
  group: { gap: 12 },
});
