import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RtEvent = {
  /** Event type name matching the Message Center event configuration. */
  type?: string;
  /** Recipient email address. */
  email?: string;
  /** Origin identifier for tracking the event source. */
  origin?: string;
  /** Preferred delivery channel. 0 = email, 1 = mobile (SMS), 2 = phone, 3 = push notification. */
  wishedChannel?: number;
  /** External identifier for deduplication. */
  externalId?: string;
  /** Recipient mobile phone number (for SMS channel). */
  mobilePhone?: string;
  /** Optional scheduled processing time. */
  scheduled?: Date;
  /**
   * Context data XML element containing personalization variables for the transactional message
   * template.
   */
  ctx?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rtEventProperties: s.Shape<RtEvent> = {
  type: s.optional(s.string()),
  email: s.optional(s.string()),
  origin: s.optional(s.string()),
  wishedChannel: s.optional(s.int()),
  externalId: s.optional(s.string()),
  mobilePhone: s.optional(s.string()),
  scheduled: s.optional(s.dateTime()),
  ctx: s.optional(s.record(s.string(), s.unknown())),
};

export const rtEventInternalSchema: Schema<RtEvent> = s.object<RtEvent>(rtEventProperties, {
  additionalProperties: s.json(),
});

export const rtEventSchema: Schema<RtEvent> = s.lazySchema(() =>
  s.object<RtEvent>(
    {
      ...rtEventProperties,
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
