import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The workflow control command to execute. */
export const Method = {
  Start: "start",
  Pause: "pause",
  Resume: "resume",
  Stop: "stop",
} as const;
export type Method = (typeof Method)[keyof typeof Method] | (string & {});

export const methodSchema: EnumSchema<Method> = s.enumOf<Method>(Method);
