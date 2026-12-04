import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventInternalSchema, eventSchema, type Event } from "./event.js";

export type MarketingHistory = {
  /** Profile PKEY. */
  pKey?: string;
  events?: Event[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const marketingHistoryProperties: s.Shape<MarketingHistory> = {
  pKey: s.optional(s.string()),
  events: s.optional(s.array(s.lazy(() => eventInternalSchema))),
  _keysMap: {
    pKey: "PKey",
  },
};

export const marketingHistoryInternalSchema: Schema<MarketingHistory> = s.object<MarketingHistory>(
  marketingHistoryProperties,
  { additionalProperties: s.json() },
);

export const marketingHistorySchema: Schema<MarketingHistory> = s.lazySchema(() =>
  s.object<MarketingHistory>(
    {
      ...marketingHistoryProperties,
      events: s.optional(s.array(s.lazy(() => eventSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
