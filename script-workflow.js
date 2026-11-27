const SCRIPT_FIELDS = ['hook', 'pain', 'intro', 'proof', 'promotion', 'cta'];
const REWRITE_GOALS = {
  specific: '更具体：用一个可以描述或拍出来的商品细节，删掉空泛评价。',
  conversational: '更口语：像真人在对镜头说话；日语要地道，不逐字翻译中文。',
  concise: '更简洁：保留有用信息与价格条件，删除重复内容，尽量压成一句。'
};
const COD_ANGLES = [
  '01 结果暴击：先给可见的穿着或使用结果，首镜展示结果，不先念价格。',
  '02 痛点质问：从一个真实的使用难题发问，首镜拍出造成困扰的动作。',
  '03 现场实测：先演示一个商品结构或操作，首镜是动作近景；不虚构测试结果。',
  '04 场景冲突：用具体地点、情境或前后用途切入，首镜要让人看出场景，避免重复实测动作。',
  '05 价格反杀：优先讲清已有的成交价或多件门槛，首镜用价格／优惠卡。若无价格依据，用选款决策切入，别编优惠。'
];

function normalizeSettings(settings) {
  const pick = (value, choices, fallback) => choices.includes(value) ? value : fallback;
  return {
    market: pick(settings?.market, ['jp', 'us', 'cn'], 'jp'),
    platform: pick(settings?.platform, ['tiktok', 'reels', 'ads'], 'tiktok'),
    duration: pick(String(settings?.duration), ['30', '45', '60'], '45'),
    tone: pick(settings?.tone, ['cod', 'natural', 'sharp', 'expert'], 'cod'),
    factGuard: settings?.factGuard !== false
  };
}

function dynamicClaim(value) {
  return /库存|在庫|售罄|売り切れ|完売間近|倒[计計]时|倒計時|カウントダウン|只剩\s*[\d一二两三四五六七八九十]+\s*(?:件|条|双|个|点)|残り\s*\d+\s*(?:点|枚|着|個)|残りわずか|(?:售出|已售|卖出|销量|月销|周销|累计销售|売れた|販売実績)|\b(?:stock|sold out|units sold)\b/i.test(value || '');
}

function writingFacts(product, manual) {
  // Use discrete facts, not the raw page, transient counters or unrelated offer states.
  const text = (value, size = 420) => typeof value === 'string' ? value.trim().slice(0, size) : '';
  const clean = (value, size) => dynamicClaim(value) ? '' : text(value, size);
  const list = (values) => (Array.isArray(values) ? values : []).map((value) => clean(value)).filter(Boolean).slice(0, 12);
  const inactive = (product?.promotionRules || []).filter((rule) => rule.status !== 'active')
    .flatMap(({ name, description }) => [text(name), text(description)]).filter(Boolean);
  return {
    title: clean(product?.title, 200),
    price: product?.price ?? null,
    originalPrice: product?.originalPrice ?? null,
    currency: clean(product?.currency, 10),
    colors: list(product?.colors),
    sizes: list(product?.sizes),
    sellingPoints: list(product?.sellingPoints),
    promotionRules: (product?.promotionRules || []).filter((rule) => rule.status === 'active' && !dynamicClaim(`${rule.name} ${rule.description}`))
      .map(({ name, description, type, value, reach, start, end }) => ({ name, description, type, value, reach, start, end })),
    promotionHighlights: list(product?.promotionHighlights).filter((line) => !inactive.some((item) => line.includes(item) || item.includes(line))),
    manual: manual?.manual === true ? {
      productName: clean(manual.productName, 200), sellingPoints: list(manual.sellingPoints), promotion: clean(manual.promotion, 500)
    } : null
  };
}

function directionIssues(directions, tone) {
  const issues = [];
  const normalized = (value) => value.trim().toLowerCase().replace(/[\p{P}\p{S}\s]/gu, '');
  const similar = (a, b) => {
    if (!a || !b) return false;
    if (a === b) return true;
    const length = Math.min(a.length, b.length);
    return length >= 9 && a.slice(0, 9) === b.slice(0, 9);
  };
  const tracked = [['firstShot'], ['cn', 'hook'], ['jp', 'hook']];
  if (!Array.isArray(directions) || directions.length !== 5 || directions.some((d, i) =>
    !d || typeof d !== 'object' || (tone === 'cod' && (
      String(d.code).padStart(2, '0') !== String(i + 1).padStart(2, '0') ||
      typeof d.firstShot !== 'string' || !d.firstShot.trim())) ||
    ['cn', 'jp'].some((lang) => SCRIPT_FIELDS.some((key) => typeof d[lang]?.[key] !== 'string'
      || (['hook', 'cta'].includes(key) && !d[lang][key].trim()))))) {
    return [{ type: 'schema', detail: '输出应为完整的 5 组中日文案，COD 组需包含首镜建议。' }];
  }
  directions.forEach((d, i) => {
    if (['cn', 'jp'].some((lang) => SCRIPT_FIELDS.some((key) => dynamicClaim(d[lang][key]))) || dynamicClaim(d.firstShot)) {
      issues.push({ type: 'dynamic', detail: `第 ${i + 1} 组含库存、销量或售罄话术。` });
    }
    if (tone !== 'cod') return;
    const genericOpen = /^(?:先?别划走|先?等一下|等等|救命|ちょっと待って|待って|スクロールしないで)/;
    for (const [lang, field] of tracked) {
      const raw = field ? d[lang][field] : d[lang];
      const phrase = normalized(raw);
      const previous = directions.slice(0, i).findIndex((other) => {
        const prior = normalized(field ? other[lang][field] : other[lang]);
        if (field && phrase.match(genericOpen)?.[0] && phrase.match(genericOpen)[0] === prior.match(genericOpen)?.[0]) return true;
        return similar(phrase, prior);
      });
      if (previous >= 0) issues.push({
        type: 'duplicate',
        detail: `第 ${previous + 1} 和 ${i + 1} 组的${field ? (lang === 'cn' ? '中文钩子' : '日语钩子') : '首镜'}过于相似。`
      });
    }
  });
  return issues;
}

module.exports = { SCRIPT_FIELDS, REWRITE_GOALS, COD_ANGLES, normalizeSettings, writingFacts, dynamicClaim, directionIssues };
