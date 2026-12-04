import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** SOAP fault response indicating an error during operation processing. */
export type SoapFaultError = {
  /** Fault code identifying the error category. */
  faultcode?: string;
  /** Human-readable description of the error. */
  faultstring?: string;
  /** Additional error details. */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const soapFaultErrorSchema: Schema<SoapFaultError> = s.object<SoapFaultError>(
  {
    faultcode: s.optional(s.string()),
    faultstring: s.optional(s.string()),
    detail: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
