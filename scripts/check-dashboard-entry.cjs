// 在独立浏览器上下文验证静态导出。只写入现有计划键，不生成训练记录。
const assert = require('node:assert/strict');
const { chromium, webkit, devices } = require('playwright');

async function check(browser, width, device, base) {
  const page = await browser.newPage({
    ...devices[device], viewport: { width, height: 850 }, timezoneId: 'Asia/Shanghai',
  });
  page.setDefaultTimeout(9000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const text = value => page.getByText(value, { exact: true });
  const tab = name => page.getByRole('tab', { name: new RegExp(name) }).click();
  const planKey = 'wenlian.training-plan.v1';
  await page.clock.setFixedTime(new Date('2026-12-31T16:30:00Z'));
  await page.goto(base, { waitUntil: 'networkidle' });
  await text('本周训练').waitFor();
  await text('12/28 – 1/3').waitFor();
  await text('还没有训练记录').waitFor();
  await text('本月').click();
  await text('1/1 – 1/31').waitFor();
  await text('本月训练').waitFor();
  await text('近 7 个月 · 次').waitFor();
  await text('总量').click();
  await text('近 7 个月 · kg').waitFor();
  await text('暂无有效负重记录').waitFor();
  await text('本周').click();
  await text('近 7 周 · kg').waitFor();
  await text('次数').click();
  await text('近 7 周 · 次').waitFor();
  assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('div')]
    .filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 1)
    .map(el => el.innerText?.slice(0, 40))), []);
  await text('训练计划').click();
  await text('我的训练计划').first().waitFor();
  await page.evaluate(key => localStorage.setItem(key, JSON.stringify(['seated-leg-curl'])), planKey);
  await page.goBack();
  await text('训练计划 · 1 个动作').waitFor();
  await text('本周暂无训练记录').waitFor();
  await text('训练计划 · 1 个动作').click();
  await page.locator('a[href*="seated-leg-curl"]:visible').first().click();
  await text('开始学习').click();
  while (await text('下一步').isVisible()) await text('下一步').click();
  await text('完成学习').click();
  await text('回到我的训练计划').click();
  await text('我的训练计划').first().waitFor();
  await page.goBack();
  await tab('社区');
  await text('共鸣广场').waitFor();
  await tab('我的');
  await text('不登录也能开始').waitFor();
  await tab('探索');
  await text('肌肉地图').waitFor();
  await page.evaluate(key => localStorage.setItem(key, '{'), planKey);
  await tab('首页');
  await text('计划读取失败，查看计划').waitFor();
  await text('本月').click();
  await text('本月训练').waitFor();
  assert.deepEqual(errors, []);
  console.log(device, width, '通过跨年周期、指标、空状态、计划隔离、读取失败和四栏导航');
}

(async () => {
  assert(process.argv[2], '请传入静态预览地址');
  for (const [engine, device, width] of [
    [chromium, 'Desktop Chrome', 1366], [chromium, 'Pixel 5', 360],
    [chromium, 'Pixel 5', 320], [webkit, 'iPhone 13', 390],
  ]) {
    const browser = await engine.launch(engine === chromium ? { channel: 'chrome' } : {});
    try { await check(browser, width, device, process.argv[2]); }
    finally { await browser.close(); }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
