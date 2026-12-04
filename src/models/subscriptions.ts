import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Link to the profile subscriptions. */
export type Subscriptions = {
  href?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionsSchema: Schema<Subscriptions> = s.object<Subscriptions>(
  {
    href: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
