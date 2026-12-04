import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * SOAP envelope containing a signal event to post to a workflow, including the workflow ID, signal
 * activity name, and optional XML variables.
 */
export type WorkflowPostEventRequest = {
  /** Internal ID of the target workflow. */
  workflowId?: number;
  /** Name of the external signal activity in the workflow. */
  activity?: string;
  /** XML element containing variable parameters to pass to the workflow transition. */
  variables?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowPostEventRequestSchema: Schema<WorkflowPostEventRequest> =
  s.object<WorkflowPostEventRequest>(
    {
      workflowId: s.optional(s.int()),
      activity: s.optional(s.string()),
      variables: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
