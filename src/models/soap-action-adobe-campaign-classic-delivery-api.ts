import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionAdobeCampaignClassicDeliveryApi = {
  NmsDeliveryPrepareAndStart: "nms:delivery#PrepareAndStart",
} as const;
export type SoapActionAdobeCampaignClassicDeliveryApi =
  | (typeof SoapActionAdobeCampaignClassicDeliveryApi)[keyof typeof SoapActionAdobeCampaignClassicDeliveryApi]
  | (string & {});

export const soapActionAdobeCampaignClassicDeliveryApiSchema: EnumSchema<SoapActionAdobeCampaignClassicDeliveryApi> =
  s.enumOf<SoapActionAdobeCampaignClassicDeliveryApi>(SoapActionAdobeCampaignClassicDeliveryApi);
