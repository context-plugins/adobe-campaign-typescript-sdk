import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rtEventInternalSchema, rtEventSchema, type RtEvent } from "./rt-event.js";

/**
 * SOAP envelope containing a real-time event for transactional message processing. The rtEvent
 * element includes mandatory attributes for event type and recipient contact, plus a ctx child
 * element for message personalization data.
 */
export type PushEventRequest = {
  rtEvent?: RtEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pushEventRequestProperties: s.Shape<PushEventRequest> = {
  rtEvent: s.optional(s.lazy(() => rtEventInternalSchema)),
};

export const pushEventRequestInternalSchema: Schema<PushEventRequest> = s.object<PushEventRequest>(
  pushEventRequestProperties,
  { additionalProperties: s.json() },
);

export const pushEventRequestSchema: Schema<PushEventRequest> = s.lazySchema(() =>
  s.object<PushEventRequest>(
    {
      ...pushEventRequestProperties,
      rtEvent: s.optional(s.lazy(() => rtEventSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
