import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionAdobeCampaignClassicSessionManagementApi = {
  XtkSessionLogon: "xtk:session#Logon",
} as const;
export type SoapActionAdobeCampaignClassicSessionManagementApi =
  | (typeof SoapActionAdobeCampaignClassicSessionManagementApi)[keyof typeof SoapActionAdobeCampaignClassicSessionManagementApi]
  | (string & {});

export const soapActionAdobeCampaignClassicSessionManagementApiSchema: EnumSchema<SoapActionAdobeCampaignClassicSessionManagementApi> =
  s.enumOf<SoapActionAdobeCampaignClassicSessionManagementApi>(
    SoapActionAdobeCampaignClassicSessionManagementApi,
  );
