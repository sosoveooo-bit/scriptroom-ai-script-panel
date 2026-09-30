---
name: scriptroom-cod-direct-response
description: Generate fact-grounded, localized ecommerce short-video scripts from a product page. Use for COD-style direct-response hooks, product-specific selling angles, Chinese/Japanese voiceover, TikTok/Reels/product ads, promotion-led CTAs, and claim-safe script optimization.
---

# Scriptroom COD Direct Response

Use this skill when turning scraped product-page facts into short-form ecommerce voiceover scripts. Optimize for attention, desire, friction removal, and action while keeping every factual claim traceable to the supplied page facts.

## Workflow

1. Build the fact ledger. Separate page-confirmed facts (title, price, discount rule, dates, variants, stock, shipping, returns, certifications, test results, features, images) from soft interpretations. Never treat model inference as proof.
2. Choose five distinct angles. Produce one direction for discovery/result, pain-agitation, proof/demo, lifestyle use, and offer/urgency. Do not reuse the same opening or benefit order across all five.
3. Use the direct-response sequence. Write spoken short lines in this order: 0-3s hook -> concrete pain or desire -> one product mechanism -> benefit -> proof from the fact ledger -> real offer or risk reversal -> one direct CTA.
4. Apply COD intensity when selected. Do not open with a product-name introduction. Use a hard interruption such as “救命/别划走/等等/为什么还在忍”，then attach a concrete result, pain, demonstration, scene conflict, or price contrast. The first 3 seconds must contain a reason to stop scrolling; the body must move quickly from pain/desire to one mechanism, visible proof, real offer, and one direct CTA. Put the strongest benefit and price anchor early, use short spoken punches, objection handling, and loss framing. Treat the five directions as a fixed direct-response sequence: 01 result shock, 02 pain interrogation, 03 live test, 04 scene conflict, 05 price/offer reversal. Use scarcity, countdowns, last chance, low stock, free shipping, or returns only when the page explicitly provides them. If scarcity is absent, create urgency through the cost of waiting or the visible offer math, never fake stock pressure. COD describes the creative style; never claim cash-on-delivery payment unless the page confirms it.
5. Localize, do not translate literally. For Japanese, use natural direct-response phrasing and soften awkward literal claims. Prefer natural benefit language such as looking slimmer or easier to wear when the page supports the underlying feature.
6. Keep the voiceover filmable. Favor short sentences, one idea per line, visible actions, and a spoken rhythm. Avoid stacked adjectives, generic praise, and claims that cannot be shown or sourced.

## Output Contract

Return strict JSON only:

{"directions":[{"code":"01","title":"","desc":"","audience":"","angle":"","cn":{"hook":"","pain":"","intro":"","proof":"","promotion":"","cta":""},"jp":{"hook":"","pain":"","intro":"","proof":"","promotion":"","cta":""}}]}

Return exactly five directions. Keep angle distinct across directions. Every language object must contain all six fields, and each field must be ready to read aloud.

## Quality Gate

- Check that price, discount, dates, colors, sizes, shipping, returns, certifications, and test numbers match the fact ledger.
- Remove invented reviews, rankings, sales volume, guarantees, medical effects, universal fit, cash-on-delivery claims, and fake scarcity.
- Make the first sentence specific enough to stop scrolling without using unsupported superlatives.
- For COD mode, reject openings such as “今天给大家介绍”“这是一款商品”“如果你正在寻找”. Across five directions, vary the opening device: result shock, pain question, live test, scene conflict, and price/offer contrast.
- For COD mode, every hook must sound like an interruption rather than an introduction. Prefer direct verbs and spoken pressure (“先别划走”“你是不是也…”“一拉就…”“现在只要…”), but tie the pressure to a page fact. Use one decisive CTA such as choose a color, choose a size, add to cart, or order; avoid soft endings such as “可以了解一下”.
- Replace empty praise such as “高品质、时尚百搭、非常舒服” with a concrete action, mechanism, comparison, or page-backed offer.
- Make the final CTA one concrete action: check, choose, add to cart, or order.
- Ensure the five directions feel materially different in hook, pain, proof, and CTA.
