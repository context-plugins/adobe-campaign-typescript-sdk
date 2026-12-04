import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";
import { filterSchema, type Filter } from "./filter.js";

export type ResourceMetadata = {
  /** The resource name. */
  name?: string;
  /** List of fields in the resource. */
  fields?: Field[];
  /** Available filters for the resource. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceMetadataSchema: Schema<ResourceMetadata> = s.object<ResourceMetadata>(
  {
    name: s.optional(s.string()),
    fields: s.optional(s.array(s.lazy(() => fieldSchema))),
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
  },
  { additionalProperties: s.json() },
);
