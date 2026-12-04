import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Query operation type. get returns single record (error if missing), getIfExists returns single or
 * null, select returns multiple records, count returns record count.
 */
export const OperationAdobeCampaignClassicQueryDefinitionApi = {
  Get: "get",
  GetIfExists: "getIfExists",
  Select: "select",
  Count: "count",
} as const;
export type OperationAdobeCampaignClassicQueryDefinitionApi =
  | (typeof OperationAdobeCampaignClassicQueryDefinitionApi)[keyof typeof OperationAdobeCampaignClassicQueryDefinitionApi]
  | (string & {});

export const operationAdobeCampaignClassicQueryDefinitionApiSchema: EnumSchema<OperationAdobeCampaignClassicQueryDefinitionApi> =
  s.enumOf<OperationAdobeCampaignClassicQueryDefinitionApi>(OperationAdobeCampaignClassicQueryDefinitionApi);
