import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageTypeVariantIaecgiSchema,
  type MessageTypeVariantIaecgi,
} from "./message-type-variant-iaecgi.js";

export type ServiceUpdate = {
  label?: string;
  messageType?: MessageTypeVariantIaecgi;
  start?: Date;
  end?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceUpdateSchema: Schema<ServiceUpdate> = s.object<ServiceUpdate>(
  {
    label: s.optional(s.string()),
    messageType: s.optional(s.lazy(() => messageTypeVariantIaecgiSchema)),
    start: s.optional(s.dateTime()),
    end: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
