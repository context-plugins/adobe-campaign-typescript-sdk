import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageTypeVariantIaecgiSchema,
  type MessageTypeVariantIaecgi,
} from "./message-type-variant-iaecgi.js";

export type ServiceCreate = {
  name?: string;
  label: string;
  messageType?: MessageTypeVariantIaecgi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceCreateSchema: Schema<ServiceCreate> = s.object<ServiceCreate>(
  {
    name: s.optional(s.string()),
    label: s.string(),
    messageType: s.optional(s.lazy(() => messageTypeVariantIaecgiSchema)),
  },
  { additionalProperties: s.json() },
);
