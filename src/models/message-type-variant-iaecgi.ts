import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MessageTypeVariantIaecgi = {
  Email: "email",
  Sms: "sms",
  Push: "push",
} as const;
export type MessageTypeVariantIaecgi =
  | (typeof MessageTypeVariantIaecgi)[keyof typeof MessageTypeVariantIaecgi]
  | (string & {});

export const messageTypeVariantIaecgiSchema: EnumSchema<MessageTypeVariantIaecgi> =
  s.enumOf<MessageTypeVariantIaecgi>(MessageTypeVariantIaecgi);
