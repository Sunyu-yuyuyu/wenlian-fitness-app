import { Text, View } from 'react-native';

import { ExerciseIcon } from '@/components/exercise-page';
import { colors } from '@/theme';
import { styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/exercise';

export const exerciseStopNote = '遇到疼痛、头晕或器械异响、松动等异常，先停止。能安全回位时再回位；器械卡住或不稳时，请工作人员帮忙。';

export function ExerciseCautions({ items }: { items: string[] }) {
  if (!items.length) return null;
  return <View style={ui.notice}>
    <ExerciseIcon name="warning" color={colors.warning} />
    <View style={[s.column, ui.group]}>
      <Text style={[s.heroTitle, { color: colors.warning }]}>注意</Text>
      {items.map((item, index) => <Text key={index} accessibilityLabel={'注意，' + item} selectable style={ui.warning}>{item}</Text>)}
    </View>
  </View>;
}
