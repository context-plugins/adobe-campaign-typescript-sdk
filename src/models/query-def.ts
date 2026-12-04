import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  operationAdobeCampaignClassicQueryDefinitionApiSchema,
  type OperationAdobeCampaignClassicQueryDefinitionApi,
} from "./operation-adobe-campaign-classic-query-definition-api.js";

export type QueryDef = {
  /** Target schema name (e.g., nms:recipient, nms:delivery). */
  schema?: string;
  /**
   * Query operation type. get returns single record (error if missing), getIfExists returns single
   * or null, select returns multiple records, count returns record count.
   */
  operation?: OperationAdobeCampaignClassicQueryDefinitionApi;
  /** Maximum number of records to return. */
  lineCount?: number;
  /** Starting offset for pagination. */
  startLine?: number;
  /** Field selection using XPath node elements. */
  select?: Record<string, unknown>;
  /** WHERE conditions using condition elements with expr attributes. */
  where?: Record<string, unknown>;
  /** ORDER BY clause with sortNode elements. */
  orderBy?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryDefSchema: Schema<QueryDef> = s.object<QueryDef>(
  {
    schema: s.optional(s.string()),
    operation: s.optional(s.lazy(() => operationAdobeCampaignClassicQueryDefinitionApiSchema)),
    lineCount: s.optional(s.int()),
    startLine: s.optional(s.int()),
    select: s.optional(s.record(s.string(), s.unknown())),
    where: s.optional(s.record(s.string(), s.unknown())),
    orderBy: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
