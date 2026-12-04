import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Information about the authenticated session. */
export type SessionInfo = {
  serverInfo?: string;
  timezone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionInfoSchema: Schema<SessionInfo> = s.object<SessionInfo>(
  {
    serverInfo: s.optional(s.string()),
    timezone: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
