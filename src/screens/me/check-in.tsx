import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { periodStart } from '@/screens/home/dashboard';
import { useDashboard } from '@/screens/home/use-dashboard';
import { styles as s } from '@/theme/dashboard';
import { ui } from '@/theme/workout';
import { checkIn, readCheckIns } from '@/utils/check-ins';

export function CheckInCard() {
  const { data, now, status, retry } = useDashboard('week', readCheckIns);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const dates = data?.current.dates ?? [];
  const done = !!now && dates.includes(now.toDateString());
  async function sign() {
    if (done || busy) return;
    setBusy(true);
    setFailed(false);
    try {
      await checkIn();
      retry();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const monday = now && periodStart(now, 'week');
  return <View style={s.panel}>
    <View style={s.split}>
      <View style={ui.group}>
        <Text style={s.title}>训练打卡</Text>
        <Text style={s.sub} accessibilityLiveRegion="polite">{status === 'ready' ? '本周已训练 ' + dates.length + ' 天' : '每天计一次'}</Text>
      </View>
      <Pressable accessibilityRole="button" disabled={busy || done || status === 'loading'} onPress={status === 'error' ? retry : sign}
        style={({ pressed }) => [ui.primary, (busy || pressed) && s.pressed]}>
        <Text style={ui.actionText}>
          {status === 'error' ? '读取失败，重试' : done ? '✓ 今日已打卡' : busy ? '打卡中…' : '今日打卡'}
        </Text>
      </Pressable>
    </View>
    {monday && <View style={s.row}>
      {Array.from('一二三四五六日').map((label, index) => {
        const day = new Date(monday);
        day.setDate(day.getDate() + index);
        const checked = dates.includes(day.toDateString());
        return <View style={ui.day} key={label} accessible accessibilityLabel={'周' + label + (checked ? '已打卡' : '未打卡')}>
          <Text style={s.sub}>{label}</Text>
          <View style={[ui.dot, day.toDateString() === now?.toDateString() && ui.today, checked && s.bright]}>
            <Text style={[s.sub, checked && ui.actionText]}>{checked ? '✓' : day.getDate()}</Text>
          </View>
        </View>;
      })}
    </View>}
    <Text style={failed ? ui.warning : s.sub}>{failed ? '打卡保存失败，请重试。' : '训练后打卡，每天只计 1 个训练日。'}</Text>
  </View>;
}
