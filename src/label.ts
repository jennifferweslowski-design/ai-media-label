import type {
  MetadataHint,
  Platform,
  ValidateInput,
  ValidateResult,
} from "./types.js";

const PLATFORMS: ReadonlySet<string> = new Set([
  "generic",
  "douyin",
  "kuaishou",
  "wechat-channels",
  "xiaohongshu",
  "microdrama",
]);

const COPY: Record<Platform, string> = {
  generic: "AI-generated / 人工智能生成",
  douyin: "人工智能生成",
  kuaishou: "人工智能生成",
  "wechat-channels": "人工智能生成",
  xiaohongshu: "人工智能生成",
  microdrama: "本集含人工智能生成合成內容",
};

function isPlatform(value: string): value is Platform {
  return PLATFORMS.has(value);
}

function copy(platform: Platform): string {
  if (!isPlatform(platform)) {
    throw new TypeError(`unknown_platform: ${String(platform)}`);
  }
  return COPY[platform];
}

function validate(input: ValidateInput): ValidateResult {
  const missing: string[] = [];
  const platform = input?.platform;

  if (!isPlatform(platform)) {
    missing.push("unknown_platform");
  }

  if (input?.hasExplicit !== true) {
    missing.push("explicit_label");
    if (platform === "microdrama") {
      missing.push("per_episode_explicit");
    }
  }

  const durationSec = input?.durationSec;
  if (durationSec !== undefined) {
    if (durationSec < 0) {
      missing.push("invalid_duration");
    } else if (durationSec > 0 && durationSec < 1) {
      missing.push("unperceivable_duration");
    }
  }

  return { ok: missing.length === 0, missing };
}

function metadataHint(_platform: Platform): MetadataHint {
  return {
    contentType: "ai-generated",
    fields: ["AIGC", "provider", "contentId"],
  };
}

export const label = {
  copy,
  validate,
  metadataHint,
};
