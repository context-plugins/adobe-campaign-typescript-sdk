import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** SOAP envelope containing login credentials for session authentication. */
export type SessionLogonRequest = {
  /** Username for authentication. */
  strLogin?: string;
  /** Password for authentication. */
  strPassword?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionLogonRequestSchema: Schema<SessionLogonRequest> = s.object<SessionLogonRequest>(
  {
    strLogin: s.optional(s.string()),
    strPassword: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
