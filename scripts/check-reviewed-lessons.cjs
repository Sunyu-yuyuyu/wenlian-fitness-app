// 在本地 Web 生产构建上逐个完成动作。与其他入口测试一样，需要 Playwright 和 Chrome。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const { chromium } = require('playwright');

require.extensions['.ts'] = (mod, filename) => {
  const options = { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 };
  mod._compile(ts.transpile(fs.readFileSync(filename, 'utf8'), options), filename);
};
require.extensions['.jpg'] = (mod, filename) => { mod.exports = filename; };

const { exercises } = require('../src/data/exercises.ts');
const { equipment } = require('../src/data/equipment.ts');

async function checkLesson(page, base, exercise) {
  const station = equipment.find(item => exercise.equipmentIds.includes(item.id));
  const url = new URL('/exercise/' + exercise.id, base);
  if (station) url.searchParams.set('station', station.id);
  const button = name => page.getByRole('button', { name, exact: true });
  await page.goto(url.href, { waitUntil: 'load' });
  await page.getByRole('heading', { name: exercise.name, exact: true }).waitFor();
  await button('查看目标肌肉与动作类型').click();
  await page.getByText('动作类型', { exact: true }).waitFor();
  await button('深入了解（可选）').click();
  await page.getByText('动作与器械参考资料', { exact: true }).waitFor();
  const overflow = await page.evaluate(() => [...document.querySelectorAll('div')]
    .filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 1 && !el.closest('[aria-hidden=true]'))
    .map(el => el.innerText?.slice(0, 45)));
  assert.deepEqual(overflow, [], exercise.name + ' 详情横向溢出 ' + overflow.join('、'));
  await button('开始学习').click();
  for (const [index, step] of exercise.steps.entries()) {
    await page.getByText(`第 ${index + 1} / ${exercise.steps.length} 步`, { exact: true }).waitFor();
    if (step.illustration) {
      await page.waitForFunction(name => Array.from(document.images).some(img =>
        img.alt.startsWith(name) && img.getBoundingClientRect().height > 0 &&
        img.complete && img.naturalWidth > 0), exercise.name, { timeout: 10000 });
    }
    await button(index === exercise.steps.length - 1 ? '完成学习' : '下一步').click();
  }
  await button(station ? '回到' + station.name : '回到部位动作列表').click();
  const path = station ? '/equipment/' + station.id : '/muscle/' + exercise.primaryMuscles[0];
  await page.waitForURL(current => current.pathname === path);
}

async function main() {
  assert(process.argv[2], '请传入本地 Web 生产构建的预览地址');
  const base = new URL(process.argv[2]);
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const pending = exercises.values();
    await Promise.all(Array.from({ length: 3 }, async () => {
      const page = await browser.newPage({ viewport: { width: 360, height: 840 }, hasTouch: true });
      page.setDefaultTimeout(12000);
      await page.route(/^https?:/, route => new URL(route.request().url()).origin === base.origin
        ? route.continue() : route.abort());
      for (const exercise of pending) {
        try { await checkLesson(page, base, exercise); }
        catch (error) { throw Error(exercise.id + ' · ' + exercise.name, { cause: error }); }
      }
      await page.close();
    }));
    console.log('阻断外网后逐步完成并返回，共 %d 个教程。', exercises.length);
  } finally { await browser.close(); }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
