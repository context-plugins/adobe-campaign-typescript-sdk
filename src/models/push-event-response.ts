import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** SOAP response containing the assigned event ID for tracking. */
export type PushEventResponse = {
  /** Unique identifier assigned to the ingested event. */
  eventId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pushEventResponseSchema: Schema<PushEventResponse> = s.object<PushEventResponse>(
  {
    eventId: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
