import AsyncStorage from '@react-native-async-storage/async-storage';

const key = 'wenlian.check-ins.v1';

// 保存当地日历日期，跨时区打开时保留原签到日。
export function dayKey(day: Date) {
  return [day.getFullYear(), day.getMonth() + 1, day.getDate()].map(n => String(n).padStart(2, '0')).join('-');
}

function localDate(id: string) {
  const [year, month, day] = id.split('-').map(Number);
  return new Date(year, month - 1, day);
}

async function readDays() {
  const days: unknown = JSON.parse(await AsyncStorage.getItem(key) ?? '[]');
  if (!Array.isArray(days) || !days.every(id => typeof id === 'string' && dayKey(localDate(id)) === id)) {
    throw new Error('签到日期异常');
  }
  return new Set<string>(days);
}

export async function checkIn() {
  const days = await readDays();
  const today = dayKey(new Date());
  if (!days.has(today)) await AsyncStorage.setItem(key, JSON.stringify([...days, today]));
}

export async function readCheckIns() {
  const days = await readDays();
  return { sessions: [...days].map(id => ({ id, name: '训练打卡', startedAt: localDate(id).getTime() })) };
}
