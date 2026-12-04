import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recipientSchema, type Recipient } from "./recipient.js";

/**
 * SOAP envelope containing the service name and recipient DOM element for subscribe/unsubscribe
 * operations.
 */
export type SubscriptionRequest = {
  /** Internal name of the information service. */
  serviceName?: string;
  /** Recipient DOM element identifying the subscriber. */
  recipient?: Recipient;
  /** Whether to create the recipient if not found (subscribe only). */
  create?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionRequestSchema: Schema<SubscriptionRequest> = s.object<SubscriptionRequest>(
  {
    serviceName: s.optional(s.string()),
    recipient: s.optional(s.lazy(() => recipientSchema)),
    create: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
