const assert = require('node:assert/strict');
const { test } = require('node:test');
const { once } = require('node:events');
const { SCRIPT_FIELDS, directionIssues, writingFacts } = require('../script-workflow');

const cn = ['换双鞋也能保持裤脚利落', '裤脚拖地时你会怎么处理', '拉近看裤脚怎么调节', '早上通勤晚上换双平底鞋', '先算清两件的折扣'];
const jp = ['靴を替えても裾はすっきり', 'パンツの裾を引きずってない？', '手元で裾の調節を見せます', '朝は仕事、夜は街歩きへ', 'まとめ買いの条件を確認'];
const shots = ['拍鞋面旁的裤脚', '走路时拍裤脚和地面的距离', '手部近景演示调节', '用换鞋切换出门场景', '并排显示单件和多件门槛'];
const script = (hook) => Object.fromEntries(SCRIPT_FIELDS.map((field) => [field, field === 'hook' ? hook : field === 'cta' ? '商品をチェック' : '']));
const directions = cn.map((hook, index) => ({
  code: `0${index + 1}`, firstShot: shots[index], cn: script(hook), jp: script(jp[index])
}));

test('writing facts hide transient counters and inactive promotions', () => {
  const facts = writingFacts({
    title: '裤脚可调直筒裤', price: 9500, stockTotal: 879,
    promotionText: '一週間で 789123 件売れた',
    promotionHighlights: ['一週間で 789123 件売れた', '在庫僅か 879 点', '旧折扣', '2 点購入で 15% OFF'],
    promotionRules: [{ name: '旧折扣', status: 'expired' }]
  });
  assert.deepEqual(facts.promotionHighlights, ['2 点購入で 15% OFF']);
  assert.equal(facts.price, 9500);
  assert.doesNotMatch(JSON.stringify(facts), /879|789123|旧折扣/);
});

test('direction check handles distinct shots, repeated hooks and stock claims', () => {
  assert.deepEqual(directionIssues(directions, 'cod'), []);
  const repeated = structuredClone(directions);
  repeated[1].firstShot = repeated[0].firstShot;
  repeated[1].cn.hook = repeated[0].cn.hook;
  repeated[2].jp.cta = '在庫僅か8点';
  assert.deepEqual(directionIssues(repeated, 'cod').map((item) => item.type), ['duplicate', 'duplicate', 'dynamic']);
  assert.equal(directionIssues(directions.slice(1), 'cod')[0].type, 'schema');
});

test('review, re-confirmation, diversity retry and targeted rewrite over HTTP', async (t) => {
  const original = global.fetch;
  t.after(() => { global.fetch = original; });
  const oldEnv = Object.fromEntries(['MODEL_BASE_URL', 'MODEL_API_KEY', 'MODEL_NAME'].map((key) => [key, process.env[key]]));
  Object.assign(process.env, { MODEL_BASE_URL: 'https://model.example/v1', MODEL_API_KEY: 'fixture', MODEL_NAME: 'test-model' });
  t.after(() => {
    for (const [key, value] of Object.entries(oldEnv)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  });
  const { server } = require('../server');
  const productUrl = 'https://store.example/products/42';
  const redirectedUrl = 'https://store.example/products/redirected';
  const productInfo = {
    title: '裤脚可调直筒裤', price: 15833, finalPrice: 9500,
    promotionWord: '<h2>裾の調節ができます</h2><p>在庫僅か 879 点</p><p>2 点購入で 15% OFF</p>',
    promotion: [{ name: '2 点購入で 15% OFF', value: 15, reach: 2 }],
    skus: [{ stock: 879 }]
  };
  const prompts = [];
  let rejectRewrite = false;
  global.fetch = async (url, options) => {
    if (String(url) === productUrl) return new Response(`<script>window.sinfo = ${JSON.stringify(productInfo)};</script>`);
    if (String(url) === redirectedUrl) return new Response('Just a moment', { status: 403 });
    if (String(url) === `https://r.jina.ai/${redirectedUrl}`) {
      return new Response(`Title: 店铺首页\n\nURL Source: ${redirectedUrl}\n\nFinal URL: https://store.example/\n\n# 推荐商品\n\n8,500円`);
    }
    if (String(url) === 'https://model.example/v1/models') return Response.json({ data: [{ id: 'test-model' }] });
    assert.equal(String(url), 'https://model.example/v1/chat/completions');
    const requestBody = JSON.parse(options.body);
    const prompt = requestBody.messages[1].content;
    prompts.push(prompt);
    if (requestBody.model === 'missing-model') {
      return Response.json({ error: { code: 'model_not_found', message: 'unknown provider for model' } }, { status: 400 });
    }
    if (requestBody.model === 'payment-limited-model') return new Response(null, { status: 402 });
    let output;
    if (prompt.startsWith('连接测试：')) {
      output = { ok: true };
    } else if (prompt.startsWith('仅重写')) {
      output = { text: rejectRewrite ? '在庫僅か879点' : '裾の長さ、靴に合わせて調整できます。', extra: 'ignore' };
    } else {
      const batch = structuredClone(directions);
      if (prompts.length === 1) batch[1].cn.hook = batch[0].cn.hook;
      output = { directions: batch };
    }
    return Response.json({ choices: [{ message: { content: JSON.stringify(output) } }] });
  };
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = (path, body) => original(base + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  const review = await post('/api/inspect', { productUrl });
  assert.equal(review.status, 200);
  const { product } = await review.json();
  assert.equal(product.price, 9500);
  assert.match(product.revision, /^[0-9a-f]{64}$/);
  assert.ok(Date.parse(product.observedAt));
  assert.equal(prompts.length, 0);
  assert.equal((await post('/api/inspect', { productUrl: redirectedUrl })).status, 422);
  const stale = await post('/api/generate', { productUrl, productRevision: 'outdated' });
  assert.equal(stale.status, 409);
  assert.equal((await stale.json()).product.revision, product.revision);
  assert.equal(prompts.length, 0);
  const result = await post('/api/generate', { productUrl, productRevision: product.revision, settings: { duration: '30', tone: 'cod' } });
  assert.equal(result.status, 200);
  const payload = await result.json();
  assert.equal(prompts.length, 2);
  assert.match(prompts[0], /约 30 秒/);
  assert.doesNotMatch(prompts[0], /879/);
  assert.match(prompts[1], /中文钩子过于相似/);
  assert.deepEqual(payload.directions, directions);
  assert.deepEqual(payload.diversityNotes, []);
  const rewriteBody = { productUrl, language: 'jp', field: 'hook', goal: 'conversational', context: directions[0].jp };
  const rewrite = await post('/api/rewrite', rewriteBody);
  assert.equal(rewrite.status, 200);
  assert.deepEqual(await rewrite.json(), { text: '裾の長さ、靴に合わせて調整できます。' });
  assert.match(prompts.at(-1), /仅重写 日语 的 hook/);
  rejectRewrite = true;
  assert.equal((await post('/api/rewrite', rewriteBody)).status, 502);
  assert.equal((await post('/api/rewrite', { ...rewriteBody, field: 'invalid' })).status, 400);
  const modelList = await post('/api/model-config/models', {});
  assert.deepEqual(await modelList.json(), { models: ['test-model'] });
  const unsupported = await post('/api/model-config/test', { model: 'missing-model' });
  assert.equal(unsupported.status, 502);
  assert.match((await unsupported.json()).error, /missing-model.*读取模型/);
  const paymentLimited = await post('/api/model-config/test', { model: 'payment-limited-model' });
  assert.equal(paymentLimited.status, 502);
  assert.match((await paymentLimited.json()).error, /402.*额度/);
  const connection = await post('/api/model-config/test', {});
  assert.equal(connection.status, 200);
  assert.equal((await connection.json()).method, 'chat.completions');
  assert.equal((await original(base + '/')).status, 200);
  assert.equal((await original(base + '/.env')).status, 404);
});
