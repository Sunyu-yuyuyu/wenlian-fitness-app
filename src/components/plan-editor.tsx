import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, ReduceMotion } from 'react-native-reanimated';

import { FrostedLayer, Glass } from '@/components/glass';
import { palette as p, styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/workout';
import type { Exercise } from '@/types/content';
import { validDose, type PlanEntry, type PlanItem } from '@/utils/training-plan';

const reveal = FadeInDown.springify().damping(23).stiffness(220).reduceMotion(ReduceMotion.System);

function Quantity({ label, value, setValue }: {
  label: '重量' | '组数'; value: string; setValue: (value: string) => void;
}) {
  const weight = label === '重量';
  const step = weight ? 2.5 : 1;
  function adjust(delta: number) {
    const current = Number(value.replace(',', '.')) || 0;
    setValue(String(Math.max(weight ? 0 : 1, Math.min(weight ? 999.99 : 99, Math.round((current + delta) * 100) / 100))));
  }
  return <View style={ui.quantity}>
    <Text style={ui.quantityLabel}>{weight ? '重量（kg）' : label}</Text>
    <View style={ui.controls}>
      <Pressable accessibilityRole="button" accessibilityLabel={'减少' + label} onPress={() => adjust(-step)} style={({ pressed }) => [s.more, pressed && s.pressed]}>
        <Glass />
        <Text style={s.heroTitle}>−</Text>
      </Pressable>
      <TextInput accessibilityLabel={label} value={value} inputMode={weight ? 'decimal' : 'numeric'}
        selectTextOnFocus onChangeText={setValue} style={ui.input} selectionColor={p.mint} />
      <Pressable accessibilityRole="button" accessibilityLabel={'增加' + label} onPress={() => adjust(step)} style={({ pressed }) => [s.more, pressed && s.pressed]}>
        <Glass />
        <Text style={s.heroTitle}>＋</Text>
      </Pressable>
    </View>
  </View>;
}

export function PlanEditor({ exercise, entry, save, close, onSaved }: {
  exercise: Exercise; entry?: PlanEntry; save: (item: PlanItem) => Promise<boolean>;
  close: () => void; onSaved?: () => void;
}) {
  const { bottom, top } = useSafeAreaInsets();
  const [weight, setWeight] = useState(String(entry?.kg ?? 0));
  const [count, setCount] = useState(String(entry?.sets ?? (exercise.recommendedSets || 1)));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit() {
    if (busy) return;
    const normalized = weight.trim().replace(',', '.');
    const kg = Number(normalized);
    const sets = Number(count);
    if (!/^\d+(\.\d{1,2})?$/.test(normalized) || !/^\d+$/.test(count.trim()) || !validDose(kg, sets)) {
      setError('重量可填 0–999.99 kg，组数请填 1–99 的整数。');
      return;
    }
    setBusy(true);
    if (await save({ id: exercise.id, kg, sets })) {
      close();
      onSaved?.();
    } else {
      setBusy(false);
      setError('保存失败，请重试。');
    }
  }
  return <Modal transparent animationType="fade" onRequestClose={() => !busy && close()}>
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={ui.overlay}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[ui.center, { paddingTop: top + 12 }]}>
        <Animated.View entering={reveal} style={[ui.sheet, { paddingBottom: Math.max(24, bottom + 8) }]}>
          <FrostedLayer />
          <View style={ui.sheetTitle}>
            <Text accessibilityRole="header" style={[s.title, s.column]}>{entry ? '编辑训练计划' : '加入训练计划'}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="取消" disabled={busy} onPress={close}
              style={({ pressed }) => [s.more, pressed && s.pressed]}>
              <Glass /><Text style={s.title}>×</Text>
            </Pressable>
          </View>
          <Text style={s.label}>{exercise.name}</Text>
          <View style={ui.quantities}>
            <Quantity label="重量" value={weight} setValue={setWeight} />
            <View style={ui.rule} />
            <Quantity label="组数" value={count} setValue={setCount} />
          </View>
          <Text style={s.sub}>无额外负重填 0，可直接输入小数。计划仅保存在本机。</Text>
          {!!error && <Text style={ui.warning} accessibilityLiveRegion="polite">{error}</Text>}
          <Pressable accessibilityRole="button" disabled={busy} onPress={submit}
            style={({ pressed }) => [ui.primary, (busy || pressed) && s.pressed]}>
            <Text style={ui.actionText}>{busy ? '保存中…' : entry ? '保存修改' : '确认加入'}</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  </Modal>;
}
