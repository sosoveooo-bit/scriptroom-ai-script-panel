# Scriptroom · AI 口播文案工作台

一个可直接运行的商品页分析与双语口播文案工作台，完成“商品链接 → 结构化商品事实 → 多方向 COD 直效文案”的工作流，并加入了事实约束、促销解析、活动状态识别、生成后风险审核、人工资料补充、平台设置、分段编辑、完整稿同步和复制反馈。

## 本地预览

在当前目录启动带模型代理的服务：

```powershell
node server.js
```

打开 `http://localhost:4173` 即可预览。面板会先通过 `/api/inspect` 读取公开商品资料，再通过 `/api/generate` 调用配置的 OpenAI 兼容接口，浏览器端不会拿到密钥。商品资料会短时缓存，减少重复抓取。

模型配置写在本地 `.env`：

```env
MODEL_BASE_URL=http://your-model-host/v1
MODEL_API_KEY=your-api-key
MODEL_NAME=deepseek-v4.1-flash
PORT=4173
```

服务端会加载仓库内的 `skills/scriptroom-cod-direct-response/SKILL.md`，把五角度拆分、COD 直效结构、中日语本地化和事实检查规则注入模型提示词。

生成后，面板会检查未在商品页出现的数字、绝对化承诺、认证/背书、虚假稀缺和 COD 付款表述；编辑字段时会实时更新提示。促销规则会按抓取到的起止日期区分当前、未开始、已结束和未公开状态，非当前活动不会作为现行优惠写入模型提示。
