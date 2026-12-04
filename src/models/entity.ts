import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type Entity = {
  /**
   * The write operation to perform. insert creates a new record, insertOrUpdate creates or updates,
   * update modifies existing, delete removes.
   */
  operation?: Operation;
  /** Target schema name. */
  schema?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entitySchema: Schema<Entity> = s.object<Entity>(
  {
    operation: s.optional(s.lazy(() => operationSchema)),
    schema: s.optional(s.string()),
    _keysMap: {
      operation: "_operation",
      schema: "_schema",
    },
  },
  { additionalProperties: s.json() },
);
