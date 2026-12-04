import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionPushEvents = {
  NmsBatchEventPushEvents: "nms:batchEvent#PushEvents",
} as const;
export type SoapActionPushEvents =
  | (typeof SoapActionPushEvents)[keyof typeof SoapActionPushEvents]
  | (string & {});

export const soapActionPushEventsSchema: EnumSchema<SoapActionPushEvents> =
  s.enumOf<SoapActionPushEvents>(SoapActionPushEvents);
