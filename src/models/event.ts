import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mirrorPageInternalSchema, mirrorPageSchema, type MirrorPage } from "./mirror-page.js";

export type Event = {
  /** Date of the marketing event. */
  eventDate?: Date;
  /** Channel of the delivery (email, sms, push). */
  channel?: string;
  /** Label of the delivery. */
  deliveryLabel?: string;
  mirrorPage?: MirrorPage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventProperties: s.Shape<Event> = {
  eventDate: s.optional(s.dateTime()),
  channel: s.optional(s.string()),
  deliveryLabel: s.optional(s.string()),
  mirrorPage: s.optional(s.lazy(() => mirrorPageInternalSchema)),
};

export const eventInternalSchema: Schema<Event> = s.object<Event>(eventProperties, {
  additionalProperties: s.json(),
});

export const eventSchema: Schema<Event> = s.lazySchema(() =>
  s.object<Event>(
    {
      ...eventProperties,
      mirrorPage: s.optional(s.lazy(() => mirrorPageSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
