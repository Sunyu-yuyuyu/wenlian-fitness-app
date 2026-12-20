// 仅在 Node 测试进程中构造记录。沿用地图校验脚本的本地目录加载方式。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (mod, file) => {
  mod._compile(ts.transpile(fs.readFileSync(file, 'utf8').replaceAll("'@/", "'" + require('node:path').resolve(__dirname, '../src') + '/'), {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
  }), file);
};
require.extensions['.jpg'] = (mod, file) => { mod.exports = file; };
const { aggregate, periodStart } = require('../src/screens/home/dashboard.ts');
const { findExercise, findMuscle } = require('../src/utils/content.ts');

const now = new Date(2026, 2, 8, 23, 50);
assert.deepEqual(periodStart(now, 'week'), new Date(2026, 2, 2));
assert.deepEqual(periodStart(now, 'week', 1), new Date(2026, 2, 9));
assert.deepEqual(periodStart(new Date(2026, 0, 1), 'week'), new Date(2025, 11, 29));
assert.deepEqual(periodStart(new Date(2026, 0, 31), 'month', -1), new Date(2025, 11, 1));
assert.equal(aggregate(undefined, now, 'week').current.count, undefined);
assert.equal(aggregate(undefined, new Date(2024, 1, 1), 'month').end.getDate(), 29);
const set = { exerciseId: 'seated-machine-chest-press', completed: true, load: 'external', kg: 12.5, reps: 8 };
const startedAt = new Date(2026, 2, 2).getTime();
const first = { id: 'first', startedAt, endedAt: startedAt + 120000, sets: [
  set, { ...set, load: 'assisted' }, { ...set, load: 'bodyweight' }, { ...set, completed: false },
  { ...set, reps: 0 }, { ...set, kg: -2, exerciseId: 'seated-leg-curl' },
] };
const sessions = [
  first, first, { id: 'second', startedAt: startedAt + 300000, durationMs: 60000, sets: [set] },
  { id: 'previous', startedAt: startedAt - 1 }, { id: 'future', startedAt: now.getTime() + 1 },
  ...Array.from({ length: 7 }, (_, i) => ({ id: 'old' + i, startedAt: +new Date(2026, 1, i + 1) })),
];
const week = aggregate({ sessions, goals: { week: 3 } }, now, 'week');
assert.equal(week.current.count, 2);
assert.equal(week.current.days, 1);
assert.equal(week.current.sets, 5);
assert.equal(week.current.volume, 200);
assert.equal(week.current.duration, 180000);
assert.equal(week.difference, 1);
assert.equal(week.goal, 3);
assert.equal(week.trend.length, 7);
assert.deepEqual(week.current.groups, [['胸', 4], [findMuscle(findExercise('seated-leg-curl').primaryMuscles[0]).name, 1]]);
assert.equal(week.recent.length, 5);
assert.equal(week.recent[0].id, 'second');
assert.equal(week.recent[1].exercises, 2);
const month = aggregate({ sessions }, now, 'month');
assert.equal(month.current.count, 3);
assert.equal(month.current.duration, undefined);
assert.equal(month.current.sets, undefined);
assert.equal(month.goal, undefined);
assert.equal(month.trend[5].count, 7);
console.log('首页周期、去重、有效组、负重、时长、主肌群和最近训练通过', process.env.TZ);
