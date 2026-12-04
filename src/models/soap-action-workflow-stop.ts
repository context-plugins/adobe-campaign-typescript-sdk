import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionWorkflowStop = {
  XtkWorkflowStop: "xtk:workflow#Stop",
} as const;
export type SoapActionWorkflowStop =
  | (typeof SoapActionWorkflowStop)[keyof typeof SoapActionWorkflowStop]
  | (string & {});

export const soapActionWorkflowStopSchema: EnumSchema<SoapActionWorkflowStop> =
  s.enumOf<SoapActionWorkflowStop>(SoapActionWorkflowStop);
