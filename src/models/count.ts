import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Count = {
  /** URL to get the total count. */
  href?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const countSchema: Schema<Count> = s.object<Count>(
  {
    href: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
