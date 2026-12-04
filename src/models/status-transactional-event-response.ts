import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Initial status of the event. */
export const StatusTransactionalEventResponse = {
  Pending: "pending",
} as const;
export type StatusTransactionalEventResponse =
  | (typeof StatusTransactionalEventResponse)[keyof typeof StatusTransactionalEventResponse]
  | (string & {});

export const statusTransactionalEventResponseSchema: EnumSchema<StatusTransactionalEventResponse> =
  s.enumOf<StatusTransactionalEventResponse>(StatusTransactionalEventResponse);
