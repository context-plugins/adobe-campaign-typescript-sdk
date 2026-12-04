import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionUnsubscribe = {
  NmsSubscriptionUnsubscribe: "nms:subscription#Unsubscribe",
} as const;
export type SoapActionUnsubscribe =
  | (typeof SoapActionUnsubscribe)[keyof typeof SoapActionUnsubscribe]
  | (string & {});

export const soapActionUnsubscribeSchema: EnumSchema<SoapActionUnsubscribe> =
  s.enumOf<SoapActionUnsubscribe>(SoapActionUnsubscribe);
