export type Platform =
  | "generic"
  | "douyin"
  | "kuaishou"
  | "wechat-channels"
  | "xiaohongshu"
  | "microdrama";

export type ValidateInput = {
  platform: Platform;
  hasExplicit: boolean;
  durationSec?: number;
};

export type ValidateResult = {
  ok: boolean;
  missing: string[];
};

export type MetadataHint = {
  contentType: "ai-generated";
  fields: string[];
};
