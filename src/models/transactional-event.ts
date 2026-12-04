import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pushPlatformSchema, type PushPlatform } from "./push-platform.js";

export type TransactionalEvent = {
  /** Recipient email address (for email channel). */
  email?: string;
  /** Recipient mobile phone (for SMS channel). */
  mobilePhone?: string;
  /** Push platform (Apple or Google). */
  pushPlatform?: PushPlatform;
  /**
   * Context data for message personalization. Contains dynamic fields matching the transactional
   * message template.
   */
  ctx?: Record<string, unknown>;
  /** Optional scheduled send time. */
  scheduled?: Date;
  /** Optional event expiration time. */
  expiration?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const transactionalEventProperties: s.Shape<TransactionalEvent> = {
  email: s.optional(s.string()),
  mobilePhone: s.optional(s.string()),
  pushPlatform: s.optional(s.lazy(() => pushPlatformSchema)),
  ctx: s.optional(s.record(s.string(), s.unknown())),
  scheduled: s.optional(s.dateTime()),
  expiration: s.optional(s.dateTime()),
};

export const transactionalEventInternalSchema: Schema<TransactionalEvent> = s.object<TransactionalEvent>(
  transactionalEventProperties,
  { additionalProperties: s.json() },
);

export const transactionalEventSchema: Schema<TransactionalEvent> = s.lazySchema(() =>
  s.object<TransactionalEvent>(
    {
      ...transactionalEventProperties,
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
