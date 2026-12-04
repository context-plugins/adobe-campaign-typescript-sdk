import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * SOAP response containing query result set as XML elements matching the target schema structure.
 */
export type QueryResult = {
  /** Collection of result records matching the query criteria. */
  resultSet?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryResultSchema: Schema<QueryResult> = s.object<QueryResult>(
  {
    resultSet: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
