import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Recipient DOM element identifying the subscriber. */
export type Recipient = {
  /** Email address of the recipient. */
  email?: string;
  /** Internal ID of the recipient. */
  id?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipientSchema: Schema<Recipient> = s.object<Recipient>(
  {
    email: s.optional(s.string()),
    id: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
