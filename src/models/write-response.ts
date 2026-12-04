import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * SOAP response confirming the write operation. Returns the primary key of the affected record for
 * insert operations.
 */
export type WriteResponse = {
  /** Primary key of the created or modified record. */
  primaryKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const writeResponseSchema: Schema<WriteResponse> = s.object<WriteResponse>(
  {
    primaryKey: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
