import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countSchema, type Count } from "./count.js";
import { nextSchema, type Next } from "./next.js";
import { orgUnitSchema, type OrgUnit } from "./org-unit.js";

export type PaginatedOrgUnitResponse = {
  content?: OrgUnit[];
  count?: Count;
  next?: Next;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginatedOrgUnitResponseSchema: Schema<PaginatedOrgUnitResponse> =
  s.object<PaginatedOrgUnitResponse>(
    {
      content: s.optional(s.array(s.lazy(() => orgUnitSchema))),
      count: s.optional(s.lazy(() => countSchema)),
      next: s.optional(s.lazy(() => nextSchema)),
    },
    { additionalProperties: s.json() },
  );
