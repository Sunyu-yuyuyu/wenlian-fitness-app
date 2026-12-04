// Each inner list contains alternatives. Separate lists are used together.
export function equipmentOptions(exerciseId: string, ids: string[]): string[][] {
  if (exerciseId === 'goblet-squat') return [['kettlebell', 'dumbbells']];
  if (exerciseId === 'barbell-curl') return [['fixed-barbell', 'olympic-bar']];
  if (ids.includes('cable-column') && ids.includes('cable-station')) return [ids];
  return ids.map(id => {
    if (id === 'dumbbells') return [id, 'adjustable-dumbbells'];
    if (id === 'cable-station' && exerciseId !== 'cable-fly') return [id, 'cable-column'];
    return [id];
  });
}
