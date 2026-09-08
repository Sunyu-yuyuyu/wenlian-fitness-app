import type { TextStyle } from 'react-native';

import { colors } from './colors';

export const typography = {
  largeTitle: {
    color: colors.label,
    fontSize: 34,
    fontWeight: '700',
    lineHeight: 41,
  },
  title: {
    color: colors.label,
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 31,
  },
  headline: {
    color: colors.label,
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 22,
  },
  body: {
    color: colors.label,
    fontSize: 17,
    fontWeight: '400',
    lineHeight: 25,
  },
  subhead: {
    color: colors.secondaryLabel,
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 21,
  },
  caption: {
    color: colors.secondaryLabel,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
} as const satisfies Record<string, TextStyle>;
