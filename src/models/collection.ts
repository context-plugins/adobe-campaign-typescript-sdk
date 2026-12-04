import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Collection = {
  /** Target schema name for all entities. */
  schema?: string;
  /** Array of entity elements to write. */
  entities?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectionSchema: Schema<Collection> = s.object<Collection>(
  {
    schema: s.optional(s.string()),
    entities: s.optional(s.array(s.record(s.string(), s.unknown()))),
    _keysMap: {
      schema: "_schema",
    },
  },
  { additionalProperties: s.json() },
);
