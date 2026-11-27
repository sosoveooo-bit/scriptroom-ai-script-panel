let directionData = [
  {
    code: '01',
    title: '种草安利型',
    desc: '适合第一触达，让用户先感受到“穿上之后的变化”。',
    audience: '追求身材比例的年轻女性',
    cn: {
      hook: '救命！这件裙子真的把比例穿出来了，腰线一上去，整个人立刻利落好多。',
      pain: '想穿连衣裙，又担心腰腹显得没有线条？普通版型很容易把身材穿成直筒。',
      intro: '这件 POLO 针织连衣裙用竖条纹和 X 型收腰，把腰线自然往上提；高弹面料，走路、通勤都没有束缚感。',
      proof: '商品页标注视觉显瘦 5kg，并采用 Q-MAX 0.25 以上的接触冷感面料，夏天穿也更透气。',
      promotion: '现在第二件起每件只要 2,490 日元，还包邮，7 天内支持退换。',
      cta: '想把比例穿得更漂亮，点进商品页看看适合你的颜色和尺码。'
    },
    jp: {
      hook: 'このワンピ、着た瞬間にシルエットが整う。いつものコーデが一気に垢抜けます。',
      pain: 'ワンピースを着たいけれど、お腹まわりが気になって寸胴に見えることはありませんか？',
      intro: '縦ストライプとXラインのウエスト設計で、自然に腰の位置を高く見せてくれます。高伸縮素材で動きやすさも快適。',
      proof: '商品ページでは、見た目が5kg細く見える設計と、Q-MAX 0.25以上の接触冷感素材を紹介しています。',
      promotion: '今なら2枚目から各2,490円。送料無料で、7日間の返品交換にも対応しています。',
      cta: '気になる方は、下のボタンからカラーとサイズをチェックしてみてください。'
    }
  },
  {
    code: '02',
    title: '痛点转化型',
    desc: '从真实穿衣困扰切入，适合需要更强转化的商品广告。',
    audience: '在意腰腹线条的通勤女性',
    cn: {
      hook: '为什么同样是连衣裙，别人穿是曲线，你穿却像一条直线？',
      pain: '问题可能不在身材，而在版型没有帮你找到腰线。',
      intro: '竖条纹负责拉长视觉，X 型收腰把腰线收得更干净，1.5 倍高弹面料让动作保持轻松。',
      proof: '商品资料显示，这款裙子主打视觉显瘦 5kg 和 Q-MAX 0.25 以上的接触冷感。',
      promotion: '现在第二件起每件 2,490 日元，包邮还有 7 天退换。',
      cta: '别再用宽松把线条藏起来，点击看看这条裙子。'
    },
    jp: {
      hook: '同じワンピースなのに、なぜか自分だけ寸胴に見える？',
      pain: '体型のせいではなく、腰の位置が見えにくいデザインが原因かもしれません。',
      intro: '縦ストライプで縦のラインをつくり、Xラインのウエスト設計ですっきり見せます。高伸縮素材だから動きやすさも安心。',
      proof: '商品情報では、見た目を5kg細く見せる設計と、Q-MAX 0.25以上の接触冷感を特徴としています。',
      promotion: '今なら2枚目から各2,490円、送料無料。7日間の返品交換にも対応しています。',
      cta: 'ラインを隠す服から、きれいに見せる服へ。商品ページでチェックしてください。'
    }
  },
  {
    code: '03',
    title: '专业测评型',
    desc: '把材质、结构和使用场景讲清楚，适合理性决策型用户。',
    audience: '关注面料和穿着体验的用户',
    cn: {
      hook: '一条针织连衣裙，能不能同时做到显比例和穿得舒服？',
      pain: '很多修身裙好看，但坐下、走路和夏天穿起来并不轻松。',
      intro: '这款用竖条纹和 X 型收腰调整视觉比例，再搭配 1.5 倍高弹面料，日常活动更自在。',
      proof: 'Q-MAX 0.25 以上的接触冷感和吸汗速干设计，让它从办公室一直穿到下班后的休闲场景。',
      promotion: '第二件起每件 2,490 日元，包邮并支持 7 天退换。',
      cta: '想先看清材质和尺寸，打开商品页查看完整信息。'
    },
    jp: {
      hook: 'スタイルと着心地を、1枚で両立できるニットワンピース。',
      pain: '細身のワンピースはきれいでも、動きにくさや暑さが気になることがあります。',
      intro: '縦ストライプとXラインでバランスを整え、1.5倍の高伸縮素材で動きやすく仕上げています。',
      proof: 'Q-MAX 0.25以上の接触冷感と吸汗速乾の機能で、オフィスから休日まで快適に着用できます。',
      promotion: '2枚目から各2,490円、送料無料。7日間の返品交換にも対応。',
      cta: '素材とサイズを確認したい方は、商品ページをチェックしてみてください。'
    }
  },
  {
    code: '04',
    title: '生活方式型',
    desc: '用一天的穿搭场景串起卖点，适合做生活化内容。',
    audience: '需要一衣多穿的都市女性',
    cn: {
      hook: '早上去上班，晚上直接去约会，一条裙子就够了。',
      pain: '想穿得体，又不想为了换造型在包里塞一整套衣服。',
      intro: 'POLO 领带来一点利落感，竖条纹和 X 型收腰让比例更清晰，弹力针织穿一天也不紧绷。',
      proof: '接触冷感面料在夏天更透气，通勤、咖啡店和下班后的晚餐都能自然切换。',
      promotion: '现在第二件起每件 2,490 日元，包邮并支持 7 天退换。',
      cta: '把它加入你的下一套通勤穿搭，点击商品页看看。'
    },
    jp: {
      hook: '朝は通勤、夜はそのままディナーへ。1枚で一日の予定に寄り添います。',
      pain: 'きちんと見せたいけれど、着替えを持ち歩くのは面倒ですよね。',
      intro: 'POLOカラーのきちんと感に、縦ストライプとXラインでバランスをプラス。伸縮性のあるニットで一日中ラクに過ごせます。',
      proof: '接触冷感素材で夏も快適。オフィスからカフェ、仕事終わりの予定まで自然になじみます。',
      promotion: '今なら2枚目から各2,490円、送料無料。7日間の返品交換にも対応しています。',
      cta: '次の通勤コーデに取り入れてみたい方は、商品ページへ。'
    }
  },
  {
    code: '05',
    title: '限时促销型',
    desc: '先把优惠和行动说清楚，适合已有明确购买意向的流量。',
    audience: '正在比较价格和优惠的购物者',
    cn: {
      hook: '喜欢这种显比例的针织裙，第二件起现在只要 2,490 日元。',
      pain: '想和朋友一起买、或者一件换洗一件，价格更划算。',
      intro: '竖条纹和 X 型收腰把视觉重点放在腰线，高弹凉感面料让它好看也好穿。',
      proof: '商品页提供 7 天退换，详情以页面说明为准。',
      promotion: '现在第二件起每件 2,490 日元，包邮，优惠期间不要错过。',
      cta: '点击下方进入商品页，先选颜色和尺码。'
    },
    jp: {
      hook: 'このニットワンピ、今なら2枚目から各2,490円。',
      pain: '洗い替えや友達とのまとめ買いにも、うれしい価格です。',
      intro: '縦ストライプとXラインでシルエットを整え、高伸縮の接触冷感素材で着心地も快適。',
      proof: '7日間の返品交換に対応しています。詳しい条件は商品ページをご確認ください。',
      promotion: '今なら2枚目から各2,490円、送料無料。キャンペーン期間中にチェックしてください。',
      cta: '下のボタンから、カラーとサイズを選んでみてください。'
    }
  }
];

const fields = ['hook', 'pain', 'intro', 'proof', 'promotion', 'cta'];
const starterDirections = JSON.parse(JSON.stringify(directionData));
const qs = (selector, root = document) => root.querySelector(selector);
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];
const state = { direction: 0, guard: true, hasProject: false, product: null, audit: null, manualFacts: null, modelConfig: null, generation: null, running: false, rewriting: false };
const directionTabSets = {
  cod: [['结果暴击', '先砸结果'], ['痛点质问', '直接拦截'], ['现场实测', '动作证明'], ['场景冲突', '代入痛点'], ['价格反杀', '优惠先说']],
  default: [['种草安利', '自然推荐'], ['痛点转化', '问题切入'], ['专业测评', '数据支撑'], ['生活方式', '场景叙事'], ['限时促销', '行动优先']]
};

function refreshDirectionTabs(tone = qs('#toneSelect')?.value) {
  const labels = directionTabSets[tone === 'cod' ? 'cod' : 'default'];
  qsa('.direction-tab').forEach((tab, index) => {
    const label = labels[index];
    if (!label) return;
    const title = tab.querySelector('span:not(.tab-number)');
    const subtitle = tab.querySelector('small');
    if (title) title.textContent = label[0];
    if (subtitle) subtitle.textContent = label[1];
  });
}

function fallbackValue(value, fallback) {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

function formatPrice(product, value) {
  const symbol = product?.currencySymbol || ({ KRW: '₩', USD: '$', JPY: '¥', CNY: '¥' }[product?.currency] || '¥');
  return `${symbol}${value}`;
}

function normalizeDirection(direction, index) {
  const fallback = starterDirections[index] || starterDirections[0];
  const result = {
    code: fallbackValue(direction?.code, fallback.code),
    title: fallbackValue(direction?.title, fallback.title),
    desc: fallbackValue(direction?.desc, fallback.desc),
    audience: fallbackValue(direction?.audience, fallback.audience),
    angle: fallbackValue(direction?.angle, fallback.angle || fallback.title),
    firstShot: typeof direction?.firstShot === 'string' ? direction.firstShot.trim() : '',
    cn: {},
    jp: {}
  };
  ['cn', 'jp'].forEach((language) => {
    fields.forEach((key) => {
      result[language][key] = typeof direction?.[language]?.[key] === 'string' ? direction[language][key].trim() : '';
    });
  });
  return result;
}

function normalizeGeneratedDirections(payload) {
  const candidate = Array.isArray(payload) ? payload : payload?.directions;
  if (!Array.isArray(candidate) || candidate.length !== 5) return null;
  return candidate.map((direction, index) => normalizeDirection(direction, index));
}

function normalizeAuditNumbers(value) {
  const raw = String(value ?? '').replace(/,/g, '');
  const forms = new Set([raw]);
  const numeric = Number(raw);
  if (Number.isFinite(numeric)) forms.add(String(numeric));
  return [...forms];
}

function getLiveWarnings(direction, directionIndex) {
  if (!state.product || !state.hasProject) return state.audit?.directions?.[directionIndex]?.warnings || [];
  const product = state.product;
  const dynamic = /库存|在庫|售罄|売れた|销量|卖出|售出|残りわずか/;
  const corpus = [
    product.title, ...(product.sellingPoints || []),
    ...(product.promotionHighlights || []).filter((line) => !dynamic.test(line)),
    ...(product.promotionRules || []).filter((rule) => rule.status === 'active').flatMap((rule) => [rule.name, rule.description, rule.value, rule.reach, rule.start, rule.end]),
    ...(product.colors || []), ...(product.sizes || []),
    ...(product.variants || []).flatMap((group) => [group.name, ...(group.values || [])]),
    product.price, product.originalPrice
  ].filter((item) => item !== null && item !== undefined).join(' ').toLowerCase();
  const knownNumbers = new Set((corpus.match(/\d+(?:[.,]\d+)?/g) || []).flatMap(normalizeAuditNumbers));
  const riskyRules = [
    { type: 'unsupported_claim', regex: /(销量第一|全网第一|全网最低|唯一|绝对|百分百|100%|零风险|保证有效|保证瘦|冠军|权威认证|明星同款|达人推荐|专利|医生推荐|官方认证|ランキング1位|売上no\.?1|唯一|絶対|必ず|100%|保証|認証|特許|医師推薦|公式)/i, message: '绝对化、认证或背书表达需要来源。' },
    { type: 'fake_scarcity', regex: /(库存|在庫|只剩\s*\d+|最后\s*\d+|马上售罄|倒计时|限量发售|即将售罄|残りわずか|残り\s*\d+|完売間近|カウントダウン|销量|卖出|売れた)/i, message: '库存、销量或稀缺表达需要实时依据。' },
    { type: 'cod_claim', regex: /(货到付款|cash\s*on\s*delivery|\bcod\b|代金引換|後払い)/i, message: 'COD/货到付款需要商品页明确支持。' }
  ];
  const liveWarnings = [];
  ['cn', 'jp'].forEach((language) => {
    fields.forEach((field) => {
      const text = String(direction?.[language]?.[field] || '');
      riskyRules.forEach((rule) => {
        const match = text.match(rule.regex);
        if (match) liveWarnings.push({ language, field, type: rule.type, message: rule.message, excerpt: match[0] });
      });
      (text.match(/\d+(?:[.,]\d+)?/g) || []).forEach((value) => {
        if (!normalizeAuditNumbers(value).some((number) => knownNumbers.has(number))) liveWarnings.push({ language, field, type: 'unsupported_number', message: `数字“${value}”未在商品页事实中找到，请核对来源。`, excerpt: value });
      });
    });
  });
  return liveWarnings.filter((warning, index, list) => list.findIndex((item) => item.language === warning.language && item.field === warning.field && item.type === warning.type && item.excerpt === warning.excerpt) === index);
}

function setQualityBadge(warnings) {
  const badge = qs('#qualityBadge');
  const label = qs('#qualityLabel');
  if (!badge || !label) return;
  badge.classList.remove('is-clean', 'is-warning', 'is-pending');
  if (!state.hasProject) {
    badge.classList.add('is-pending');
    label.textContent = '待审核';
  } else if (warnings.length) {
    badge.classList.add('is-warning');
    label.textContent = `建议核验 ${warnings.length} 项`;
  } else {
    badge.classList.add('is-clean');
    label.textContent = '事实检查通过';
  }
}

function refreshAuditUI() {
  const warnings = getLiveWarnings(directionData[state.direction], state.direction);
  setQualityBadge(warnings);
  qsa('.script-field').forEach((field) => {
    field.classList.remove('has-warning');
    qs('.audit-warning', field)?.remove();
  });
  warnings.forEach((warning) => {
    const field = qs(`[data-script="${warning.language}"][data-key="${warning.field}"]`)?.closest('.script-field');
    if (!field) return;
    field.classList.add('has-warning');
    const note = document.createElement('small');
    note.className = 'audit-warning';
    note.textContent = `⚠ ${warning.message}`;
    field.appendChild(note);
  });
  const allWarnings = state.hasProject && state.product
    ? directionData.reduce((total, direction, index) => total + getLiveWarnings(direction, index).length, 0)
    : (state.audit?.summary?.warningCount || 0);
  const warningCount = qs('.warning-number');
  const manualCount = state.manualFacts ? [state.manualFacts.productName, state.manualFacts.sellingPoints?.length, state.manualFacts.promotion].filter(Boolean).length : 0;
  if (warningCount) warningCount.textContent = String(allWarnings + manualCount).padStart(2, '0');
}

async function loadModelConfig() {
  try {
    const response = await fetch('/api/config');
    if (!response.ok) throw new Error('config unavailable');
    const config = await response.json();
    state.modelConfig = config;
    updateModelChip(config);
  } catch {
    state.modelConfig = null;
    updateModelChip({ connected: false, model: '未连接', endpoint: '本地代理未启动' });
  }
}

function updateModelChip(config = {}) {
  const chip = qs('#modelChip');
  chip.classList.toggle('is-offline', config.connected === false);
  qs('#modelName').textContent = config.model || '未配置模型';
  qs('#modelEndpoint').textContent = config.connected === false
    ? (config.endpoint || '服务端配置未完成')
    : `${config.endpoint || '服务端代理'} · 密钥不出浏览器`;
  const label = qs('.model-chip-label', chip);
  if (label) label.textContent = config.connected === false ? 'MODEL / 未配置' : 'MODEL / 已配置';
}

function setModelConfigStatus(message = '', type = '') {
  const status = qs('#modelConfigStatus');
  if (!status) return;
  status.textContent = message;
  status.className = `model-config-status${type ? ` is-${type}` : ''}`;
}

function setModelOptions(models = [], selected = '') {
  const select = qs('#modelNameSelect');
  if (!select) return;
  const names = [...new Set([...models, selected].filter(Boolean))];
  select.replaceChildren();
  if (!names.length) names.push('deepseek-v4.1-flash');
  names.forEach((name) => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    select.appendChild(option);
  });
  select.value = selected && names.includes(selected) ? selected : names[0];
}

function readModelConfigForm() {
  return {
    baseUrl: qs('#modelBaseUrl').value.trim(),
    model: qs('#modelNameSelect').value.trim(),
    timeoutSec: Number(qs('#modelTimeout').value || 120),
    apiKey: qs('#modelApiKey').value.trim()
  };
}

async function openModelConfig() {
  const modal = qs('#modelConfigModal');
  try {
    const response = await fetch('/api/model-config');
    if (!response.ok) throw new Error('无法读取模型配置');
    const config = await response.json();
    state.modelConfig = config;
    qs('#modelBaseUrl').value = config.baseUrl || '';
    qs('#modelTimeout').value = config.timeoutSec || 120;
    qs('#modelApiKey').value = '';
    setModelOptions([config.model], config.model);
    setModelConfigStatus(config.hasApiKey ? `已保存密钥：${config.maskedApiKey || '已隐藏'}，留空即可保留` : '尚未保存 API 密钥');
  } catch (error) {
    setModelConfigStatus(error.message || '读取配置失败', 'error');
  }
  modal.hidden = false;
  qs('#modelBaseUrl').focus();
}

function closeModelConfig() {
  qs('#modelConfigModal').hidden = true;
  setModelConfigStatus('');
}

async function saveModelConfig(event) {
  event?.preventDefault();
  const button = qs('#modelSaveTextBtn');
  const payload = readModelConfigForm();
  button.disabled = true;
  setModelConfigStatus('正在保存配置…');
  try {
    const result = await requestJson('/api/model-config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }, 30000);
    state.modelConfig = result.config;
    updateModelChip(result.config);
    setModelConfigStatus('配置已保存，下一次生成立即使用。', 'success');
    showToast(`已切换到 ${result.config.model}`);
    window.setTimeout(closeModelConfig, 500);
  } catch (error) {
    setModelConfigStatus(error.message || '保存配置失败', 'error');
  } finally {
    button.disabled = false;
  }
}

async function readAvailableModels() {
  const button = qs('#modelReadBtn');
  button.disabled = true;
  setModelConfigStatus('正在读取模型列表…');
  try {
    const result = await requestJson('/api/model-config/models', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(readModelConfigForm())
    }, 35000);
    const selected = qs('#modelNameSelect').value;
    setModelOptions(result.models || [], selected);
    setModelConfigStatus(`已读取 ${result.models?.length || 0} 个模型，请选择后保存。`, 'success');
  } catch (error) {
    setModelConfigStatus(error.message || '读取模型失败，可直接填写自定义模型名称。', 'error');
  } finally {
    button.disabled = false;
  }
}

async function testModelConfig(saved = false) {
  const button = qs(saved ? '#modelSavedTestBtn' : '#modelTestBtn');
  button.disabled = true;
  setModelConfigStatus('正在用所选模型测试生成…');
  try {
    const payload = saved ? {} : readModelConfigForm();
    const result = await requestJson('/api/model-config/test', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
    }, 35000);
    setModelConfigStatus(`模型「${result.model}」生成测试通过。`, 'success');
  } catch (error) {
    setModelConfigStatus(error.message || '连接测试失败', 'error');
  } finally {
    button.disabled = false;
  }
}

async function requestJson(url, options, timeoutMs) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    let payload;
    try { payload = await response.json(); } catch { payload = {}; }
    if (!response.ok) throw Object.assign(new Error(payload.error || `请求失败（${response.status}）`), { status: response.status, product: payload.product });
    return payload;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function getScript(language) {
  return fields.map((key) => qs(`[data-script="${language}"][data-key="${key}"]`).value.trim()).filter(Boolean).join(' ');
}

function refreshFullScripts() {
  ['cn', 'jp'].forEach((language) => {
    const full = qs(`#full${language === 'cn' ? 'Cn' : 'Jp'}`);
    const text = getScript(language);
    full.value = text;
    const count = qs(`[data-count-for="${language}"]`);
    count.textContent = `${text.replace(/\s/g, '').length} 字`;
  });
}

function loadDirection(index) {
  const data = directionData[index];
  state.direction = index;
  qs('#directionCode').textContent = data.code;
  qs('#directionTitle').textContent = data.title;
  qs('#directionDesc').textContent = data.desc;
  qs('#audienceLabel').textContent = data.audience;
  const firstShot = qs('#firstShot');
  firstShot.hidden = !state.hasProject || !data.firstShot;
  qs('span', firstShot).textContent = state.hasProject ? data.firstShot || '' : '';
  qs('#rewriteForm').hidden = !state.hasProject;
  if (!state.rewriting) qs('#rewriteStatus').textContent = '';
  if (!state.hasProject) {
    qsa('[data-script]').forEach((field) => { field.value = ''; });
    refreshFullScripts();
    qsa('.direction-tab').forEach((tab, tabIndex) => {
      const active = tabIndex === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    refreshAuditUI();
    return;
  }
  ['cn', 'jp'].forEach((language) => {
    fields.forEach((key) => {
      qs(`[data-script="${language}"][data-key="${key}"]`).value = data[language][key];
    });
  });
  qsa('.direction-tab').forEach((tab, tabIndex) => {
    const active = tabIndex === index;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  refreshFullScripts();
  refreshAuditUI();
}

function clearProject() {
  directionData = JSON.parse(JSON.stringify(starterDirections));
  state.hasProject = false;
  state.product = null;
  state.audit = null;
  state.manualFacts = null;
  state.generation = null;
  state.direction = 0;
  qs('#reviewPanel').hidden = true;
  qs('#firstShot').hidden = true;
  qs('#rewriteForm').hidden = true;
  qs('#rewriteStatus').textContent = '';
  qs('#diversityNote').hidden = true;
  qs('#generationStatus').textContent = '尚未生成';
  qs('#factsEditor').hidden = true;
  qs('#productUrl').value = '';
  qs('.product-type').textContent = 'NEW PROJECT · 未解析';
  qs('#productName').textContent = '等待输入商品链接';
  const badge = qs('.verified-badge');
  badge.classList.add('is-pending');
  badge.innerHTML = '<span>·</span> 等待解析';
  qs('#sellingPoints').innerHTML = '<span class="fact-empty">解析后显示商品卖点</span>';
  qs('.promotion-copy').textContent = '解析后显示商品页促销信息';
  qs('.source-caption').textContent = '尚未读取商品页';
  const factCounts = qsa('.fact-strip strong');
  if (factCounts[0]) factCounts[0].textContent = '00';
  if (factCounts[1]) factCounts[1].textContent = '00';
  qs('#directionCode').textContent = '01';
  qs('#directionTitle').textContent = '等待生成';
  qs('#directionDesc').textContent = '提交商品链接后，这里会出现可编辑的口播脚本。';
  qs('#audienceLabel').textContent = '等待商品资料';
  qsa('[data-script]').forEach((field) => {
    field.value = '';
    field.placeholder = '生成后可编辑';
  });
  qsa('.direction-tab').forEach((tab, index) => {
    const active = index === 0;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  refreshFullScripts();
  refreshAuditUI();
}

function applyProductFacts(product) {
  if (!product?.title) return;
  state.product = product;
  const manual = state.manualFacts;
  qs('.product-type').textContent = `PRODUCT PAGE · ${product.hostname || '已读取'}`;
  qs('#productName').textContent = manual?.productName || product.title;
  const badge = qs('.verified-badge');
  badge.classList.remove('is-pending');
  badge.innerHTML = '<span>✓</span> 资料已整理';
  const tags = [];
  (manual?.sellingPoints || product.sellingPoints || []).slice(0, 8).forEach((point) => tags.push({ label: point, detail: true }));
  if (product.price) tags.push({ label: `页面价格 ${formatPrice(product, product.price)}` });
  if (product.colors?.length) tags.push({ label: `${product.colors.length} 色可选` });
  if (product.sizes?.length) tags.push({ label: `${product.sizes.length} 个尺码` });
  if (product.promotionText) tags.push({ label: '商品页促销已读取' });
  if (manual) tags.push({ label: '人工补充 · 待核验' });
  const points = qs('#sellingPoints');
  points.replaceChildren();
  (tags.length ? tags : [{ label: '商品页信息已读取' }]).forEach((tag) => {
    const item = document.createElement('span');
    item.className = `fact-tag${tag.detail ? ' fact-tag-detail' : ''}`;
    item.textContent = tag.label;
    points.appendChild(item);
  });
  const promotion = qs('.promotion-copy');
  promotion.replaceChildren();
  if (product.price || product.originalPrice) {
    const priceLine = document.createElement('div');
    priceLine.className = 'promotion-price-line';
    if (product.originalPrice && product.originalPrice !== product.price) {
      const original = document.createElement('s');
      original.textContent = formatPrice(product, product.originalPrice);
      priceLine.append('原价 ', original, ' · ');
    }
    if (product.price) {
      const current = document.createElement('strong');
      current.textContent = formatPrice(product, product.price);
      priceLine.append('当前价 ', current);
    }
    promotion.appendChild(priceLine);
  }
  const promotionItems = [
    ...(product.promotionRules || []).map((rule) => ({
      label: `${rule.name || rule.description}${rule.start && rule.end ? `（${rule.start} 至 ${rule.end}）` : ''}`,
      status: rule.status || 'active'
    })),
    ...(product.promotionHighlights || []).filter((line) => !/库存|在庫|售罄|売れた|销量|卖出|售出|残りわずか/i.test(line)).map((label) => ({ label, status: 'highlight' }))
  ];
  promotionItems.filter((item, index, list) => list.findIndex((other) => other.label === item.label) === index).slice(0, 8).forEach(({ label, status }) => {
    const item = document.createElement('span');
    item.className = `promotion-tag${['expired', 'upcoming', 'hidden'].includes(status) ? ' is-inactive' : ''}`;
    const statusLabel = { expired: '已结束', upcoming: '未开始', hidden: '未公开' }[status];
    item.textContent = statusLabel ? `${statusLabel} · ${label}` : label;
    promotion.appendChild(item);
  });
  if (manual?.promotion) {
    const item = document.createElement('span');
    item.className = 'promotion-tag is-manual';
    item.textContent = `人工补充 · ${manual.promotion}`;
    promotion.appendChild(item);
  }
  if (!promotion.children.length) promotion.textContent = '暂未识别到明确促销，请查看商品页核对';
  const source = qs('.source-caption');
  source.replaceChildren();
  const link = document.createElement('a');
  link.href = product.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = `来源：${product.hostname || '商品页'} 公开信息 ↗`;
  source.appendChild(link);
  const factCounts = qsa('.fact-strip strong');
  if (factCounts[0]) factCounts[0].textContent = String(tags.length).padStart(2, '0');
  refreshAuditUI();
}

function showToast(message) {
  const toast = qs('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

async function copyText(text, message = '文案已复制到剪贴板') {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement('textarea');
    helper.value = text;
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    helper.remove();
  }
  showToast(message);
}

qsa('[data-script]').forEach((field) => field.addEventListener('input', () => {
  if (state.hasProject && directionData[state.direction]) {
    directionData[state.direction][field.dataset.script][field.dataset.key] = field.value;
  }
  refreshFullScripts();
  refreshAuditUI();
}));

qsa('.direction-tab').forEach((tab) => {
  tab.addEventListener('click', () => loadDirection(Number(tab.dataset.direction)));
});

qsa('[data-copy-target]').forEach((button) => {
  button.addEventListener('click', () => copyText(qs(`#${button.dataset.copyTarget}`).value));
});

qs('#copyAllBtn').addEventListener('click', () => copyText(`${qs('#fullCn').value}\n\n${qs('#fullJp').value}`, '中日双语文案已复制'));

qs('#guardSwitch').addEventListener('click', (event) => {
  state.guard = !state.guard;
  const button = event.currentTarget;
  button.classList.toggle('is-on', state.guard);
  button.setAttribute('aria-checked', String(state.guard));
  showToast(state.guard ? '事实约束模式已开启' : '事实约束模式已关闭');
});

qs('#modelConfigBtn').addEventListener('click', openModelConfig);
qs('#modelConfigClose').addEventListener('click', closeModelConfig);
qs('#modelConfigCancel').addEventListener('click', closeModelConfig);
qs('#modelConfigModal').addEventListener('click', (event) => {
  if (event.target === event.currentTarget) closeModelConfig();
});
qs('#modelConfigForm').addEventListener('submit', saveModelConfig);
qs('#modelReadBtn').addEventListener('click', readAvailableModels);
qs('#modelTestBtn').addEventListener('click', () => testModelConfig(false));
qs('#modelSavedTestBtn').addEventListener('click', () => testModelConfig(true));
qs('#modelAddBtn').addEventListener('click', () => {
  const input = qs('#modelCustomName');
  const name = input.value.trim();
  if (!name) {
    setModelConfigStatus('请输入完整模型 ID 后再添加。', 'error');
    input.focus();
    return;
  }
  setModelOptions([name], name);
  input.value = '';
  setModelConfigStatus(`已添加并选用 ${name}，保存后生效。`, 'success');
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !qs('#modelConfigModal').hidden) closeModelConfig();
});

function currentSettings() {
  return {
    market: qs('#marketSelect').value, platform: qs('#platformSelect').value,
    duration: qs('#durationSelect').value, tone: qs('#toneSelect').value, factGuard: state.guard
  };
}

function currentManualFacts() {
  return state.manualFacts ? { ...state.manualFacts, manual: true } : {};
}

function setRunControls() {
  const busy = state.running || state.rewriting;
  ['generateBtn', 'inspectBtn', 'confirmGenerateBtn', 'resetBtn', 'rewriteBtn'].forEach((id) => { qs(`#${id}`).disabled = busy; });
  qs('#productUrl').readOnly = state.running;
}

function showReview(product) {
  const timestamp = product.observedAt && new Date(product.observedAt);
  const time = timestamp && Number.isFinite(timestamp.valueOf())
    ? new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(timestamp)
    : '';
  qs('#reviewStatus').textContent = time ? `商品页读取于 ${time}（北京时间），活动以页面当前信息为准。` : '请对照商品来源核对价格和优惠条件。';
  qs('#reviewPanel').hidden = false;
}

async function runProductAction(mode) {
  if (state.running || state.rewriting) return;
  const rawUrl = qs('#productUrl').value.trim();
  let url;
  try {
    const parsed = new URL(rawUrl);
    if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error();
    url = parsed.href;
  } catch {
    showToast('请先输入有效的商品链接');
    qs('#productUrl').focus();
    return;
  }
  if (mode === 'confirm' && state.product?.url !== url) {
    qs('#reviewPanel').hidden = true;
    showToast('链接已变更，请重新核对商品资料');
    return;
  }
  if (mode === 'confirm' && !qs('#factsEditor').hidden) {
    showToast('请先保存或取消正在编辑的商品资料');
    return;
  }
  if (url !== state.product?.url && url !== state.generation?.url) {
    clearProject();
    qs('#productUrl').value = rawUrl;
  }
  const label = qs('#generateBtn .button-label');
  const inspectLabel = qs('#inspectBtn');
  const confirmLabel = qs('#confirmGenerateBtn');
  const settings = currentSettings();
  state.running = true;
  setRunControls();
  label.textContent = '正在读取商品页…';
  if (mode === 'inspect') inspectLabel.textContent = '正在读取…';
  let generating = false;
  try {
    if (mode !== 'confirm') {
      try {
        const { product } = await requestJson('/api/inspect', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productUrl: url })
        }, 35000);
        applyProductFacts(product);
        if (mode === 'inspect') {
          showReview(product);
          qs('#reviewPanel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          showToast('资料已读取，核对后再生成');
          return;
        }
      } catch (error) {
        if (mode === 'inspect' || settings.factGuard) throw error;
        showToast('商品页读取失败，已按关闭事实约束模式继续');
      }
    }
    generating = true;
    label.textContent = '正在生成文案…';
    if (mode === 'confirm') confirmLabel.textContent = '正在生成…';
    const modelTimeoutMs = ((Number(state.modelConfig?.timeoutSec) || 120) + 35) * 1000;
    const payload = await requestJson('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productUrl: url, facts: state.product?.url === url ? currentManualFacts() : {}, settings,
        productRevision: mode === 'confirm' ? state.product.revision : undefined
      })
    }, modelTimeoutMs);
    const generated = normalizeGeneratedDirections(payload);
    if (!generated) throw new Error('模型返回格式有误，请重试');
    directionData = generated;
    state.hasProject = true;
    state.audit = payload.audit || null;
    state.generation = { url, settings };
    applyProductFacts(payload.product);
    if (mode === 'confirm' && payload.product) showReview(payload.product);
    const notes = Array.isArray(payload.diversityNotes) ? payload.diversityNotes : [];
    const diversity = qs('#diversityNote');
    diversity.textContent = notes.length ? `生成时的差异检查：${notes.join(' ')} 可用局部重写调整开场。` : '';
    diversity.hidden = notes.length === 0;
    qs('#generationStatus').textContent = `已生成 ${generated.length} 组`;
    refreshDirectionTabs(settings.tone);
    loadDirection(0);
    qs('#scriptPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`已使用 ${payload.model || '配置模型'} 生成 ${generated.length} 组文案`);
  } catch (error) {
    console.error(error);
    if (error.status === 409 && error.product) {
      applyProductFacts(error.product);
      showReview(error.product);
      showToast(error.message);
      return;
    }
    const message = error.name === 'AbortError'
      ? (generating ? '模型响应超时，请稍后重试' : '商品页读取超时，请稍后重试')
      : (error.message || '请检查服务端配置');
    showToast(`${generating ? '模型调用失败' : '商品资料读取失败'}：${message}`);
  } finally {
    state.running = false;
    setRunControls();
    label.textContent = '解析并生成';
    inspectLabel.textContent = '先核对资料';
    confirmLabel.textContent = '确认资料并生成';
  }
}

qs('#sourceForm').addEventListener('submit', (event) => {
  event.preventDefault();
  runProductAction('auto');
});
qs('#inspectBtn').addEventListener('click', () => runProductAction('inspect'));
qs('#confirmGenerateBtn').addEventListener('click', () => runProductAction('confirm'));
qs('#productUrl').addEventListener('input', () => {
  if (qs('#productUrl').value.trim() !== state.product?.url) qs('#reviewPanel').hidden = true;
});

qs('#rewriteForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (state.running || state.rewriting || !state.hasProject || !state.generation) return;
  const index = state.direction;
  const language = qs('#rewriteLanguage').value;
  const field = qs('#rewriteField').value;
  const goal = qs('#rewriteGoal').value;
  const direction = directionData[index];
  const original = direction[language][field];
  const status = qs('#rewriteStatus');
  state.rewriting = true;
  setRunControls();
  status.textContent = '正在重写这一段…';
  try {
    const result = await requestJson('/api/rewrite', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productUrl: state.generation.url, settings: state.generation.settings,
        facts: currentManualFacts(), direction: direction.title, language, field, goal,
        context: { ...direction[language] }
      })
    }, ((Number(state.modelConfig?.timeoutSec) || 120) + 35) * 1000);
    if (direction !== directionData[index] || direction[language][field] !== original) {
      status.textContent = '该段已手动编辑，保留你的修改。';
      return;
    }
    direction[language][field] = result.text;
    if (state.direction === index) {
      qs(`[data-script="${language}"][data-key="${field}"]`).value = result.text;
      refreshFullScripts();
      refreshAuditUI();
    }
    status.textContent = `第 ${index + 1} 组已更新，仅替换所选段落。`;
  } catch (error) {
    status.textContent = error.name === 'AbortError' ? '改写超时，原段落已保留。' : error.message;
  } finally {
    state.rewriting = false;
    setRunControls();
  }
});

qs('#resetBtn').addEventListener('click', () => {
  clearProject();
  refreshDirectionTabs();
  qs('#productUrl').focus();
  showToast('已准备一个新的项目');
});

qs('#editFactsBtn').addEventListener('click', () => {
  if (!state.product) {
    showToast('请先解析商品页，再编辑资料');
    return;
  }
  const editor = qs('#factsEditor');
  qs('#editProductName').value = state.manualFacts?.productName || state.product.title || '';
  qs('#editSellingPoints').value = (state.manualFacts?.sellingPoints || state.product.sellingPoints || []).join('\n');
  qs('#editPromotion').value = state.manualFacts?.promotion || '';
  editor.hidden = !editor.hidden;
  if (!editor.hidden) qs('#editProductName').focus();
});

qs('#cancelFactsBtn').addEventListener('click', () => { qs('#factsEditor').hidden = true; });

qs('#factsEditor').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!state.product) return;
  state.manualFacts = {
    productName: qs('#editProductName').value.trim(),
    sellingPoints: qs('#editSellingPoints').value.split(/\r?\n/).map((point) => point.trim()).filter(Boolean).slice(0, 12),
    promotion: qs('#editPromotion').value.trim()
  };
  applyProductFacts(state.product);
  qs('#factsEditor').hidden = true;
  showToast('资料已更新；下次生成会使用补充内容');
});

qs('#durationSelect').addEventListener('change', (event) => {
  qs('#durationLabel').textContent = event.target.value;
  showToast(`已切换到 ${event.target.value} 秒口播`);
});

['marketSelect', 'platformSelect', 'toneSelect'].forEach((id) => {
  qs(`#${id}`).addEventListener('change', (event) => {
    if (id === 'toneSelect' && !state.hasProject) refreshDirectionTabs(event.target.value);
    showToast(`已更新${event.target.options[event.target.selectedIndex].text}`);
  });
});

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    qs('#productUrl').focus();
  }
});

function updateCurrentDate() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Shanghai', month: '2-digit', day: '2-digit', year: 'numeric'
  }).formatToParts(new Date()).map((part) => [part.type, part.value]));
  const dateNode = qs('.topbar-meta .mono');
  if (dateNode) dateNode.textContent = `${parts.month} / ${parts.day} / ${parts.year}`;
}

clearProject();
refreshDirectionTabs();
updateCurrentDate();
loadModelConfig();
