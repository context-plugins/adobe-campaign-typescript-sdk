import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { methodSchema, type Method } from "./method.js";

export type WorkflowCommand = {
  /** The workflow control command to execute. */
  method: Method;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workflowCommandSchema: Schema<WorkflowCommand> = s.object<WorkflowCommand>(
  {
    method: methodSchema,
  },
  { additionalProperties: s.json() },
);
