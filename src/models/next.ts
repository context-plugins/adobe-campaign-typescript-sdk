import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Next = {
  /** URL for the next page of results. */
  href?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nextSchema: Schema<Next> = s.object<Next>(
  {
    href: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
