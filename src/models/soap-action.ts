import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapAction = {
  XtkSessionWrite: "xtk:session#Write",
} as const;
export type SoapAction = (typeof SoapAction)[keyof typeof SoapAction] | (string & {});

export const soapActionSchema: EnumSchema<SoapAction> = s.enumOf<SoapAction>(SoapAction);
