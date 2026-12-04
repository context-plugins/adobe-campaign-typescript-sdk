import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageTypeSchema, type MessageType } from "./message-type.js";

export type Service = {
  /** Unique identifier for the service. */
  pKey?: string;
  /** Internal name of the service. */
  name?: string;
  /** Display label of the service. */
  label?: string;
  /** Default channel for the service. */
  messageType?: MessageType;
  /** Service start date. */
  start?: Date;
  /** Service end date. */
  end?: Date;
  created?: Date;
  lastModified?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSchema: Schema<Service> = s.object<Service>(
  {
    pKey: s.optional(s.string()),
    name: s.optional(s.string()),
    label: s.optional(s.string()),
    messageType: s.optional(s.lazy(() => messageTypeSchema)),
    start: s.optional(s.dateTime()),
    end: s.optional(s.dateTime()),
    created: s.optional(s.dateTime()),
    lastModified: s.optional(s.dateTime()),
    _keysMap: {
      pKey: "PKey",
    },
  },
  { additionalProperties: s.json() },
);
