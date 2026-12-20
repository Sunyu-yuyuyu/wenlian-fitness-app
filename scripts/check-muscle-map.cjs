// Load the local content catalog in Node without starting Metro or a simulator.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ts = require('typescript');

require.extensions['.ts'] = (mod, filename) => {
  const options = { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 };
  mod._compile(ts.transpile(fs.readFileSync(filename, 'utf8'), options), filename);
};
require.extensions['.jpg'] = (mod, filename) => { mod.exports = filename; };

const { regions } = require('../src/data/anatomy/regions.ts');
const { exerciseTargets } = require('../src/data/anatomy/exercise-targets.ts');
const { exercises } = require('../src/data/exercises.ts');
const { equipment } = require('../src/data/equipment.ts');
const { libraryIllustrations } = require('../src/data/exercise-illustrations-library.ts');
const { musclePaths } = require('../src/screens/explore/anatomy-paths.ts');

const regionsById = new Map(regions.map(region => [region.id, region]));
const exerciseIds = exercises.map(exercise => exercise.id);
const covered = new Set();
const hashes = new Set();
let primaryCount = 0;
let secondaryCount = 0;
let emphasisCount = 0;

assert.equal(regionsById.size, regions.length, '肌肉 ID 重复');
assert.equal(new Set(exerciseIds).size, exercises.length, '动作 ID 重复');
assert.deepEqual(Object.keys(musclePaths).sort(), [...regionsById.keys()].sort(), '地图轮廓与肌肉 ID 不一致');
assert.deepEqual(Object.keys(exerciseTargets).sort(), [...exerciseIds].sort(), '动作关联表与动作库不一致');
for (const exercise of exercises) {
  const { id, anatomy, demoMedia } = exercise;
  assert(anatomy.movement && (anatomy.primary.length || exercise.review?.reviewId === 'EQ-087'), id + ' 缺少动作类型或主要目标');
  primaryCount += anatomy.primary.length;
  secondaryCount += anatomy.secondary.length;
  emphasisCount += anatomy.emphasis.length;
  const targets = [...anatomy.primary, ...anatomy.secondary];
  assert.equal(new Set(targets).size, targets.length, id + ' 主要和次要目标重复');
  for (const region of targets) {
    assert(regionsById.has(region), id + ' 含未知肌肉 ' + region);
    covered.add(region);
  }
  assert(anatomy.emphasis.every(region => anatomy.primary.includes(region)), id + ' 训练强调须属于主要目标');
  assert(exercise.equipmentIds.every(station => equipment.some(item =>
    item.id === station && item.exerciseIds.includes(id))), id + ' 器械关联不完整');
  assert(exercise.alternativeExerciseIds.every(other => other !== id && exerciseIds.includes(other)), id + ' 替代动作无效');
  const gallery = libraryIllustrations[id];
  const angles = gallery.rear ? ['side', 'rear'] : ['side'];
  assert(exercise.steps.length && exercise.steps.every((step, i) => step.instruction &&
    (step.illustration ? angles.every(angle => gallery[angle][step.illustration]) :
      !gallery.rear && i === exercise.steps.length - 1)), id + ' 教学步骤缺图文');
  assert.equal(demoMedia?.assetId, id, id + ' 图集关联错误');
  for (const angle of angles) {
    for (const stage of ['setup', 'start', 'move']) {
      const file = gallery[angle][stage].source;
      const hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
      // A single-view lesson may explicitly reuse the equipment identification photo.
      if (!gallery.rear && stage === 'setup') continue;
      assert(!hashes.has(hash), '插图重复 ' + path.basename(file));
      hashes.add(hash);
    }
  }
}
assert.deepEqual([...covered].sort(), [...regionsById.keys()].sort(), '存在没有关联动作的肌肉');
for (const id of ['incline-machine-chest-press', 'incline-dumbbell-press']) {
  assert.deepEqual(exerciseTargets[id].primary, ['pec-clavicular'], id + ' 应以胸大肌锁骨部为主要目标');
}
console.log('主要目标 %d 条，次要参与 %d 条，训练强调 %d 条。', primaryCount, secondaryCount, emphasisCount);
console.log('肌肉地图验证通过：%d 个区域，%d 个动作，%d 张独立插图。', regions.length, exercises.length, hashes.size);

const { matchesEquipment, equipmentTypes, bodyParts } = require('../src/data/equipment.ts');
const cardHashes = new Set();
assert.equal(new Set(equipment.map(item => item.id)).size, equipment.length);
assert.equal(new Set(equipment.map(item => item.name)).size, equipment.length);
for (const item of equipment) {
  assert(item.aliases.length && item.description && item.safety.length && item.adjustmentSteps.length, item.name);
  assert(item.recognitionTips.length && (item.primaryRegions.length || item.review?.reviewId === 'EQ-087') && equipmentTypes[item.category]);
  assert.deepEqual(item.exerciseIds, exercises.filter(e => e.equipmentIds.includes(item.id)).map(e => e.id));
  assert(item.secondaryRegions.every(id => !item.primaryRegions.includes(id)));
  const hash = crypto.createHash('sha256').update(fs.readFileSync(item.imageSource)).digest('hex');
  assert(!cardHashes.has(hash), item.name + ' 展示图重复');
  cardHashes.add(hash);
  for (const term of [item.name, ...item.aliases, ...item.exerciseIds.map(id => exercises.find(e => e.id === id).name)]) {
    assert(matchesEquipment(item, term), item.name + ' 搜索遗漏 ' + term);
  }
  for (const part of bodyParts) for (const type of Object.keys(equipmentTypes)) {
    assert.equal(matchesEquipment(item, '', part, type), item.category === type && item.bodyParts.includes(part));
  }
}
for (const id of ['lat-pulldown-machine', 'cable-station', 'cable-column', 'eq-075']) {
  assert(matchesEquipment(equipment.find(item => item.id === id), '下拉'));
}
assert(!matchesEquipment(equipment.find(item => item.id === 'treadmill'), '下拉'));
for (const exercise of exercises) assert(exercise.breathing && exercise.correction && exercise.sources.length, exercise.id);
console.log('器械详情 %d 项，动作关联 %d 条。', equipment.length, equipment.flatMap(item => item.exerciseIds).length);

const { findExerciseIllustrations } = require('../src/data/exercise-illustrations.ts');
const goblet = exercises.find(exercise => exercise.id === 'goblet-squat');
const dumbbellDemo = findExerciseIllustrations(goblet, 'dumbbells');
for (const stage of ['start', 'move']) {
  const file = dumbbellDemo.side[stage].source;
  const hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  assert(!hashes.has(hash), '哑铃变式图片重复');
  hashes.add(hash);
}
assert(equipment.every(item => item.englishName && matchesEquipment(item, item.englishName.toLowerCase())));
assert.deepEqual(equipment.filter(item => matchesEquipment(item, '脚踝绑带')).map(item => item.id), ['cable-station', 'cable-column', 'eq-052']);
assert.deepEqual(exercises.find(e => e.id === 'cable-fly').equipmentOptions, [['cable-station'], ['eq-051']]);
assert.deepEqual(exercises.find(e => e.id === 'rack-squat').equipmentOptions, [['power-cage', 'eq-074'], ['olympic-bar']]);
assert.deepEqual(goblet.equipmentOptions, [['kettlebell', 'dumbbells']]);

function confirmedCards(file) {
  const doc = fs.readFileSync(path.resolve(__dirname, '../docs/research', file + '_CANDIDATES.md'), 'utf8');
  return [...doc.matchAll(/^### ((?:EQ|EX)-\d+) · (.+)\n([\s\S]*?)(?=^### |(?![\s\S]))/gm)].map(([, id, name, body]) => {
    assert.deepEqual([...body.matchAll(/^- \[[xX]\] (.+)$/gm)].map(match => match[1]), ['确认收录'], id);
    return { id, name };
  });
}
const stationCards = confirmedCards('EQUIPMENT');
const exerciseCards = confirmedCards('EXERCISE');
assert.equal(stationCards.length, 101);
assert.equal(exerciseCards.length, 125);
assert.deepEqual(equipment.map(item => [item.review.reviewId, item.name]).sort(),
  stationCards.map(item => [item.id, item.name]).sort());
assert.deepEqual(new Set(exercises.filter(item => item.review.reviewId.startsWith('EX-')).map(item => item.review.reviewId)),
  new Set(exerciseCards.map(item => item.id)));
for (const card of exerciseCards) {
  assert(exercises.some(item => item.review.reviewId === card.id && item.name === card.name), card.id);
}
assert.equal(new Set(exercises.map(item => item.name)).size, exercises.length, '动作名称重复');
for (const item of exercises.filter(item => item.review.reviewId.startsWith('EQ-'))) {
  assert(equipment.some(station => station.review.reviewId === item.review.reviewId && station.exerciseIds.includes(item.id)), item.id);
}
const shortBar = findExerciseIllustrations(exercises.find(e => e.id === 'rope-pushdown'), 'eq-048');
assert(equipment.find(item => item.review.reviewId === 'EQ-048').exerciseIds.includes('rope-pushdown'));
for (const stage of ['start', 'move']) {
  const hash = crypto.createHash('sha256').update(fs.readFileSync(shortBar.side[stage].source)).digest('hex');
  assert(!hashes.has(hash), '短直杆变式图片重复');
  hashes.add(hash);
}
console.log('已确认清单校验通过：%d 项器械、%d 张动作卡。含附件和哑铃变式共 %d 张动作图。', stationCards.length, exerciseCards.length, hashes.size);

const { firstVisitIds, firstChecks, learningNote, easierStarts } = require('../src/data/learning-guidance.ts');
const { muscles } = require('../src/data/muscles.ts');
const { formatExerciseDose } = require('../src/utils/exercise-dose.ts');
const catalog = new Map(exercises.map(e => [e.id, e]));
for (const id of [...firstVisitIds, ...muscles.flatMap(m => m.recommendedExerciseIds), ...Object.values(easierStarts)]) {
  assert.equal(catalog.get(id)?.difficulty, 'beginner-friendly', id + ' 不应作为基础入口');
}
for (const id of [...Object.keys(easierStarts), ...Object.keys(firstChecks)]) assert(catalog.has(id), id);
for (const id of firstVisitIds) assert(firstChecks[id], id + ' 缺少试做检查');
for (const e of exercises) {
  if (e.difficulty === 'advanced') assert(learningNote(e) && easierStarts[e.id], e.id);
  if (!e.recommendedSets) assert(!/待补充|0 组/.test(formatExerciseDose(e)));
  assert(!e.steps.some(step => /常见错误：(防止|避免|避开|不要|倒走前)/.test(step.caution ?? '')), e.id);
}
for (const [id, wrong] of [['eq-051-lesson-1', '侧平举'], ['eq-052-lesson-1', '后踢'], ['eq-088-lesson-1', '推杆']]) {
  assert(!catalog.get(id).steps[0].caution.includes(wrong), id);
}
console.log('入门检查 %d 项，前置提示 %d 项，基础练习链接 %d 项。', Object.keys(firstChecks).length,
  exercises.filter(e => learningNote(e)).length, Object.keys(easierStarts).length);
