import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countSchema, type Count } from "./count.js";
import { nextSchema, type Next } from "./next.js";
import { serviceSchema, type Service } from "./service.js";

export type PaginatedServiceResponse = {
  content?: Service[];
  count?: Count;
  next?: Next;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginatedServiceResponseSchema: Schema<PaginatedServiceResponse> =
  s.object<PaginatedServiceResponse>(
    {
      content: s.optional(s.array(s.lazy(() => serviceSchema))),
      count: s.optional(s.lazy(() => countSchema)),
      next: s.optional(s.lazy(() => nextSchema)),
    },
    { additionalProperties: s.json() },
  );
