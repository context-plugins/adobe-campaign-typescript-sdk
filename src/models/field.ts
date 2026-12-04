import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Field = {
  /** Field name. */
  name?: string;
  /** Data type of the field. */
  type?: string;
  /** Display label of the field. */
  label?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSchema: Schema<Field> = s.object<Field>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    label: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
