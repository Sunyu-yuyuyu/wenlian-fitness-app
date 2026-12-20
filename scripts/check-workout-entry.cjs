// 对静态预览的独立浏览器上下文运行，不读写真实用户数据。
const assert = require('node:assert/strict');
const { chromium, webkit, devices } = require('playwright');

async function check(browser, device, width, base) {
  const page = await browser.newPage({ ...devices[device], viewport: { width, height: 800 }, timezoneId: 'Asia/Shanghai' });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const text = value => page.getByText(value, { exact: true }).filter({ visible: true });
  const button = name => page.getByRole('button', { name, exact: true });
  const field = name => page.getByLabel(name, { exact: true });
  const tab = name => page.getByRole('tab', { name: new RegExp(name) }).click();
  const go = path => page.goto(new URL(path, base).href, { waitUntil: 'networkidle' });
  const fit = async () => assert.deepEqual(await page.evaluate(() => [...(document.querySelector('[aria-modal=true]') ?? document).querySelectorAll('div')]
    .filter(el => !el.closest('[aria-hidden=true]') && el.clientWidth && el.scrollWidth > el.clientWidth + 1 && el.getBoundingClientRect().width)
    .map(el => el.innerText?.slice(0, 32))), []);
  const plan = () => page.evaluate(() => JSON.parse(localStorage.getItem('wenlian.training-plan.v2')));
  await page.clock.setFixedTime(new Date('2027-01-03T15:59:00Z'));
  await go('/explore?region=pec-sternocostal');
  await button('筛选').click();
  await button('新手友好').click();
  await page.locator('a[href*="/exercise/seated-machine-chest-press"]:visible').click();
  await button('加入训练计划').click();
  await field('重量').fill('-5');
  await field('组数').fill('0');
  await button('确认加入').click();
  await text(/重量可填/).waitFor();
  assert.equal(await plan(), null);
  await field('重量').fill('12.5');
  await field('组数').fill('4');
  await fit();
  // 在独立上下文里模拟一次本地写入失败，重试必须保留原输入。
  await page.evaluate(() => {
    const write = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'wenlian.training-plan.v2') {
        Storage.prototype.setItem = write;
        throw new Error('模拟写入失败');
      }
      return write.call(this, key, value);
    };
  });
  await button('确认加入').click();
  await text('保存失败，请重试。').first().waitFor();
  assert.equal(await plan(), null);
  assert.equal(await field('重量').inputValue(), '12.5');
  await button('确认加入').click();
  await button('编辑计划 · 坐姿器械推胸').waitFor();
  await text('筛选 · 已启用').waitFor();
  assert.equal(new URL(page.url()).searchParams.get('region'), 'pec-sternocostal');
  await button('加入训练计划 · 蝴蝶机夹胸').click();
  await button('增加重量').click();
  await field('组数').fill('2');
  await button('确认加入').click();
  await button('编辑计划 · 蝴蝶机夹胸').click();
  await button('取消').click();
  assert.deepEqual((await plan()).map(({ kg, sets }) => [kg, sets]), [[12.5, 4], [2.5, 2]]);
  await tab('首页');
  await text('4 组 · 12.5 kg').waitFor();
  await text('2 组 · 2.5 kg').waitFor();
  await text('6 组').waitFor();
  await text('0 天').waitFor();
  await fit();
  await text('训练计划 · 2 个动作').click();
  await text('我的训练计划').waitFor();
  await fit();
  await button('编辑坐姿器械推胸').click();
  assert.equal(await field('重量').inputValue(), '12.5');
  await field('重量').fill('17.25');
  await button('减少组数').click();
  await button('保存修改').click();
  await text('3 组 · 17.25 kg').waitFor();
  await button('移除蝴蝶机夹胸').click();
  await button('确认移除').click();
  await text('2 组 · 2.5 kg').waitFor({ state: 'hidden' });
  await button('← 返回').click();
  await text('训练计划 · 1 个动作').waitFor();
  await text('3 组 · 17.25 kg').waitFor();
  await tab('我的');
  await button('今日打卡').click();
  await text('本周已训练 1 天').waitFor();
  assert(await button('✓ 今日已打卡').isDisabled());
  await page.reload({ waitUntil: 'networkidle' });
  await text('本周已训练 1 天').waitFor();
  await fit();
  await tab('首页');
  await text('1 天').waitFor();
  await text('2027/1/3').waitFor();
  await text('3 组 · 17.25 kg').waitFor();
  await page.clock.setFixedTime(new Date('2027-01-03T16:01:00Z'));
  await tab('我的');
  await text('本周已训练 0 天').waitFor();
  await button('今日打卡').click();
  await text('本周已训练 1 天').waitFor();
  await tab('首页');
  await text('1 天').waitFor();
  await button('本月').click();
  await text('2 天').waitFor();
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('wenlian.check-ins.v1'))), ['2027-01-03','2027-01-04']);
  await text('查看计划').click();
  await button('＋ 从探索添加动作').click();
  await text('肌肉地图').waitFor();
  await page.evaluate(() => {
    localStorage.removeItem('wenlian.training-plan.v2');
    localStorage.setItem('wenlian.training-plan.v1', JSON.stringify(['db-fly','db-fly','unknown','seated-leg-curl']));
  });
  await go('/workout');
  await text('2 个动作待设置，暂未计入组数和肌群。').waitFor();
  await button('编辑坐姿腿弯举').click();
  await field('重量').fill('0');
  await field('组数').fill('1');
  await button('保存修改').click();
  await text('1 组 · 0 kg').waitFor();
  assert.deepEqual(await plan(), [{id:'db-fly',kg:null,sets:null},{id:'seated-leg-curl',kg:0,sets:1}]);
  assert.deepEqual(errors, []);
  console.log(device, width, '连续选动作、返回筛选、校验与编辑、首页同步、跨周打卡及旧计划迁移通过');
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
