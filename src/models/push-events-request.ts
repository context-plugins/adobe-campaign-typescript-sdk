import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rtEventInternalSchema, rtEventSchema, type RtEvent } from "./rt-event.js";

/**
 * SOAP envelope containing a batch of real-time events for bulk transactional message processing.
 */
export type PushEventsRequest = {
  /** Array of rtEvent elements. */
  events?: RtEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pushEventsRequestProperties: s.Shape<PushEventsRequest> = {
  events: s.optional(s.array(s.lazy(() => rtEventInternalSchema))),
};

export const pushEventsRequestInternalSchema: Schema<PushEventsRequest> = s.object<PushEventsRequest>(
  pushEventsRequestProperties,
  { additionalProperties: s.json() },
);

export const pushEventsRequestSchema: Schema<PushEventsRequest> = s.lazySchema(() =>
  s.object<PushEventsRequest>(
    {
      ...pushEventsRequestProperties,
      events: s.optional(s.array(s.lazy(() => rtEventSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
