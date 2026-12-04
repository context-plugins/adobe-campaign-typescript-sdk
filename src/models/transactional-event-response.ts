import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusTransactionalEventResponseSchema,
  type StatusTransactionalEventResponse,
} from "./status-transactional-event-response.js";

export type TransactionalEventResponse = {
  /** The PKEY of the created event. */
  pKey?: string;
  /** Unique identifier of the event. */
  eventId?: string;
  /** Initial status of the event. */
  status?: StatusTransactionalEventResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transactionalEventResponseSchema: Schema<TransactionalEventResponse> =
  s.object<TransactionalEventResponse>(
    {
      pKey: s.optional(s.string()),
      eventId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusTransactionalEventResponseSchema)),
      _keysMap: {
        pKey: "PKey",
      },
    },
    { additionalProperties: s.json() },
  );
