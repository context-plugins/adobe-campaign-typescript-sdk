import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collectionSchema, type Collection } from "./collection.js";

/**
 * SOAP envelope containing a collection of entity elements for batch write operations. Each entity
 * can specify its own _operation.
 */
export type WriteCollectionRequest = {
  collection?: Collection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const writeCollectionRequestSchema: Schema<WriteCollectionRequest> = s.object<WriteCollectionRequest>(
  {
    collection: s.optional(s.lazy(() => collectionSchema)),
  },
  { additionalProperties: s.json() },
);
