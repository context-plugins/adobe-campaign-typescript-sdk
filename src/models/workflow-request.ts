import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** SOAP envelope containing the workflow internal ID for start/stop operations. */
export type WorkflowRequest = {
  /** Internal ID of the workflow. */
  workflowId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowRequestSchema: Schema<WorkflowRequest> = s.object<WorkflowRequest>(
  {
    workflowId: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
