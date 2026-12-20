import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { firstVisitIds } from '@/data/learning-guidance';
import { ExerciseCard } from '@/screens/muscle-detail/exercise-card';
import { findExercise } from '@/utils/content';
import { styles as s } from '@/theme/dashboard';
import { Icon } from './graphics';

export function Shortcuts({ close }: { close: () => void }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return <View style={s.panel}>
    {([
      ['搜索器械或动作', '/equipment?focus=search'],
      ['认识器械', '/equipment'],
      ['按部位练', '/explore'],
    ] as const).map(([label, href]) =>
      <Pressable key={href} accessibilityRole="button" accessibilityLabel={label}
        onPress={() => { close(); router.navigate(href); }}
        style={({ pressed }) => [s.link, s.split, pressed && s.pressed]}>
        <ThemedText variant="headline">{label}</ThemedText><Icon name="arrow" size={18} />
      </Pressable>)}
    <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen(!open)}
      style={({ pressed }) => [s.link, s.split, pressed && s.pressed]}>
      <ThemedText variant="headline">第一次来健身房</ThemedText>
      <ThemedText style={s.accent}>{open ? '收起 −' : '从这里开始 ＋'}</ThemedText>
    </Pressable>
    {open && <>
      <ThemedText>先选一台能坐稳、有支撑的机器。今天只学一个动作就好。</ThemedText>
      <ThemedText variant="subhead">先看机身示意，确认座椅能锁稳，知道怎样停下。找不到调节件或最轻档也难控制，请工作人员现场演示。疼痛或头晕就停下。</ThemedText>
      {firstVisitIds.map(id => <ExerciseCard key={id} exercise={findExercise(id)!} fromHome />)}
    </>}
  </View>;
}
