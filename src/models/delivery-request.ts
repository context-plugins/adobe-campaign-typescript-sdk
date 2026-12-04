import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * SOAP envelope containing the delivery internal name or ID for preparation and sending operations.
 */
export type DeliveryRequest = {
  /** Internal ID of the delivery. */
  deliveryId?: number;
  /** Internal name of the delivery. */
  deliveryName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryRequestSchema: Schema<DeliveryRequest> = s.object<DeliveryRequest>(
  {
    deliveryId: s.optional(s.int()),
    deliveryName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
