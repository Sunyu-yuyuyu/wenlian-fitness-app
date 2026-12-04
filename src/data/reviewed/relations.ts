// 每个内层组为可替代器械。仅规定批准清单涉及的旧教程变式。
const alternatives: Record<string, Record<string, string[]>> = {
  'pec-deck-fly': { 'pec-deck-machine': ['pec-deck-machine', 'eq-053'] },
  'machine-reverse-fly': { 'pec-deck-machine': ['eq-053', 'eq-094'] },
  'chest-supported-machine-row': { 'chest-supported-row-machine': ['chest-supported-row-machine', 'eq-095'] },
  'lat-pulldown': { 'lat-pulldown-machine': ['lat-pulldown-machine', 'eq-075'] },
  'neutral-lat-pulldown': { 'lat-pulldown-machine': ['lat-pulldown-machine', 'eq-075'] },
  'seated-cable-row': { 'cable-row-station': ['cable-row-station', 'eq-075'] },
  'rope-pushdown': { 'cable-station': ['cable-station', 'cable-column', 'eq-075'] },
  'rack-squat': { 'power-cage': ['power-cage', 'eq-074'] },
  'hack-squat': { 'hack-squat-machine': ['hack-squat-machine', 'eq-101'] },
  'leg-press-calf-raise': { 'seated-leg-press-machine': ['seated-leg-press-machine', 'eq-061'] },
  'upright-cycling': { 'upright-bike': ['upright-bike', 'eq-092'] },
};

const accessories: Record<string, string[]> = {
  'lat-pulldown': ['eq-048'], 'neutral-lat-pulldown': ['eq-049'], 'seated-cable-row': ['eq-049'],
  'face-pull': ['eq-050'], 'cable-overhead-extension': ['eq-050'],
  'straight-pulldown': ['eq-048'], 'cable-curl': ['eq-048'], 'cable-lateral-raise': ['eq-051'],
  'cable-glute-kickback': ['eq-052'], 'cable-fly': ['eq-051'], 'pallof-press': ['eq-051'],
};

export function reviewedOptions(id: string, original: string[][]) {
  const groups = original.map(group => alternatives[id]?.[group[0]] ?? group);
  if (id === 'rope-pushdown') return [...groups, ['eq-050', 'eq-048']];
  return [...groups, ...(accessories[id] ?? []).map(key => [key])];
}

// 配重片、卡箍及辅助用具另行反查，避免将其显示成可代替主体器械的选项。
export function relatedEquipment(id: string, options: string[][]) {
  const ids = options.flat();
  if (ids.includes('olympic-bar') || ids.includes('eq-096') || ids.includes('eq-097')) ids.push('eq-077', 'eq-100');
  if (id === 'ex-096') ids.push('eq-080');
  return [...new Set(ids)];
}
