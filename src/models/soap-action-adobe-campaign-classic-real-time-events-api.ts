import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionAdobeCampaignClassicRealTimeEventsApi = {
  NmsRtEventPushEvent: "nms:rtEvent#PushEvent",
} as const;
export type SoapActionAdobeCampaignClassicRealTimeEventsApi =
  | (typeof SoapActionAdobeCampaignClassicRealTimeEventsApi)[keyof typeof SoapActionAdobeCampaignClassicRealTimeEventsApi]
  | (string & {});

export const soapActionAdobeCampaignClassicRealTimeEventsApiSchema: EnumSchema<SoapActionAdobeCampaignClassicRealTimeEventsApi> =
  s.enumOf<SoapActionAdobeCampaignClassicRealTimeEventsApi>(SoapActionAdobeCampaignClassicRealTimeEventsApi);
