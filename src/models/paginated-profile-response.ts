import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countSchema, type Count } from "./count.js";
import { nextSchema, type Next } from "./next.js";
import { profileInternalSchema, profileSchema, type Profile } from "./profile.js";

export type PaginatedProfileResponse = {
  content?: Profile[];
  count?: Count;
  next?: Next;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedProfileResponseProperties: s.Shape<PaginatedProfileResponse> = {
  content: s.optional(s.array(s.lazy(() => profileInternalSchema))),
  count: s.optional(s.lazy(() => countSchema)),
  next: s.optional(s.lazy(() => nextSchema)),
};

export const paginatedProfileResponseInternalSchema: Schema<PaginatedProfileResponse> =
  s.object<PaginatedProfileResponse>(paginatedProfileResponseProperties, { additionalProperties: s.json() });

export const paginatedProfileResponseSchema: Schema<PaginatedProfileResponse> = s.lazySchema(() =>
  s.object<PaginatedProfileResponse>(
    {
      ...paginatedProfileResponseProperties,
      content: s.optional(s.array(s.lazy(() => profileSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
