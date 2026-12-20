// Run against the clean-URL static preview. No account or remote data required.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

async function check(page, base) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const go = path => page.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
  const button = name => page.getByRole('button', { name, exact: typeof name === 'string' });
  async function finish(label) {
    await button('开始学习').tap();
    while (await button('下一步').isVisible()) await button('下一步').tap();
    await button('完成学习').tap();
    await button(label).tap();
  }

  await go('/');
  await button('快捷入口').tap();
  await button(/第一次来健身房/).tap();
  await page.locator('a[href*="seated-leg-curl"]:visible').first().tap();
  await finish('回到首页');
  await page.waitForURL(url => url.pathname === '/');

  await go('/');
  await button('快捷入口').tap();
  await button('搜索器械或动作').tap();
  const query = page.getByRole('textbox');
  await query.fill('标准俯卧撑');
  await page.getByRole('link', { name: /标准俯卧撑/ }).first().tap();
  await finish('回到搜索');
  assert.equal(await query.inputValue(), '标准俯卧撑');

  await go('/exercise/ex-070?station=dumbbells');
  await page.getByText(/没有保护条件/).first().waitFor();
  await page.getByRole('link', { name: /想从基础练起/ }).tap();
  await page.waitForURL(url => url.pathname === '/exercise/seated-machine-chest-press');
  assert(!new URL(page.url()).searchParams.has('station'));

  await go('/exercise/ex-071/learn');
  await page.getByText(/面对牢固墙面/).waitFor();
  await button('下一步').tap();
  await button('上一步').tap();
  await page.getByText(/面对牢固墙面/).waitFor();
  assert.deepEqual(errors, []);
  console.log('通过首次学习、徒手搜索返回、基础动作跳转和上一步检查');
}

(async () => {
  assert(process.argv[2], '请传入本地预览地址');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 360, height: 800 }, hasTouch: true });
    page.setDefaultTimeout(12000);
    await check(page, process.argv[2]);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
