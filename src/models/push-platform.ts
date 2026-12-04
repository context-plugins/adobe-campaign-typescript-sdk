import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Push platform (Apple or Google). */
export const PushPlatform = {
  Apns: "apns",
  Gcm: "gcm",
} as const;
export type PushPlatform = (typeof PushPlatform)[keyof typeof PushPlatform] | (string & {});

export const pushPlatformSchema: EnumSchema<PushPlatform> = s.enumOf<PushPlatform>(PushPlatform);
