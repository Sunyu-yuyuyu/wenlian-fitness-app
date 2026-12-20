// Run against a locally served static export with Playwright on the Node module path.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function checkEntry(browser, baseUrl, entry) {
  const page = await browser.newPage({ viewport: { width: 360, height: 740 }, hasTouch: true });
  try {
    await page.goto(new URL(entry, baseUrl).href, { waitUntil: 'networkidle' });
    const button = name => page.getByRole('button', { name, exact: true });
    const heading = name => page.getByRole('heading', { name, exact: true });
    if (entry === '/') {
      await button('快捷入口').tap();
      await button('按部位练').tap();
    }
    await button('放大选区').tap();

    // Tap an interior point on the pre-rendered pectoral path before changing view.
    const muscle = page.locator('path[data-region="pec-sternocostal"]:visible').first();
    await muscle.scrollIntoViewIfNeeded();
    const point = await muscle.evaluate(el => {
      const bounds = el.getBoundingClientRect();
      for (let y = Math.ceil(bounds.top); y < bounds.bottom; y++) {
        for (let x = Math.ceil(bounds.left); x < bounds.right; x++) {
          const offsets = [[0, 0], [-2, 0], [2, 0], [0, -2], [0, 2]];
          if (offsets.every(([dx, dy]) => document.elementFromPoint(x + dx, y + dy) === el)) return { x, y };
        }
      }
    });
    assert(point, '放大后胸大肌胸肋部应可直接触摸');
    await page.touchscreen.tap(point.x, point.y);
    await heading('胸大肌胸肋部').waitFor();
    await page.locator('a[href*="/exercise/seated-machine-chest-press"]:visible').tap();
    await button('开始学习').tap();
    while (await button('下一步').isVisible()) await button('下一步').tap();
    await button('完成学习').tap();
    await button('回到胸大肌胸肋部动作列表').tap();
    await page.waitForURL(url => url.pathname === '/explore' && url.searchParams.get('region') === 'pec-sternocostal');
    await page.reload({ waitUntil: 'networkidle' });
    await heading('胸大肌胸肋部').waitFor();
    if (entry === '/') {
      await page.goto(new URL('/?region=pec-sternocostal', baseUrl).href);
      await page.waitForURL(url => url.pathname === '/explore' && url.searchParams.get('region') === 'pec-sternocostal');
      await heading('胸大肌胸肋部').waitFor();
      await page.getByText('首页', { exact: true }).last().tap();
      await heading('训练总览').waitFor();
    }
    console.log('通过静态入口点选、教学、返回和刷新', entry);
  } finally {
    await page.close();
  }
}

async function main() {
  const baseUrl = process.argv[2];
  assert(baseUrl, '请传入本地静态预览地址');
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const entry of ['/', '/explore']) await checkEntry(browser, baseUrl, entry);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
