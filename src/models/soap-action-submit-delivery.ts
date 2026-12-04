import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionSubmitDelivery = {
  NmsDeliverySubmitDelivery: "nms:delivery#SubmitDelivery",
} as const;
export type SoapActionSubmitDelivery =
  | (typeof SoapActionSubmitDelivery)[keyof typeof SoapActionSubmitDelivery]
  | (string & {});

export const soapActionSubmitDeliverySchema: EnumSchema<SoapActionSubmitDelivery> =
  s.enumOf<SoapActionSubmitDelivery>(SoapActionSubmitDelivery);
