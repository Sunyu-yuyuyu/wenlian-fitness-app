import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

export const experienceLevels = ['刚开始', '半年以内', '半年至一年', '一年以上'];
export const goals = ['养成习惯', '增强力量', '增肌', '减脂', '提升耐力', '改善体态'];
export const avatars = ['个人', '哑铃', '闪电', '山峰'] as const;

export type Profile = {
  nickname: string;
  experience: string;
  avatar: typeof avatars[number];
  bio: string;
  goal: string;
  weekly: number;
  order: 'recent' | 'level';
  period: 'week' | 'month';
};

const storageKey = 'wenlian.profile.v1';
const empty: Profile = {
  nickname: '', experience: '', avatar: '个人', bio: '', goal: '',
  weekly: 0, order: 'recent', period: 'week',
};

async function readProfile(): Promise<Profile> {
  const raw = await AsyncStorage.getItem(storageKey);
  if (raw === null) return empty;
  const data = JSON.parse(raw);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('资料格式异常');
  const profile: Profile = { ...empty, ...data };
  if (Object.keys(empty).some(key => typeof profile[key as keyof Profile] !== typeof empty[key as keyof Profile])
    || (profile.experience && !experienceLevels.includes(profile.experience))
    || (profile.goal && !goals.includes(profile.goal))
    || !Number.isInteger(profile.weekly) || profile.weekly < 0 || profile.weekly > 7
    || !['week', 'month'].includes(profile.period) || !['recent', 'level'].includes(profile.order)
    || !avatars.includes(profile.avatar)) throw new Error('资料格式异常');
  return profile;
}

export async function saveProfile(changes: Partial<Profile>) {
  const current = await readProfile();
  await AsyncStorage.setItem(storageKey, JSON.stringify({ ...current, ...changes }));
}

export function useProfile() {
  const [profile, setProfile] = useState<Profile>();
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useFocusEffect(useCallback(() => {
    let active = true;
    readProfile().then(value => {
      if (active) { setProfile(value); setError(false); }
    }).catch(() => {
      if (active) { setProfile(undefined); setError(true); }
    });
    return () => { active = false; };
  }, [attempt]));
  return { profile, error, retry: () => setAttempt(value => value + 1) };
}
