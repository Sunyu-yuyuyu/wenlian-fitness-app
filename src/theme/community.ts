import { StyleSheet } from 'react-native';
import { radius, typography } from '@/theme';
import { palette as p } from './dashboard';

export const ui = StyleSheet.create({
  primary: { minHeight: 44, paddingHorizontal: 18, backgroundColor: p.mint, borderRadius: radius.full,
    flexDirection: 'row', gap: 7, alignItems: 'center', justifyContent: 'center' },
  primaryText: { ...typography.subhead, color: p.ink, fontWeight: '700' },
  input: { ...typography.body, borderWidth: 1, borderColor: p.track, borderRadius: radius.md,
    backgroundColor: p.background, paddingHorizontal: 12, paddingVertical: 11, minHeight: 48 },
  header: { minHeight: 44 },
  hero: { gap: 14, alignItems: 'flex-start', justifyContent: 'center', minHeight: 154 },
  intro: { ...typography.title, fontSize: 22, lineHeight: 30, color: '#fff', maxWidth: '70%' },
  card: { gap: 12, paddingBottom: 4 },
  author: { ...typography.subhead, color: p.light, fontWeight: '600', flexShrink: 1 },
  avatar: { width: 34, height: 34, backgroundColor: p.softMint, borderRadius: 17,
    alignItems: 'center', justifyContent: 'center' },
  cover: { filter: 'hue-rotate(85deg)', width: 80, height: 80, borderRadius: radius.md, backgroundColor: p.shade },
  body: { ...typography.body, fontSize: 15, lineHeight: 24, color: '#CFD8DF' },
  tags: { gap: 12, flexWrap: 'wrap', flexDirection: 'row' },
  actions: { borderTopWidth: 1, borderTopColor: p.edge, gap: 4 },
  field: { gap: 8 },
  danger: { color: '#FFAD99' },
  coverChoice: { padding: 3, borderWidth: 2, borderRadius: radius.md, borderColor: 'transparent', gap: 4 },
  thumbnail: { filter: 'hue-rotate(85deg)', width: '100%', height: 64, borderRadius: radius.sm },
});
