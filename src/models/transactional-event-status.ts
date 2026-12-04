import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type TransactionalEventStatus = {
  /** The PKEY of the event. */
  pKey?: string;
  /** Unique identifier of the event. */
  eventId?: string;
  /** Current processing status of the event. */
  status?: Status;
  /** Failure reason if the event was not processed. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transactionalEventStatusSchema: Schema<TransactionalEventStatus> =
  s.object<TransactionalEventStatus>(
    {
      pKey: s.optional(s.string()),
      eventId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusSchema)),
      reason: s.optional(s.string()),
      _keysMap: {
        pKey: "PKey",
      },
    },
    { additionalProperties: s.json() },
  );
