import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrivacyRequestResponse = {
  /** The PKEY of the created privacy request. */
  pKey?: string;
  /** Current status of the privacy request. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privacyRequestResponseSchema: Schema<PrivacyRequestResponse> = s.object<PrivacyRequestResponse>(
  {
    pKey: s.optional(s.string()),
    status: s.optional(s.string()),
    _keysMap: {
      pKey: "PKey",
    },
  },
  { additionalProperties: s.json() },
);
