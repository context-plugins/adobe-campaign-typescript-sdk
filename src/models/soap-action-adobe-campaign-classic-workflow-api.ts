import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionAdobeCampaignClassicWorkflowApi = {
  XtkWorkflowStart: "xtk:workflow#Start",
} as const;
export type SoapActionAdobeCampaignClassicWorkflowApi =
  | (typeof SoapActionAdobeCampaignClassicWorkflowApi)[keyof typeof SoapActionAdobeCampaignClassicWorkflowApi]
  | (string & {});

export const soapActionAdobeCampaignClassicWorkflowApiSchema: EnumSchema<SoapActionAdobeCampaignClassicWorkflowApi> =
  s.enumOf<SoapActionAdobeCampaignClassicWorkflowApi>(SoapActionAdobeCampaignClassicWorkflowApi);
