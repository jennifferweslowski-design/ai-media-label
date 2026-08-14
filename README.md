# ai-media-label

Generate and validate AI-generated content labels for short-form video and ad creatives.

## Install

```
npm i ai-media-label
```

Local development: clone this tree, then use the install script in package.json.

## Examples

### 1. Overlay copy

```ts
import { label } from "ai-media-label";

label.copy("generic"); // AI-generated / 人工智能生成
label.copy("douyin"); // 人工智能生成
label.copy("microdrama"); // 本集含人工智能生成合成內容
```

### 2. Validate a labeled clip

```ts
label.validate({ platform: "xiaohongshu", hasExplicit: true, durationSec: 3 });
// { ok: true, missing: [] }
```

### 3. Catch a missing per-episode label

```ts
label.validate({ platform: "microdrama", hasExplicit: false });
// { ok: false, missing: ["explicit_label", "per_episode_explicit"] }
```

Optional: `label.metadataHint(platform)` returns a small implicit-metadata suggestion such as `{ contentType: "ai-generated", fields: ["AIGC", "provider", "contentId"] }`.

## Disclaimer

This package is a developer helper for explicit labels and simple validation. It is not legal advice, not a compliance certification, and not an official template from any platform or regulator.

Copy strings follow the public spirit of CAC AI-generated content identification rules (effective 2025-09-01), GB 45438-2025 wording (AI / 人工智能 plus 生成 and/or 合成), NRTA micro-drama Article 34 (per-episode conspicuous prompt, effective 2026-09-01), and generic IAB-style recognizability for ads. Platform keys such as douyin are convenience aliases, not official Douyin or Kuaishou copy.

## Contributing

See CONTRIBUTING.md and CODE_OF_CONDUCT.md. Open an issue to discuss larger changes. License: MIT.
