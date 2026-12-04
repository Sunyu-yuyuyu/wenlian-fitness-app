import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { findExercise } from './content';

const storageKey = 'wenlian.training-plan.v1';
let pending = Promise.resolve();

async function readPlan(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(storageKey);
  const ids: unknown = raw ? JSON.parse(raw) : [];
  if (!Array.isArray(ids)) throw new Error('训练计划格式异常');
  return [...new Set(ids.filter((id): id is string => typeof id === 'string' && !!findExercise(id)))];
}

export function useTrainingPlan() {
  const [ids, setIds] = useState<string[]>();
  const [error, setError] = useState('');
  useFocusEffect(useCallback(() => {
    let active = true;
    pending.then(readPlan).then(plan => {
      if (active) { setIds(plan); setError(''); }
    }).catch(() => { if (active) setError('读取计划失败，请重新打开此页。'); });
    return () => { active = false; };
  }, []));

  function change(id: string, include: boolean) {
    const write = pending.then(async () => {
      const current = await readPlan();
      const next = include ? [...new Set([...current, id])] : current.filter(key => key !== id);
      await AsyncStorage.setItem(storageKey, JSON.stringify(next));
      setIds(next);
      setError('');
    });
    pending = write.catch(() => setError('保存失败，请重试。'));
  }
  return { ids, change, error };
}
