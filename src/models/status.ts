import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current processing status of the event. */
export const Status = {
  Pending: "pending",
  Processing: "processing",
  Paused: "paused",
  Processed: "processed",
  Ignored: "ignored",
  DeliveryFailed: "deliveryFailed",
  RoutingFailed: "routingFailed",
  TargetingFailed: "targetingFailed",
  TooOld: "tooOld",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
