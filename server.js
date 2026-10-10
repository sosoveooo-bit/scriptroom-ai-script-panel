const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { URL } = require('node:url');

function readEnvFile() {
  const filePath = path.join(__dirname, '.env');
  return fs.readFile(filePath, 'utf8')
    .then((contents) => Object.fromEntries(contents
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#') && line.includes('='))
      .map((line) => {
        const separator = line.indexOf('=');
        return [line.slice(0, separator).trim(), line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, '')];
      })))
    .catch(() => ({}));
}

const env = {};
const envPromise = readEnvFile().then((values) => Object.assign(env, values));
const productCache = new Map();
const PRODUCT_CACHE_TTL = 5 * 60 * 1000;
const MODEL_CONFIG_FILE = path.join(__dirname, '.env');
const DEFAULT_MODEL_TIMEOUT_SEC = 120;
let runtimeConfig = null;
const skillFilePath = path.resolve(__dirname, 'skills', 'scriptroom-cod-direct-response', 'SKILL.md');
const skillInstructionsPromise = fs.readFile(skillFilePath, 'utf8')
  .then((contents) => contents.replace(/^---[\s\S]*?---\s*/u, '').trim())
  .catch(() => '使用事实优先的 COD 直效口播结构，输出五个差异化方向。');

function getConfig() {
  if (runtimeConfig) return { ...runtimeConfig };
  const baseUrl = (process.env.MODEL_BASE_URL || env.MODEL_BASE_URL || '').replace(/\/+$/, '');
  const apiKey = process.env.MODEL_API_KEY || env.MODEL_API_KEY || '';
  const model = process.env.MODEL_NAME || env.MODEL_NAME || 'deepseek-v4.1-flash';
  const timeoutSec = clampNumber(process.env.MODEL_TIMEOUT_SEC || env.MODEL_TIMEOUT_SEC, DEFAULT_MODEL_TIMEOUT_SEC, 10, 600);
  return { baseUrl, apiKey, model, timeoutSec };
}

function clampNumber(value, fallback, min, max) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, Math.round(number))) : fallback;
}

function maskApiKey(apiKey) {
  const value = String(apiKey || '');
  if (!value) return '';
  if (value.length <= 8) return `${value.slice(0, 2)}••••`;
  return `${value.slice(0, 4)}••••${value.slice(-4)}`;
}

function getPublicConfig(config = getConfig()) {
  let endpoint = '本地模型';
  try { endpoint = new URL(config.baseUrl).hostname; } catch { /* use local label */ }
  return {
    baseUrl: config.baseUrl,
    model: config.model,
    timeoutSec: config.timeoutSec,
    endpoint: `${endpoint} · 服务端代理`,
    connected: Boolean(config.baseUrl && config.apiKey),
    hasApiKey: Boolean(config.apiKey),
    maskedApiKey: maskApiKey(config.apiKey)
  };
}

function normalizeModelConfig(input = {}, current = getConfig()) {
  const baseUrl = String(input.baseUrl ?? current.baseUrl ?? '').trim().replace(/\/+$/, '');
  const model = String(input.model ?? current.model ?? '').trim();
  const apiKey = input.apiKey === undefined || String(input.apiKey).trim() === ''
    ? current.apiKey
    : String(input.apiKey).trim();
  const timeoutSec = clampNumber(input.timeoutSec ?? current.timeoutSec, DEFAULT_MODEL_TIMEOUT_SEC, 10, 600);
  if (!/^https?:\/\//i.test(baseUrl)) throw new Error('请输入以 http:// 或 https:// 开头的 API 地址');
  if (!model) throw new Error('请输入模型名称');
  if (!apiKey) throw new Error('请输入 API 密钥');
  return { baseUrl, apiKey, model, timeoutSec };
}

async function saveModelConfig(config) {
  const lines = [
    `MODEL_BASE_URL=${config.baseUrl}`,
    `MODEL_API_KEY=${config.apiKey}`,
    `MODEL_NAME=${config.model}`,
    `MODEL_TIMEOUT_SEC=${config.timeoutSec}`,
    `PORT=${process.env.PORT || env.PORT || 4173}`
  ];
  await fs.writeFile(MODEL_CONFIG_FILE, `${lines.join('\n')}\n`, 'utf8');
  runtimeConfig = { ...config };
  Object.assign(env, {
    MODEL_BASE_URL: config.baseUrl,
    MODEL_API_KEY: config.apiKey,
    MODEL_NAME: config.model,
    MODEL_TIMEOUT_SEC: String(config.timeoutSec)
  });
}

async function fetchModelModels(config) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), Math.min(config.timeoutSec * 1000, 30000));
  try {
    const response = await fetch(`${config.baseUrl}/models`, {
      signal: controller.signal,
      headers: { Authorization: `Bearer ${config.apiKey}` }
    });
    const raw = await response.text();
    let payload;
    try { payload = JSON.parse(raw); } catch { payload = {}; }
    if (!response.ok) throw new Error(payload?.error?.message || payload?.message || `模型服务返回 ${response.status}`);
    const models = Array.isArray(payload?.data)
      ? payload.data.map((item) => typeof item === 'string' ? item : item?.id).filter(Boolean)
      : [];
    return [...new Set(models)];
  } finally {
    clearTimeout(timeoutId);
  }
}

async function testModelConnection(config) {
  try {
    const models = await fetchModelModels(config);
    return { connected: true, method: 'models', models };
  } catch (modelsError) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), Math.min(config.timeoutSec * 1000, 30000));
    try {
      const response = await fetch(`${config.baseUrl}/chat/completions`, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
        body: JSON.stringify({ model: config.model, messages: [{ role: 'user', content: 'Reply with OK.' }], max_tokens: 2, stream: false })
      });
      const raw = await response.text();
      let payload;
      try { payload = JSON.parse(raw); } catch { payload = {}; }
      if (!response.ok) throw new Error(payload?.error?.message || payload?.message || `模型服务返回 ${response.status}`);
      return { connected: true, method: 'chat.completions', models: [] };
    } catch (error) {
      const detail = error.name === 'AbortError' ? '连接超时' : (error.message || '网络不可达');
      throw new Error(`无法连接模型节点：${detail}`);
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body)
  });
  res.end(body);
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) reject(new Error('请求体过大'));
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function htmlToText(value) {
  return String(value || '')
    .replace(/<!--[^]*?-->/g, ' ')
    .replace(/<script[^>]*>[^]*?<\/script>/gi, ' ')
    .replace(/<style[^>]*>[^]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&times;/gi, '×')
    .replace(/&plusmn;/gi, '±')
    .replace(/&zwj;/gi, '')
    .replace(/&bull;/gi, '•')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/\\s+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractPromotionPoints(markup) {
  const source = String(markup || '');
  if (!source) return [];
  const points = [];
  const add = (value) => {
    const text = htmlToText(value).replace(/^[-•·]+\s*/, '').trim();
    if (text.length < 8 || text.length > 420) return;
    if (!points.some((point) => point === text || point.includes(text) || text.includes(point))) points.push(text);
  };
  const headline = source.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i);
  const authority = source.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  if (headline) add(headline[1]);
  if (authority) add(authority[1]);
  for (const match of source.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)) add(match[1]);
  return points.slice(0, 8);
}

function extractPromotionHighlights(markup) {
  const source = String(markup || '');
  if (!source) return [];
  const highlights = [];
  const add = (value) => {
    const text = htmlToText(value).replace(/^[-•·]+\s*/, '').trim();
    if (text.length < 4 || text.length > 260) return;
    if (!highlights.some((item) => item === text || item.includes(text) || text.includes(item))) highlights.push(text);
  };
  const keyword = /(送料無料|送料|配送|返品|交換|返金|期間限定|残りわずか|特別大放出|限界価格|セール|优惠|满减|折扣|免邮)/i;
  for (const match of source.matchAll(/<([a-z][\w-]*)[^>]*>([^<>]*(?:<[^>]+>[^<>]*)?[^<>]*)<\/\1>/gi)) {
    if (keyword.test(match[2])) add(match[2]);
  }
  return highlights.slice(0, 10);
}

function extractVariantGroups(optionGroups) {
  return optionGroups
    .filter((group) => group && (group.name || group.originName))
    .map((group) => ({
      name: group.name || group.originName,
      values: [...new Set((group.values || []).map((item) => item?.name).filter(Boolean))].slice(0, 30)
    }))
    .filter((group) => group.values.length);
}

function extractPromotionRules(items) {
  const now = Date.now();
  return (Array.isArray(items) ? items : []).map((item) => {
    const start = item?.start || '';
    const end = item?.end || '';
    const startTime = Date.parse(start);
    const endTime = Date.parse(end);
    const visible = item?.isVisible !== 0;
    let status = 'active';
    if (!visible) status = 'hidden';
    else if (Number.isFinite(startTime) && now < startTime) status = 'upcoming';
    else if (Number.isFinite(endTime) && now > endTime + 24 * 60 * 60 * 1000) status = 'expired';
    return {
      name: item?.name || '',
      description: item?.desc || '',
      type: item?.distype || '',
      value: item?.value ?? null,
      reach: item?.reach || '',
      start,
      end,
      visible,
      status
    };
  }).filter((item) => item.name || item.description || item.value !== null);
}

function extractWindowJson(html, variableName) {
  const marker = `window.${variableName}`;
  const startAt = html.indexOf(marker);
  if (startAt < 0) return null;
  const objectStart = html.indexOf('{', startAt);
  if (objectStart < 0) return null;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = objectStart; index < html.length; index += 1) {
    const char = html[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') { inString = true; continue; }
    if (char === '{') depth += 1;
    if (char === '}') {
      depth -= 1;
      if (depth === 0) {
        try { return JSON.parse(html.slice(objectStart, index + 1)); } catch { return null; }
      }
    }
  }
  return null;
}

function markdownToText(value) {
  return htmlToText(String(value || '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, ' $1 ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, ' $1 ')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/[*_~`]/g, ' '));
}

function extractMarkdownProductFacts(markdown, parsedUrl) {
  const source = String(markdown || '');
  if (!source) return null;
  const titleMatch = source.match(/^Title:\s*(.+)$/im);
  const headingMatch = source.match(/^#\s+(.+)$/m);
  const title = markdownToText(titleMatch?.[1] || headingMatch?.[1] || '');
  if (title.length < 2) return null;

  const headingStart = headingMatch ? headingMatch.index : 0;
  const nextSection = source.indexOf('\n## ', headingStart + 1);
  const section = source.slice(headingStart, nextSection > headingStart ? nextSection : source.length);
  const sectionLines = section.split(/\r?\n/).map((line) => markdownToText(line)).map((line) => line.trim()).filter(Boolean);
  const moneyValues = [...section.matchAll(/(?:^|\s)([\d,]+(?:\.\d+)?)\s*円/g)]
    .map((match) => Number(String(match[1]).replace(/,/g, '')))
    .filter((value) => Number.isFinite(value));
  const currentPrice = moneyValues[0] || null;
  const originalPrice = moneyValues[1] || null;
  const promotionLines = sectionLines.filter((line) => /(購入で|OFF|％|%|円引き|送料無料|返品|保証|安全決済|売れた|在庫僅か|残り)/i.test(line));
  const promotionRules = [];
  for (const line of promotionLines) {
    const match = line.match(/(\d+)\s*点購入\s*で\s*(\d+(?:\.\d+)?)\s*[%％]?\s*OFF/i);
    if (match) {
      promotionRules.push({
        name: `${match[1]}点购买优惠`,
        description: line,
        type: 'discount',
        value: Number(match[2]),
        reach: Number(match[1]),
        start: '',
        end: '',
        visible: true,
        status: 'active'
      });
    }
  }
  const colorStart = section.search(/颜色|カラー/i);
  const sizeStart = section.search(/尺码|サイズ/i);
  const quantityStart = section.search(/数量|在庫|库存/i);
  const colorBlock = colorStart >= 0
    ? section.slice(colorStart, sizeStart > colorStart ? sizeStart : section.length)
    : '';
  const sizeBlock = sizeStart >= 0
    ? section.slice(sizeStart, quantityStart > sizeStart ? quantityStart : section.length)
    : '';
  const colors = [...new Set(markdownToText(colorBlock.replace(/!\[[^\]]*\]\([^)]+\)/g, ' '))
    .replace(/^(?:颜色|カラー)\s*[：:]?/i, '')
    .split(/\s+/)
    .map((item) => item.trim())
    .filter((item) => item && !/^(?:颜色|カラー|サイズ|尺码)$/i.test(item)))].slice(0, 12);
  const sizes = [...new Set((sizeBlock.match(/(?:XXXL|XXL|XL|L|M|S|XS|フリーサイズ|FREE|均码|均碼)/gi) || []))].slice(0, 12);
  const productNumber = section.match(/商品番号\s*[：:]\s*([\w-]+)/i)?.[1] || null;
  const stockTotal = Number(section.match(/(?:在庫(?:僅か|わずか|残り)?|库存(?:仅剩|剩余)?)\s*(\d+)\s*(?:点|件)?/i)?.[1] || 0) || null;
  const image = section.match(/!\[[^\]]*\]\((https?:\/\/[^)]+)\)/i)?.[1] || null;
  const promotionText = promotionLines.slice(0, 16).join('；').slice(0, 1600);
  const promotionHighlights = [...new Set(promotionLines)].filter((line) => line.length >= 4).slice(0, 12);
  const sellingPoints = [title.replace(/[【】]/g, '').trim()].filter(Boolean);
  return {
    url: parsedUrl.toString(),
    hostname: parsedUrl.hostname,
    productId: productNumber,
    categoryId: null,
    title,
    price: currentPrice,
    originalPrice,
    currency: 'JPY',
    currencySymbol: '¥',
    colors,
    sizes,
    variants: [
      ...(colors.length ? [{ name: '颜色', values: colors }] : []),
      ...(sizes.length ? [{ name: '尺码', values: sizes }] : [])
    ],
    skuCount: Math.max(1, colors.length * Math.max(1, sizes.length)),
    stockTotal,
    sellingPoints,
    promotionRules,
    promotionHighlights,
    image,
    ruleImages: [],
    promotionText,
    source: 'reader-fallback'
  };
}

function isChallengePage(response, body) {
  if (response && [401, 403, 429, 451].includes(response.status)) return true;
  return /cf-mitigated|cloudflare|just a moment|enable javascript and cookies|challenge-platform|access denied/i.test(String(body || ''));
}

async function fetchReaderFallback(parsedUrl, signal) {
  try {
    const readerUrl = `https://r.jina.ai/${parsedUrl.toString()}`;
    const response = await fetch(readerUrl, {
      signal,
      headers: { 'User-Agent': 'Mozilla/5.0 Scriptroom/1.0', Accept: 'text/plain' }
    });
    if (!response.ok) return null;
    const markdown = await response.text();
    return extractMarkdownProductFacts(markdown, parsedUrl);
  } catch {
    return null;
  }
}

async function fetchProductFacts(productUrl) {
  let parsedUrl;
  try {
    parsedUrl = new URL(productUrl);
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) return null;
    if (['localhost', '127.0.0.1', '0.0.0.0'].includes(parsedUrl.hostname)) return null;
  } catch {
    return null;
  }
  const cacheKey = parsedUrl.toString();
  const cached = productCache.get(cacheKey);
  if (cached && Date.now() - cached.createdAt < PRODUCT_CACHE_TTL) return cached.value;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);
  try {
    let response;
    let html = '';
    try {
      response = await fetch(parsedUrl, {
        signal: controller.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 Scriptroom/1.0' }
      });
      html = await response.text();
    } catch {
      response = null;
    }
    if (isChallengePage(response, html)) {
      const fallbackFacts = await fetchReaderFallback(parsedUrl, controller.signal);
      if (fallbackFacts) {
        if (productCache.size >= 50) productCache.delete(productCache.keys().next().value);
        productCache.set(cacheKey, { createdAt: Date.now(), value: fallbackFacts });
      }
      return fallbackFacts;
    }
    if (!response?.ok) return null;
    if (/location\.(?:replace|href)\s*=\s*['"][^'"]*\/oops|captcha|access denied/i.test(html)) return null;
    const info = extractWindowJson(html, 'sinfo');
    const currencyInfo = extractWindowJson(html, 'ShopPlus.currency') || {};
    const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
    const title = info?.title || htmlToText(titleMatch?.[1] || '');
    const promotionText = htmlToText(info?.promotionWord || '').slice(0, 1200);
    const sellingPoints = extractPromotionPoints(info?.promotionWord || '');
    const promotionHighlights = extractPromotionHighlights(info?.promotionWord || '');
    const optionGroups = Array.isArray(info?.options) ? info.options : [];
    const colors = optionGroups.find((group) => /color|カラー|颜色/i.test(`${group?.name || ''}${group?.originName || ''}`))?.values?.map((item) => item.name).filter(Boolean) || [];
    const sizes = optionGroups.find((group) => /size|サイズ|尺码/i.test(`${group?.name || ''}${group?.originName || ''}`))?.values?.map((item) => item.name).filter(Boolean) || [];
    const skus = Array.isArray(info?.skus) ? info.skus : [];
    const stockTotal = skus.reduce((total, sku) => total + (Number(sku?.stock) || 0), 0);
    const originalPrice = Number(info?.price || info?.originPrice || 0) || null;
    const currentPrice = Number(info?.finalPrice || info?.originFinalPrice || originalPrice || 0) || null;
    const facts = {
      url: parsedUrl.toString(),
      hostname: parsedUrl.hostname,
      productId: info?.id || null,
      categoryId: info?.productCategoryId || null,
      title,
      price: currentPrice,
      originalPrice,
      currency: currencyInfo.code || 'JPY',
      currencySymbol: currencyInfo.symbol || (currencyInfo.code === 'KRW' ? '₩' : currencyInfo.code === 'USD' ? '$' : '¥'),
      colors: [...new Set(colors)].slice(0, 8),
      sizes: [...new Set(sizes)].slice(0, 8),
      variants: extractVariantGroups(optionGroups),
      skuCount: skus.length,
      stockTotal,
      sellingPoints,
      promotionRules: extractPromotionRules(info?.promotion),
      promotionHighlights,
      image: info?.image || null,
      ruleImages: (info?.ruleImages || []).map((item) => item?.image).filter(Boolean).slice(0, 8),
      promotionText
    };
    if (!facts.title || facts.title.length < 2) return null;
    if (productCache.size >= 50) productCache.delete(productCache.keys().next().value);
    productCache.set(cacheKey, { createdAt: Date.now(), value: facts });
    return facts;
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

function parseModelJson(content) {
  if (!content || typeof content !== 'string') return null;
  const source = content.trim();
  const candidates = [source];
  try {
    const decoded = JSON.parse(source);
    if (typeof decoded === 'string') candidates.push(decoded.trim());
  } catch {
    // Continue with common escaped JSON wrappers.
  }
  if (/\\u0022|\\u003c|\\u003e|\\n/.test(source)) {
    try {
      const unescaped = source
        .replace(/\\u0022/g, '"')
        .replace(/\\u003c/g, '<')
        .replace(/\\u003e/g, '>')
        .replace(/\\u0026/g, '&')
        .replace(/\\n/g, '\n')
        .replace(/\\\\/g, '\\');
      candidates.push(unescaped);
    } catch {
      // Keep the original candidates.
    }
  }
  const fenced = content.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) candidates.push(fenced[1].trim());
  const start = content.indexOf('{');
  const end = content.lastIndexOf('}');
  if (start >= 0 && end > start) candidates.push(content.slice(start, end + 1));
  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch {
      // Try the next common JSON wrapper.
    }
  }
  return null;
}

function normalizeAuditText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[，。！？、；："“”‘’（）()【】\[\]{}<>《》·•\s]/g, '');
}

function numericForms(value) {
  const raw = String(value ?? '').replace(/,/g, '');
  const forms = new Set([raw]);
  const numeric = Number(raw);
  if (Number.isFinite(numeric)) forms.add(String(numeric));
  return forms;
}

function collectFactCorpus(pageFacts) {
  const sources = [
    pageFacts?.title,
    pageFacts?.promotionText,
    ...(pageFacts?.sellingPoints || []),
    ...(pageFacts?.promotionHighlights || []),
    ...(pageFacts?.promotionRules || []).flatMap((rule) => [rule.name, rule.description, rule.value, rule.reach, rule.start, rule.end]),
    ...(pageFacts?.colors || []),
    ...(pageFacts?.sizes || []),
    ...(pageFacts?.variants || []).flatMap((group) => [group.name, ...(group.values || [])]),
    pageFacts?.price,
    pageFacts?.originalPrice,
    pageFacts?.stockTotal
  ];
  return normalizeAuditText(sources.filter((item) => item !== null && item !== undefined).join(' '));
}

function auditDirections(directions, pageFacts) {
  const corpus = collectFactCorpus(pageFacts);
  const knownNumbers = new Set((corpus.match(/\d+(?:[.,]\d+)?/g) || []).flatMap((value) => [...numericForms(value)]));
  const riskyPatterns = [
    { type: 'unsupported_claim', regex: /(销量第一|全网第一|全网最低|唯一|绝对|百分百|100%|零风险|保证有效|保证瘦|冠军|权威认证|明星同款|达人推荐|专利|医生推荐|官方认证|ランキング1位|売上no\.?1|唯一|絶対|必ず|100%|保証|認証|特許|医師推薦|公式)/i, message: '含有绝对化、认证或背书表达，商品页未提供对应证据。' },
    { type: 'fake_scarcity', regex: /(库存仅剩|只剩\s*\d+|最后\s*\d+|马上售罄|倒计时|限量发售|即将售罄|残りわずか|残り\s*\d+|完売間近|カウントダウン)/i, message: '含有稀缺或倒计时表达，请确认页面确实存在实时依据。' },
    { type: 'cod_claim', regex: /(货到付款|cash\s*on\s*delivery|\bcod\b|代金引換|後払い)/i, message: '含有 COD/货到付款承诺，只有页面明确支持时才能使用。' }
  ];
  const fields = ['hook', 'pain', 'intro', 'proof', 'promotion', 'cta'];
  const warnings = [];
  const safeDirections = Array.isArray(directions) ? directions : [];
  safeDirections.forEach((direction, directionIndex) => {
    ['cn', 'jp'].forEach((language) => {
      fields.forEach((field) => {
        const text = String(direction?.[language]?.[field] || '');
        if (!text) return;
        riskyPatterns.forEach((rule) => {
          const match = text.match(rule.regex);
          if (match) warnings.push({ directionIndex, code: String(direction?.code || '').padStart(2, '0'), language, field, type: rule.type, message: rule.message, excerpt: match[0] });
        });
        const numbers = text.match(/\d+(?:[.,]\d+)?/g) || [];
        numbers.forEach((value) => {
          const matched = [...numericForms(value)];
          if (!matched.some((normalized) => knownNumbers.has(normalized))) {
            warnings.push({ directionIndex, code: String(direction?.code || '').padStart(2, '0'), language, field, type: 'unsupported_number', message: `数字“${value}”未在商品页事实中找到，请核对来源。`, excerpt: value });
          }
        });
      });
    });
  });
  const uniqueWarnings = warnings.filter((warning, index, list) => list.findIndex((item) => item.directionIndex === warning.directionIndex && item.language === warning.language && item.field === warning.field && item.type === warning.type && item.excerpt === warning.excerpt) === index);
  const byDirection = safeDirections.map((direction, directionIndex) => uniqueWarnings.filter((warning) => warning.directionIndex === directionIndex));
  return {
    summary: {
      directionCount: safeDirections.length,
      warningCount: uniqueWarnings.length,
      cleanDirectionCount: byDirection.filter((items) => items.length === 0).length,
      factCount: [pageFacts?.title, ...(pageFacts?.sellingPoints || []), ...(pageFacts?.promotionHighlights || []), pageFacts?.price, pageFacts?.originalPrice, pageFacts?.stockTotal].filter(Boolean).length
    },
    directions: byDirection.map((items, index) => ({ code: String(safeDirections[index]?.code || '').padStart(2, '0'), warnings: items }))
  };
}

function buildPrompt(input) {
  const facts = input.facts || {};
  const settings = input.settings || {};
  const pageFacts = input.pageFacts || {};
  const activePromotions = (pageFacts.promotionRules || []).filter((rule) => rule.status === 'active');
  const inactivePromotions = (pageFacts.promotionRules || []).filter((rule) => rule.status !== 'active');
  const factGuard = settings.factGuard !== false;
  const skillInstructions = input.skillInstructions || '';
  const toneGuidance = settings.tone === 'cod'
    ? 'COD 暴力直效模式：不要从“这是一件……”或产品名称平铺开场。第一句要像广告拦截，优先使用“救命/别划走/等等/为什么还在忍/现在只要”等口语冲击，再立刻接一个页面事实。五组固定编排为：01 结果暴击，02 痛点质问，03 现场实测，04 场景冲突，05 价格反杀。全篇按“拦截钩子→放大痛点或欲望→一个核心机制→可拍的证据→价格锚点与真实优惠/保障→单一强 CTA”推进；前 10 秒内必须让用户听到结果、痛点或价格中的至少两项。短句、强动词、少铺垫，禁止“今天给大家介绍/这是一款/如果你正在寻找/可以了解一下”。促销型方向尽早报真实价格和套餐数学，测评型方向必须写出可演示动作，场景型方向必须写出具体人物和冲突。没有库存或倒计时事实时，用“现在的真实优惠”和“晚点买会失去什么”制造紧迫感，不得伪造售罄、销量、认证、排名、达人或用户数据。页面没有写货到付款时，不得声称支持 COD 付款。'
    : settings.tone === 'sharp'
      ? '强钩子转化模式：优先使用具体痛点、对比和明确 CTA，价格与优惠必须来自商品资料，不得制造虚假稀缺。'
      : settings.tone === 'expert'
        ? '专业测评模式：先讲结构和参数，再讲实际穿着收益，避免夸张承诺。'
        : '自然种草模式：保持真实、生活化和有画面感，CTA 清晰但不过度夸张。';
  return `请为跨境电商短视频生成 5 组可直接拍摄的双语口播文案。\n\n` +
    `已加载 Scriptroom 专用文案 Skill，请严格执行以下规则：\n${skillInstructions.slice(0, 9000)}\n\n` +
    `商品链接：${input.productUrl || '未提供'}\n` +
    `商品名称：${facts.productName || '未提供'}\n` +
    `${facts.manual ? '人工补充卖点（需核验）' : '已确认卖点'}：${(facts.sellingPoints || []).join('；') || '未提供'}\n` +
    `人工补充促销信息（需核验）：${facts.promotion || '未提供'}\n` +
    `商品页标题：${pageFacts.title || '未读取'}\n` +
    `商品页商品编号：${pageFacts.productId || '未读取'}\n` +
    `商品页价格：${pageFacts.price ? `${pageFacts.price} ${pageFacts.currency || ''}` : '未读取'}\n` +
    `商品页原价：${pageFacts.originalPrice ? `${pageFacts.originalPrice} ${pageFacts.currency || ''}` : '未读取'}\n` +
    `商品页颜色：${(pageFacts.colors || []).join('、') || '未读取'}\n` +
    `商品页规格：${(pageFacts.variants || []).map((group) => `${group.name}: ${group.values.join('、')}`).join('；') || '未读取'}\n` +
    `商品页库存：${pageFacts.stockTotal || '未读取'}（${pageFacts.skuCount || 0} 个 SKU）\n` +
    `商品页核心卖点：${(pageFacts.sellingPoints || []).join('；') || '未读取'}\n` +
    `商品页当前有效促销活动：${JSON.stringify(activePromotions)}\n` +
    `商品页非当前活动（不得当作现行优惠宣传）：${JSON.stringify(inactivePromotions)}\n` +
    `商品页促销亮点：${(pageFacts.promotionHighlights || []).join('；') || '未读取'}\n` +
    `商品页促销原文（仅作事实参考）：${(pageFacts.promotionText || '').slice(0, 600) || '未读取'}\n` +
    `投放市场：${settings.market || 'jp'}\n` +
    `平台：${settings.platform || 'tiktok'}\n` +
    `时长：${settings.duration || '45'} 秒\n` +
    `语气：${settings.tone || 'natural'}\n\n` +
    `文案策略：${toneGuidance}\n` +
    `${settings.tone === 'cod' ? 'COD 强度验收：五组必须分别对应结果暴击、痛点质问、现场实测、场景冲突、价格反杀；每组 hook 都要有独立停滑理由。至少两组前 10 秒出现价格或优惠，至少一组出现页面数字或套餐计算，至少一组出现可以拍出来的动作，至少一组直接点名目标人群。CTA 只能给一个动作，优先使用“点开/选颜色/选尺码/加入购物车/立即下单”。\n' : ''}` +
    `若促销规则已结束、未开始或不可见，不得使用“现在”“限时”等当前优惠说法；促销亮点原文也需要结合活动状态核验。\n` +
    `${factGuard ? '事实约束已开启：不得编造销量、认证、奖项、达人背书、排名、用户比例或商品资料中没有的效果。' : '允许适度发挥表达，但不得虚构具体认证、奖项、排名、销量或用户数据。'}\n` +
    `每组都要有 title、desc、audience，以及 cn 和 jp 两个对象；每个语言对象必须包含 hook、pain、intro、proof、promotion、cta 六个字段。每个字段控制在 1-2 句，短而狠，避免长篇解释；hook 优先控制在 8-22 个汉字或 12-28 个日文字符，整组要适合 45 秒内口播。价格、折扣、数量和尺寸统一使用阿拉伯数字（如 249,000、49,800、40-70kg），不要写成“24万9千”等中文口语数字，方便事实审核。\n` +
    `只返回严格 JSON，不要 Markdown，不要解释文字。格式如下：\n` +
    `{"directions":[{"code":"01","title":"种草安利型","desc":"一句话描述","audience":"目标人群","angle":"核心角度","cn":{"hook":"","pain":"","intro":"","proof":"","promotion":"","cta":""},"jp":{"hook":"","pain":"","intro":"","proof":"","promotion":"","cta":""}}]}`;
}

async function inspectProduct(req, res) {
  let input;
  try {
    input = JSON.parse(await readRequestBody(req));
  } catch (error) {
    sendJson(res, 400, { error: error.message || '请求格式错误' });
    return;
  }
  if (!input?.productUrl || !/^https?:\/\//i.test(input.productUrl)) {
    sendJson(res, 400, { error: '请提供有效的商品链接' });
    return;
  }
  const product = await fetchProductFacts(input.productUrl);
  if (!product) {
    sendJson(res, 422, { error: '商品页暂时无法读取，请检查链接或稍后重试' });
    return;
  }
  sendJson(res, 200, { product });
}

async function generateScripts(req, res) {
  const config = getConfig();
  if (!config.baseUrl || !config.apiKey) {
    sendJson(res, 503, { error: '服务端模型配置不完整，请检查 .env' });
    return;
  }
  let input;
  try {
    input = JSON.parse(await readRequestBody(req));
  } catch (error) {
    sendJson(res, 400, { error: error.message || '请求格式错误' });
    return;
  }

  const pageFacts = await fetchProductFacts(input.productUrl);
  const skillInstructions = await skillInstructionsPromise;
  const promptInput = { ...input, pageFacts, skillInstructions };
  const upstreamUrl = `${config.baseUrl}/chat/completions`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), config.timeoutSec * 1000);
  try {
    const upstream = await fetch(upstreamUrl, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey}`
      },
      body: JSON.stringify({
        model: config.model,
        temperature: config.model.toLowerCase().includes('deepseek') ? 0.68 : 0.62,
        reasoning_effort: 'low',
        max_tokens: 14000,
        stream: false,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: '你是事实优先的跨境电商短视频文案编辑，擅长中文和日语本地化。' },
          { role: 'user', content: buildPrompt(promptInput) }
        ]
      })
    });
    const rawText = await upstream.text();
    let upstreamPayload;
    try { upstreamPayload = JSON.parse(rawText); } catch { upstreamPayload = { raw: rawText }; }
    if (!upstream.ok) {
      const detail = upstreamPayload?.error?.message || upstreamPayload?.message || `上游服务返回 ${upstream.status}`;
      sendJson(res, 502, { error: detail });
      return;
    }
    const message = upstreamPayload?.choices?.[0]?.message || {};
    const content = message.content || upstreamPayload?.choices?.[0]?.text || message.reasoning_content || '';
    const parsed = parseModelJson(content);
    if (!parsed?.directions || !Array.isArray(parsed.directions)) {
      sendJson(res, 502, { error: '模型返回的内容不是约定的文案 JSON', raw: content.slice(0, 1200) });
      return;
    }
    const audit = auditDirections(parsed.directions, pageFacts);
    sendJson(res, 200, { model: config.model, skill: 'scriptroom-cod-direct-response', directions: parsed.directions, product: pageFacts, audit });
  } catch (error) {
    const detail = error.name === 'AbortError' ? '模型服务响应超时' : (error.message || '网络错误');
    sendJson(res, 502, { error: `无法连接模型服务：${detail}` });
  } finally {
    clearTimeout(timeoutId);
  }
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

async function serveStatic(req, res, requestUrl) {
  const requested = requestUrl.pathname === '/' ? '/index.html' : requestUrl.pathname;
  const filePath = path.resolve(__dirname, `.${decodeURIComponent(requested)}`);
  const relative = path.relative(__dirname, filePath);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    sendJson(res, 403, { error: 'forbidden' });
    return;
  }
  try {
    const content = await fs.readFile(filePath);
    res.writeHead(200, { 'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream' });
    res.end(content);
  } catch {
    sendJson(res, 404, { error: 'not found' });
  }
}

async function handle(req, res) {
  await envPromise;
  const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method === 'GET' && requestUrl.pathname === '/api/config') {
    sendJson(res, 200, getPublicConfig());
    return;
  }
  if (req.method === 'GET' && requestUrl.pathname === '/api/model-config') {
    sendJson(res, 200, getPublicConfig());
    return;
  }
  if (req.method === 'POST' && requestUrl.pathname === '/api/model-config') {
    try {
      const input = JSON.parse(await readRequestBody(req));
      const config = normalizeModelConfig(input);
      await saveModelConfig(config);
      sendJson(res, 200, { ok: true, config: getPublicConfig(config) });
    } catch (error) {
      sendJson(res, 400, { error: error.message || '模型配置保存失败' });
    }
    return;
  }
  if (req.method === 'POST' && requestUrl.pathname === '/api/model-config/models') {
    try {
      const input = JSON.parse(await readRequestBody(req));
      const config = normalizeModelConfig(input);
      sendJson(res, 200, { models: await fetchModelModels(config) });
    } catch (error) {
      sendJson(res, 502, { error: error.name === 'AbortError' ? '读取模型超时' : (error.message || '读取模型失败') });
    }
    return;
  }
  if (req.method === 'POST' && requestUrl.pathname === '/api/model-config/test') {
    try {
      const input = JSON.parse(await readRequestBody(req));
      const config = normalizeModelConfig(input);
      const result = await testModelConnection(config);
      sendJson(res, 200, result);
    } catch (error) {
      sendJson(res, 502, { connected: false, error: error.name === 'AbortError' ? '连接测试超时' : (error.message || '连接测试失败') });
    }
    return;
  }
  if (req.method === 'GET' && requestUrl.pathname === '/api/health') {
    const config = getConfig();
    sendJson(res, 200, { ok: true, configured: Boolean(config.baseUrl && config.apiKey), model: config.model, timeoutSec: config.timeoutSec });
    return;
  }
  if (req.method === 'POST' && requestUrl.pathname === '/api/generate') {
    await generateScripts(req, res);
    return;
  }
  if (req.method === 'POST' && requestUrl.pathname === '/api/inspect') {
    await inspectProduct(req, res);
    return;
  }
  if (req.method === 'GET') {
    await serveStatic(req, res, requestUrl);
    return;
  }
  sendJson(res, 405, { error: 'method not allowed' });
}

const port = Number(process.env.PORT || env.PORT || 4173);
const server = http.createServer((req, res) => {
  handle(req, res).catch((error) => sendJson(res, 500, { error: error.message || 'server error' }));
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Scriptroom running at http://127.0.0.1:${port}`);
});
