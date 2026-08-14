import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { label } from "../src/index.ts";
import type { Platform } from "../src/index.ts";

describe("label.copy", () => {
  it("returns bilingual explicit copy for generic", () => {
    const text = label.copy("generic");
    assert.equal(text, "AI-generated / 人工智能生成");
    assert.match(text, /人工智能|AI/);
    assert.match(text, /生成|合成/);
  });

  it("returns 人工智能生成 for short-video platforms", () => {
    const platforms: Platform[] = [
      "douyin",
      "kuaishou",
      "wechat-channels",
      "xiaohongshu",
    ];
    for (const platform of platforms) {
      assert.equal(label.copy(platform), "人工智能生成");
    }
  });

  it("returns per-episode copy for microdrama", () => {
    assert.equal(label.copy("microdrama"), "本集含人工智能生成合成內容");
  });
});

describe("label.validate", () => {
  it("passes when explicit label is present", () => {
    assert.deepEqual(
      label.validate({ platform: "generic", hasExplicit: true }),
      { ok: true, missing: [] },
    );
    assert.deepEqual(
      label.validate({
        platform: "douyin",
        hasExplicit: true,
        durationSec: 3,
      }),
      { ok: true, missing: [] },
    );
    assert.deepEqual(
      label.validate({ platform: "microdrama", hasExplicit: true }),
      { ok: true, missing: [] },
    );
  });

  it("requires an explicit label", () => {
    const result = label.validate({
      platform: "generic",
      hasExplicit: false,
    });
    assert.equal(result.ok, false);
    assert.ok(result.missing.includes("explicit_label"));
  });

  it("requires per-episode explicit label for microdrama", () => {
    const result = label.validate({
      platform: "microdrama",
      hasExplicit: false,
    });
    assert.equal(result.ok, false);
    assert.ok(result.missing.includes("explicit_label"));
    assert.ok(result.missing.includes("per_episode_explicit"));
  });

  it("flags unknown platform at runtime", () => {
    const result = label.validate({
      platform: "not-a-platform" as Platform,
      hasExplicit: true,
    });
    assert.equal(result.ok, false);
    assert.ok(result.missing.includes("unknown_platform"));
  });

  it("flags invalid and unperceivable duration", () => {
    const invalid = label.validate({
      platform: "generic",
      hasExplicit: true,
      durationSec: -1,
    });
    assert.equal(invalid.ok, false);
    assert.ok(invalid.missing.includes("invalid_duration"));

    const unperceivable = label.validate({
      platform: "generic",
      hasExplicit: true,
      durationSec: 0.5,
    });
    assert.equal(unperceivable.ok, false);
    assert.ok(unperceivable.missing.includes("unperceivable_duration"));
  });
});

describe("label.metadataHint", () => {
  it("suggests implicit metadata fields", () => {
    const hint = label.metadataHint("generic");
    assert.equal(hint.contentType, "ai-generated");
    assert.deepEqual(hint.fields, ["AIGC", "provider", "contentId"]);
  });
});
