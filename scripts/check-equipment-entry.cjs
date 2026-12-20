// Against an Expo static export served with clean URLs. Pass a local base URL.
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');

async function check(browser, width, base) {
  const page = await browser.newPage({ viewport: { width, height: 850 }, hasTouch: width < 600 });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const button = name => page.getByRole('button', { name, exact: true });
  const link = name => page.getByRole('link', { name, exact: true });
  const search = page.getByRole('textbox', { name: '搜索器械或动作' });
  await page.goto(base, { waitUntil: 'networkidle' });
  await button('快捷入口').click();
  await button('认识器械').click();
  await search.fill('下拉');
  await link('高位下拉机').waitFor();
  await page.getByRole('button', { name: /^背部 [1-9]\d*$/ }).click();
  await page.getByRole('button', { name: /^固定力量器械 [1-9]\d*$/ }).click();
  await search.fill('单车');
  await button('清除搜索和筛选').click();
  await search.fill('对握');
  await link('高位下拉机').click();
  await link('背阔肌 ↗').click();
  await page.getByRole('heading', { name: '背阔肌', exact: true }).waitFor();
  await page.goBack();
  await link('窄距对握高位下拉').click();
  await button('加入训练计划').click();
  await button('确认加入').click();
  await link('查看我的训练计划 →').waitFor();
  await button('开始学习').click();
  while (await button('下一步').isVisible()) await button('下一步').click();
  await button('完成学习').click();
  await button('回到高位下拉机').click();
  await link('返回器械知识库').click();
  assert.equal(await search.inputValue(), '对握', '返回应保留搜索');
  await page.goto(new URL('/workout', base).href, { waitUntil: 'networkidle' });
  await link('窄距对握高位下拉 →').waitFor();
  await button('移除窄距对握高位下拉').click();
  await button('确认移除').click();
  await page.getByText(/从器械或肌肉地图选择动作/).waitFor();
  await page.goto(new URL('/equipment', base).href, { waitUntil: 'networkidle' });
  await search.fill('trap bar');
  await link('六角杠铃').click();
  await link('臀大肌 ↗').click();
  await button('筛选').click();
  await button('六角杠铃').click();
  await page.getByRole('link', { name: /查看六角杠铃的使用方法/ }).click();
  await link('六角杠硬拉').click();
  await button('开始学习').click();
  while (await button('下一步').isVisible()) await button('下一步').click();
  await button('完成学习').click();
  await button('回到六角杠铃').click();
  await page.goto(new URL('/equipment/dumbbells', base).href);
  await link('高脚杯深蹲').click();
  await button('开始学习').click();
  await button('下一步').click();
  await page.locator('img[src*="goblet-squat-dumbbell-move"]:visible').waitFor();
  await page.goto(new URL('/equipment', base).href, { waitUntil: 'networkidle' });
  await search.fill('EQ-048');
  await link('直杆').click();
  await link('绳索下压').click();
  await button('开始学习').click();
  await button('下一步').click();
  await page.locator('img[src*="short-bar-pushdown-start"]:visible').waitFor();
  await button('下一步').click();
  await page.locator('img[src*="short-bar-pushdown-move"]:visible').waitFor();
  await button('完成学习').click();
  await button('回到直杆').click();
  await page.goto(new URL('/equipment', base).href, { waitUntil: 'networkidle' });
  const cards = page.locator('a[href^="/equipment/"]');
  const urls = await cards.evaluateAll(nodes => nodes.map(n => n.href));
  assert.equal(new Set(urls).size, urls.length);
  assert.equal(urls.length, 101);
  for (const url of urls) {
    await page.goto(url);
    await link('返回器械知识库').waitFor();
    assert(await page.locator('a[href*="/exercise/"]').count() > 0);
    for (const img of await page.locator('img').all()) await img.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => {
      const images = Array.from(document.images);
      return images.length > 0 && images.every(img => img.complete && img.naturalWidth > 0);
    }, undefined, { timeout: 10000 }).catch(() => { throw Error('图片未加载 ' + url); });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), url);
  }
  assert.deepEqual(errors, []);
  console.log(width, 'px 通过搜索组合筛选、地图、学习返回、计划持久化和', urls.length, '个详情图像检查');
  await page.close();
}

(async () => {
  const base = process.argv[2];
  assert(base, '请传入本地预览地址');
  for (const [engine, width, options] of [
    [chromium, 1100, { channel: 'chrome' }], [chromium, 360, { channel: 'chrome' }],
    [webkit, 390, process.env.WEBKIT_EXECUTABLE ? { executablePath: process.env.WEBKIT_EXECUTABLE } : {}],
  ]) {
    const browser = await engine.launch(options);
    try { await check(browser, width, base); } finally { await browser.close(); }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
