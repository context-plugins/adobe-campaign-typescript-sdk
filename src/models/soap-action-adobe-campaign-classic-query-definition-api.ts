import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionAdobeCampaignClassicQueryDefinitionApi = {
  XtkQueryDefExecuteQuery: "xtk:queryDef#ExecuteQuery",
} as const;
export type SoapActionAdobeCampaignClassicQueryDefinitionApi =
  | (typeof SoapActionAdobeCampaignClassicQueryDefinitionApi)[keyof typeof SoapActionAdobeCampaignClassicQueryDefinitionApi]
  | (string & {});

export const soapActionAdobeCampaignClassicQueryDefinitionApiSchema: EnumSchema<SoapActionAdobeCampaignClassicQueryDefinitionApi> =
  s.enumOf<SoapActionAdobeCampaignClassicQueryDefinitionApi>(
    SoapActionAdobeCampaignClassicQueryDefinitionApi,
  );
