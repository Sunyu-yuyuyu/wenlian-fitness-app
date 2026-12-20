// 在独立浏览器上下文里检查本机资料、目标、收藏和计划。
const assert = require('node:assert/strict');
const { chromium, webkit, devices } = require('playwright');

async function check(browser, device, width, base) {
  const page = await browser.newPage({ ...devices[device], viewport: { width, height: 780 } });
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const text = value => page.getByText(value, { exact: true });
  const button = name => page.getByRole('button', { name, exact: true });
  const tab = name => page.getByRole('tab', { name: new RegExp(name) }).click();
  const fit = async () => assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('div')]
    .filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 1)
    .map(el => el.innerText?.slice(0, 40))), []);

  await page.goto(base, { waitUntil: 'networkidle' });
  await tab('我的');
  await text('不登录也能开始').waitFor();
  await fit();
  await button('编辑资料').click();
  await button('闪电头像').click();
  await page.getByLabel('昵称').fill('小练');
  await page.getByLabel('个人简介').fill('每次都进步一点');
  await button('半年以内').click();
  await fit();
  await button('保存').click();
  await text('小练').waitFor();
  await text('健身目标').click();
  await button('增强力量').click();
  await button('3').click();
  await fit();
  await button('保存').click();
  await text('增强力量 · 每周 3 次').waitFor();
  await button('个性化设置').click();
  await button('本月').click();
  await button('从易到难').click();
  await fit();
  await button('保存').click();
  await text('小练').waitFor();
  await page.reload({ waitUntil: 'networkidle' });
  await text('小练').waitFor();
  await text('训练经验 · 半年以内').waitFor();
  await text('每次都进步一点').waitFor();
  await fit();
  await button('编辑资料').click();
  await page.getByLabel('昵称').fill('不应保存');
  await button('取消').click();
  await text('小练').waitFor();
  await tab('首页');
  await text('本月训练').waitFor();
  await button('本周').click();
  await text('目标 3 次').waitFor();
  await text('本周暂无训练记录').waitFor();

  await tab('我的');
  await text('收藏的动作').click();
  await text('还没有收藏动作').waitFor();
  await button('搜索动作').click();
  await page.getByLabel('搜索器械或动作').fill('坐姿腿弯举');
  await page.locator('a[href*="seated-leg-curl?from=search"]').first().click();
  await button('收藏动作').click();
  await button('取消收藏').waitFor();
  await button('加入训练计划').click();
  await button('确认加入').click();
  await text('查看我的训练计划 →').waitFor();
  await page.goto(new URL('/me', base).href, { waitUntil: 'networkidle' });
  await text('收藏的动作').click();
  await button('从易到难').waitFor();
  await fit();
  await text('坐姿腿弯举').click();
  await text('开始学习').click();
  while (await text('下一步').isVisible()) await text('下一步').click();
  await text('完成学习').click();
  await text('回到收藏的动作').click();
  await button('取消收藏坐姿腿弯举').click();
  await text('还没有收藏动作').waitFor();
  await page.goBack();
  await text('我的训练计划').click();
  await text('坐姿腿弯举 →').waitFor();
  assert.deepEqual(errors, []);
  console.log(device, width, '资料、取消编辑、目标、设置、收藏、教学返回与计划隔离通过');
}

(async () => {
  assert(process.argv[2], '请传入静态预览地址');
  for (const [engine, device, width] of [
    [chromium, 'Desktop Chrome', 1180], [chromium, 'Pixel 5', 320], [webkit, 'iPhone 13', 390],
  ]) {
    const browser = await engine.launch(engine === chromium ? { channel: 'chrome' } : {});
    try { await check(browser, device, width, process.argv[2]); } finally { await browser.close(); }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
