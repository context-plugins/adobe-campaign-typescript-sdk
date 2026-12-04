import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrgUnit = {
  /** Unique identifier for the organizational unit. */
  pKey?: string;
  /** Internal name of the organizational unit. */
  name?: string;
  /** Display label of the organizational unit. */
  label?: string;
  /** Label of the parent organizational unit. */
  parentTitle?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orgUnitSchema: Schema<OrgUnit> = s.object<OrgUnit>(
  {
    pKey: s.optional(s.string()),
    name: s.optional(s.string()),
    label: s.optional(s.string()),
    parentTitle: s.optional(s.string()),
    _keysMap: {
      pKey: "PKey",
    },
  },
  { additionalProperties: s.json() },
);
