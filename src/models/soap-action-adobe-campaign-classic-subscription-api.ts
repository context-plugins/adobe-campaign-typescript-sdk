import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionAdobeCampaignClassicSubscriptionApi = {
  NmsSubscriptionSubscribe: "nms:subscription#Subscribe",
} as const;
export type SoapActionAdobeCampaignClassicSubscriptionApi =
  | (typeof SoapActionAdobeCampaignClassicSubscriptionApi)[keyof typeof SoapActionAdobeCampaignClassicSubscriptionApi]
  | (string & {});

export const soapActionAdobeCampaignClassicSubscriptionApiSchema: EnumSchema<SoapActionAdobeCampaignClassicSubscriptionApi> =
  s.enumOf<SoapActionAdobeCampaignClassicSubscriptionApi>(SoapActionAdobeCampaignClassicSubscriptionApi);
