import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryDefSchema, type QueryDef } from "./query-def.js";

/**
 * SOAP envelope containing a query definition with schema, operation, selected fields, conditions,
 * and pagination parameters.
 */
export type QueryDefinition = {
  queryDef?: QueryDef;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryDefinitionSchema: Schema<QueryDefinition> = s.object<QueryDefinition>(
  {
    queryDef: s.optional(s.lazy(() => queryDefSchema)),
  },
  { additionalProperties: s.json() },
);
