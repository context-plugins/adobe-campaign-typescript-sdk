import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionWorkflowPostEvent = {
  XtkWorkflowPostEvent: "xtk:workflow#PostEvent",
} as const;
export type SoapActionWorkflowPostEvent =
  | (typeof SoapActionWorkflowPostEvent)[keyof typeof SoapActionWorkflowPostEvent]
  | (string & {});

export const soapActionWorkflowPostEventSchema: EnumSchema<SoapActionWorkflowPostEvent> =
  s.enumOf<SoapActionWorkflowPostEvent>(SoapActionWorkflowPostEvent);
