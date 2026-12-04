import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionInfoSchema, type SessionInfo } from "./session-info.js";

/** SOAP response containing session and security tokens. */
export type SessionLogonResponse = {
  /** Session token to be passed as __sessiontoken cookie on subsequent requests. */
  sessionToken?: string;
  /** Security token to be passed as X-Security-Token header on subsequent requests. */
  securityToken?: string;
  /** Information about the authenticated session. */
  sessionInfo?: SessionInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionLogonResponseSchema: Schema<SessionLogonResponse> = s.object<SessionLogonResponse>(
  {
    sessionToken: s.optional(s.string()),
    securityToken: s.optional(s.string()),
    sessionInfo: s.optional(s.lazy(() => sessionInfoSchema)),
  },
  { additionalProperties: s.json() },
);
