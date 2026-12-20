import { findExercise, findMuscle } from '../../utils/content';

export type Period = 'week' | 'month';

// 首页只接收已完成的训练。本机打卡只提供日期，不包含完成组。
// 不从计划 ID、教学进度或推荐组次推断完成情况。时间均为 Unix 毫秒。
export type CompletedSession = {
  id: string;
  startedAt: number;
  name?: string;
  durationMs?: number;
  endedAt?: number;
  sets?: readonly {
    exerciseId: string;
    completed: boolean;
    load?: 'external' | 'assisted' | 'bodyweight';
    kg?: number;
    reps?: number;
  }[];
};

export type History = {
  sessions: readonly CompletedSession[];
  goals?: Partial<Record<Period, number>>;
};

export function periodStart(date: Date, period: Period, offset = 0) {
  const year = date.getFullYear();
  const month = date.getMonth();
  // 用本地日历运算，跨夏令时的一周未必恰好有 168 小时。
  return period === 'month'
    ? new Date(year, month + offset, 1)
    : new Date(year, month, date.getDate() - (date.getDay() + 6) % 7 + offset * 7);
}

export function shortDate(date: Date) {
  return (date.getMonth() + 1) + '/' + date.getDate();
}

function duration(session: CompletedSession) {
  const ms = session.durationMs ?? ((session.endedAt ?? NaN) - session.startedAt);
  return Number.isFinite(ms) && ms > 0 ? ms : undefined;
}

function validSets(session: CompletedSession) {
  return session.sets?.filter(set => set.completed && set.exerciseId &&
    (set.reps === undefined || (Number.isInteger(set.reps) && set.reps > 0)));
}

function sum(values: (number | undefined)[]) {
  // 不把只有部分记录的时长、组数当成完整周期合计。
  if (!values.length || values.includes(undefined)) return undefined;
  return values.reduce<number>((total, value) => total + (value ?? 0), 0);
}

function summarize(sessions: CompletedSession[]) {
  const days = new Set<string>();
  const groups = new Map<string, number>();
  const setCounts: (number | undefined)[] = [];
  let volume: number | undefined;
  for (const session of sessions) {
    days.add(new Date(session.startedAt).toDateString());
    const sets = validSets(session);
    setCounts.push(sets?.length);
    for (const set of sets ?? []) {
      if (set.load === 'external' && set.kg && Number.isFinite(set.kg) && set.kg > 0 && set.reps) {
        volume = (volume ?? 0) + set.kg * set.reps;
      }
      // 目录将所属组排在 primaryMuscles 首位。每组只归属一次。
      const primary = findExercise(set.exerciseId)?.primaryMuscles[0];
      const name = primary && findMuscle(primary)?.name;
      if (name) groups.set(name, (groups.get(name) ?? 0) + 1);
    }
  }
  return {
    count: sessions.length || undefined,
    days: days.size || undefined,
    dates: [...days],
    duration: sum(sessions.map(duration)),
    sets: sum(setCounts),
    volume,
    groups: [...groups.entries()].sort((a, b) => b[1] - a[1]),
  };
}

export function aggregate(history: History | undefined, now: Date, period: Period) {
  const buckets = Array.from({ length: 7 }, (_, index) => ({
    start: periodStart(now, period, index - 6),
    sessions: [] as CompletedSession[],
  }));
  const recent: CompletedSession[] = [];
  const seen = new Set<string>();
  for (const session of history?.sessions ?? []) {
    if (!session.id || seen.has(session.id) || !Number.isFinite(session.startedAt) || session.startedAt > now.getTime()) continue;
    seen.add(session.id);
    const bucket = buckets.findLast(item => session.startedAt >= item.start.getTime());
    bucket?.sessions.push(session);
    // 最近训练跨周期展示，只维护最近五条，避免对全部历史排序。
    if (recent.length < 5 || session.startedAt > recent[4].startedAt) {
      recent.push(session);
      recent.sort((a, b) => b.startedAt - a.startedAt);
      recent.length = Math.min(5, recent.length);
    }
  }
  const trend = buckets.map(({ start, sessions }) => ({ start, ...summarize(sessions) }));
  const current = trend[6];
  const previous = trend[5].count;
  const goal = history?.goals?.[period];
  const end = periodStart(now, period, 1);
  end.setDate(end.getDate() - 1);
  return {
    current, trend, end,
    goal: goal && Number.isInteger(goal) && goal > 0 ? goal : undefined,
    difference: previous && current.count ? current.count - previous : undefined,
    recent: recent.map(session => {
      const sets = validSets(session);
      const first = sets?.[0];
      return {
        id: session.id, date: new Date(session.startedAt),
        name: session.name || (first && findExercise(first.exerciseId)?.name) || '训练',
        exercises: sets && new Set(sets.map(set => set.exerciseId)).size,
        sets: sets?.length, duration: duration(session),
      };
    }),
  };
}

export type Dashboard = ReturnType<typeof aggregate>;
