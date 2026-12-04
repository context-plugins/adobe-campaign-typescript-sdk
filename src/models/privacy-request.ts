import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regulationSchema, type Regulation } from "./regulation.js";
import { typeSchema, type Type } from "./type.js";

export type PrivacyRequest = {
  /** Name identifying the privacy request. */
  name: string;
  /** The namespace name used to identify the data subject (e.g., email, phone). */
  namespaceName: string;
  /**
   * The value used to look up the data subject in the specified namespace (e.g., the email
   * address).
   */
  reconciliationValue: string;
  /** The privacy regulation for the request. */
  regulation: Regulation;
  /** Whether to access or delete the data subject data. */
  type: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyRequestSchema: Schema<PrivacyRequest> = s.object<PrivacyRequest>(
  {
    name: s.string(),
    namespaceName: s.string(),
    reconciliationValue: s.string(),
    regulation: regulationSchema,
    type: typeSchema,
  },
  { additionalProperties: s.json() },
);
