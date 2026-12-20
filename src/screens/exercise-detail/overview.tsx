import { useState, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { ExerciseIcon } from '@/components/exercise-page';
import { findRegion, type RegionId } from '@/data/anatomy/regions';
import { levelOrder } from '@/data/learning-guidance';
import { Icon } from '@/screens/home/graphics';
import { styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/exercise';
import type { Exercise } from '@/types/content';
import { findEquipment, findMuscle } from '@/utils/content';
import { difficultyLabels, formatExerciseDose } from '@/utils/exercise-dose';
import { TargetDiagram } from './target-diagram';

export function regionNames(ids: readonly RegionId[]) {
  return ids.map(id => findRegion(id)?.name).join('、');
}

function Target({ label, value }: { label: string; value: string }) {
  return value ? <View style={[s.row, ui.target]}>
    <Text style={ui.targetLabel}>{label}</Text>
    <Text style={[ui.body, s.column]}>{value}</Text>
  </View> : null;
}

export function ExerciseOverview({ exercise, preview }: { exercise: Exercise; preview?: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const { anatomy, review } = exercise;
  const part = review?.reviewId.startsWith('EX-') ? review.classification.split(' · ')[0]
    : findMuscle(exercise.primaryMuscles[0])?.name ?? '训练辅助';
  const equipment = exercise.equipmentOptions.map(options =>
    options.map(id => findEquipment(id)?.name).join('或')).join(' ＋ ');

  return <>
    <View style={s.split}>
      <View style={[s.row, { flexWrap: 'wrap' }]}>
        <Text style={s.label}>{part}</Text>
        <View style={ui.signal}>
          {[0, 1, 2, 3].map(level => <View key={level} style={[ui.bar, { height: 5 + level * 4 },
            level <= levelOrder[exercise.difficulty] && s.bright]} />)}
        </View>
        <Text style={s.label}>{difficultyLabels[exercise.difficulty]}</Text>
      </View>
      <View style={s.row}>
        <Icon name="sets" size={17} />
        <Text style={s.sub}>组次参考</Text><Text style={s.label}>{formatExerciseDose(exercise)}</Text>
      </View>
    </View>
    {preview}
    <View style={[s.panel, ui.hero]}>
      <View style={s.row}>
        <Icon name="muscle" />
        <View style={[s.column, ui.group]}>
          <Text style={s.sub}>主要目标</Text>
          <Text style={ui.fact}>{review?.primaryLabel ?? (regionNames(anatomy.primary) || part)}</Text>
        </View>
        <TargetDiagram primary={anatomy.primary} emphasis={anatomy.emphasis} />
      </View>
      <View style={[s.row, ui.rule]}>
        <Icon name="volume" />
        <Text style={s.sub}>器械或用品</Text>
        <Text style={[ui.fact, s.column]}>{equipment || exercise.recognition || '徒手'}</Text>
      </View>
      {review?.reviewId.startsWith('EQ-') && exercise.recognition !== equipment && <Text style={ui.secondary}>{exercise.recognition}</Text>}
      <Pressable accessibilityRole="button" accessibilityState={{ expanded }} onPress={() => setExpanded(!expanded)}
        style={({ pressed }) => [s.row, ui.disclosure, pressed && s.pressed]}>
        <Text style={[s.option, s.accent, s.column]}>{expanded ? '收起训练详情' : '查看目标肌肉与动作类型'}</Text>
        <ExerciseIcon name={expanded ? 'up' : 'down'} />
      </Pressable>
      {expanded && <View>
        <Target label="训练侧重" value={regionNames(anatomy.emphasis)} />
        <Text style={ui.summary}>{exercise.deepKnowledge[0]?.body}</Text>
        <Target label="次要参与" value={review?.secondaryLabel ?? regionNames(anatomy.secondary)} />
        <Target label="动作类型" value={anatomy.movement} />
      </View>}
    </View>
  </>;
}
