import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { findExercise, findMuscle } from './content';

const planKey = 'wenlian.training-plan.v2';
const favoritesKey = 'wenlian.favorites.v1';
let pending = Promise.resolve();

export type PlanItem = { id: string; kg: number; sets: number };
export type PlanEntry = PlanItem | { id: string; kg: null; sets: null };

export function validDose(kg: number, sets: number) {
  return Number.isFinite(kg) && kg >= 0 && kg <= 999.99 && Number(kg.toFixed(2)) === kg
    && Number.isInteger(sets) && sets >= 1 && sets <= 99;
}

export function planDose(item: PlanEntry) {
  return item.sets === null ? '待设置' : item.sets + ' 组 · ' + item.kg + ' kg';
}

export function summarizePlan(entries: PlanEntry[]) {
  const muscles = new Map<string, number>();
  let sets = 0;
  let missing = 0;
  for (const entry of entries) {
    if (entry.sets === null) { missing++; continue; }
    sets += entry.sets;
    const id = findExercise(entry.id)?.primaryMuscles[0];
    const name = id && findMuscle(id)?.name;
    if (name) muscles.set(name, (muscles.get(name) ?? 0) + entry.sets);
  }
  return { sets, missing, groups: [...muscles.entries()].sort((a, b) => b[1] - a[1]) };
}

async function readIds(key: string): Promise<string[]> {
  const ids: unknown = JSON.parse(await AsyncStorage.getItem(key) ?? '[]');
  if (!Array.isArray(ids)) throw new Error('动作列表格式异常');
  return [...new Set(ids.filter((id): id is string => typeof id === 'string' && !!findExercise(id)))];
}

async function readPlan(): Promise<PlanEntry[]> {
  const raw = await AsyncStorage.getItem(planKey);
  if (raw === null) {
    const ids = await readIds('wenlian.training-plan.v1');
    return ids.map(id => ({ id, kg: null, sets: null }));
  }
  const entries: unknown = JSON.parse(raw);
  if (!Array.isArray(entries)) throw new Error('计划格式异常');
  const plan = new Map<string, PlanEntry>();
  for (const item of entries) {
    if (!item || typeof item.id !== 'string' ||
      (!(item.kg === null && item.sets === null) && !validDose(item.kg, item.sets))) throw new Error('计划内容异常');
    if (findExercise(item.id)) plan.set(item.id, item);
  }
  return [...plan.values()];
}

function readFavorites() { return readIds(favoritesKey); }

// 按顺序读取最新版本再修改，避免连续操作时旧快照覆盖刚加入的动作。
function useExerciseList<T>(key: string, read: () => Promise<T[]>) {
  const [items, setItems] = useState<T[]>();
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  useFocusEffect(useCallback(() => {
    let active = true;
    pending.then(read).then(list => {
      if (active) { setItems(list); setError(''); }
    }).catch(() => {
      if (active) {
        setItems(undefined);
        setError(key === planKey ? '读取计划失败，请重试。' : '读取收藏失败，请重新打开此页。');
      }
    });
    return () => { active = false; };
  }, [read, key, attempt]));

  function update(change: (list: T[]) => T[]) {
    const write = pending.then(async () => {
      const next = change(await read());
      await AsyncStorage.setItem(key, JSON.stringify(next));
      setItems(next);
      setError('');
      return true;
    }).catch(() => {
      setError('保存失败，请重试。');
      return false;
    });
    pending = write.then(() => undefined);
    return write;
  }
  return { items, update, error, retry: () => setAttempt(v => v + 1) };
}

export function useTrainingPlan() {
  const { items, update, error, retry } = useExerciseList(planKey, readPlan);
  function save(item: PlanItem) {
    return update(list => list.some(e => e.id === item.id)
      ? list.map(e => e.id === item.id ? item : e) : [...list, item]);
  }
  const remove = (id: string) => update(list => list.filter(item => item.id !== id));
  return { items, save, remove, error, retry };
}

export function useFavorites() {
  const { items: ids, update, error } = useExerciseList(favoritesKey, readFavorites);
  function change(id: string, include: boolean) {
    return update(list => include ? [...new Set([...list, id])] : list.filter(key => key !== id));
  }
  return { ids, change, error };
}
