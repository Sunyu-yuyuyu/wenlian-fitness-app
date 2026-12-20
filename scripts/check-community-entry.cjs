// 对独立浏览器中的本机模式执行，测试数据随上下文销毁。
const assert = require('node:assert/strict');
const { chromium, webkit, devices } = require('playwright');

async function check(browser, device, width, base) {
  const page = await browser.newPage({ ...devices[device], viewport: { width, height: 840 } });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const text = value => page.getByText(value, { exact: true });
  const button = name => page.getByRole('button', { name, exact: true });
  const field = name => page.getByRole('textbox', { name, exact: true });
  const tab = name => page.getByRole('tab', { name: new RegExp(name) }).click();
  const fit = async () => assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('div')]
    .filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 1)
    .map(el => el.innerText?.slice(0, 40))), []);
  await page.goto(base, { waitUntil: 'networkidle' });
  await tab('社区');
  await text('仅本机保存').waitFor();
  await text('示例笔记').first().waitFor();
  await fit();
  await button('写笔记').click();
  await button('私密保存').click();
  await text('请填写标题和训练心得').waitFor();
  await field('标题').fill('下次再练');
  await field('训练心得').fill('只给自己看的内容');
  await field('标签').fill('#练腿 练腿，周一');
  await button('肌肉').click();
  await fit();
  await button('私密保存').click();
  await text('只给自己看的内容').waitFor();
  await text('#练腿').waitFor();
  assert.equal(await button('分享').count(), 0);
  await button('共鸣广场').click();
  await text('示例笔记').first().waitFor();
  assert.equal(await text('下次再练').count(), 0);
  await tab('我的');
  await button('我的笔记').click();
  await text('下次再练').waitFor();
  await page.reload({ waitUntil: 'networkidle' });
  await button('编辑').click();
  await field('训练心得').fill('新心得');
  await button('公开').click();
  await button('发布到广场').click();
  await text('示例笔记').first().waitFor();
  await text('新心得').waitFor();
  await fit();
  await button('共鸣').first().click();
  await button('取消共鸣').waitFor();
  await button('评论').first().click();
  await field('写评论').fill('加油');
  await button('保存').click();
  await text('我 · 加油').waitFor();
  await page.reload({ waitUntil: 'networkidle' });
  await button('取消共鸣').click();
  await button('评论 1').click();
  await text('我 · 加油').waitFor();
  await button('删除').click();
  await button('确认删除').click();
  await text('下次再练').waitFor({ state: 'detached' });
  await button('我的笔记').click();
  await text('还没有写过笔记').waitFor();
  await page.evaluate(() => localStorage.setItem('wenlian.community.v1', '{'));
  await page.reload({ waitUntil: 'networkidle' });
  await text('笔记读取失败，请重试。').waitFor();
  await page.evaluate(() => localStorage.removeItem('wenlian.community.v1'));
  await text('笔记读取失败，请重试。').click();
  await text('还没有写过笔记').waitFor();
  assert.deepEqual(errors, []);
  console.log(device, width, '笔记私密隔离、编辑公开、共鸣评论、持久化、删除和读取失败重试通过');
}
(async () => {
  assert(process.argv[2], '请传入本机模式的静态预览地址');
  for (const [engine, device, width] of [
    [chromium, 'Desktop Chrome', 1180], [chromium, 'Pixel 5', 320], [webkit, 'iPhone 13', 390],
  ]) {
    const browser = await engine.launch(engine === chromium ? { channel: 'chrome' } : {});
    try { await check(browser, device, width, process.argv[2]); } finally { await browser.close(); }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
