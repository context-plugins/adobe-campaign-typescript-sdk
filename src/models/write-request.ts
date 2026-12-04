import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitySchema, type Entity } from "./entity.js";

/**
 * SOAP envelope containing an entity element for the target schema with attribute values and an
 * _operation attribute controlling the write behavior.
 */
export type WriteRequest = {
  entity?: Entity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const writeRequestSchema: Schema<WriteRequest> = s.object<WriteRequest>(
  {
    entity: s.optional(s.lazy(() => entitySchema)),
  },
  { additionalProperties: s.json() },
);
