import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { AppState } from 'react-native';
import { aggregate, type History, type Period } from './dashboard';

export type ReadHistory = () => Promise<History>;
type Source = { status: 'loading' | 'unavailable' | 'error' } | { status: 'ready'; history: History };

// Expo 静态导出时没有用户的时区。聚焦后再读取本地日期，午夜及回到前台时刷新。
export function useDashboard(period: Period, readHistory?: ReadHistory) {
  const [now, setNow] = useState<Date>();
  const [source, setSource] = useState<Source>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  useFocusEffect(useCallback(() => {
    let timer: ReturnType<typeof setTimeout>;
    let revision = 0;
    function refresh() {
      clearTimeout(timer);
      const date = new Date();
      const midnight = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
      timer = setTimeout(refresh, midnight.getTime() - date.getTime());
      setNow(date);
      if (!readHistory) {
        setSource({ status: 'unavailable' });
        return;
      }
      const request = ++revision;
      setSource({ status: 'loading' });
      Promise.resolve().then(readHistory).then(history => {
        if (request === revision) setSource({ status: 'ready', history });
      }).catch(() => {
        if (request === revision) setSource({ status: 'error' });
      });
    }
    refresh();
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') refresh();
    });
    return () => {
      revision++;
      subscription.remove();
      clearTimeout(timer);
    };
  }, [readHistory, attempt]));

  const result = useMemo(() => {
    if (!now) return { status: 'loading' as const };
    try {
      return { status: source.status, data: aggregate(source.status === 'ready' ? source.history : undefined, now, period) };
    } catch {
      return { status: 'error' as const, data: aggregate(undefined, now, period) };
    }
  }, [now, period, source]);
  return { ...result, now, retry: () => setAttempt(value => value + 1) };
}
