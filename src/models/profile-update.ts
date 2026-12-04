import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { genderVariantEawgeqSchema, type GenderVariantEawgeq } from "./gender-variant-eawgeq.js";

export type ProfileUpdate = {
  email?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  mobilePhone?: string;
  birthDate?: string;
  gender?: GenderVariantEawgeq;
  preferredLanguage?: string;
  blackList?: boolean;
  blackListEmail?: boolean;
  blackListMobile?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const profileUpdateProperties: s.Shape<ProfileUpdate> = {
  email: s.optional(s.string()),
  firstName: s.optional(s.string()),
  lastName: s.optional(s.string()),
  phone: s.optional(s.string()),
  mobilePhone: s.optional(s.string()),
  birthDate: s.optional(s.dateOnly()),
  gender: s.optional(s.lazy(() => genderVariantEawgeqSchema)),
  preferredLanguage: s.optional(s.string()),
  blackList: s.optional(s.boolean()),
  blackListEmail: s.optional(s.boolean()),
  blackListMobile: s.optional(s.boolean()),
};

export const profileUpdateInternalSchema: Schema<ProfileUpdate> = s.object<ProfileUpdate>(
  profileUpdateProperties,
  { additionalProperties: s.json() },
);

export const profileUpdateSchema: Schema<ProfileUpdate> = s.lazySchema(() =>
  s.object<ProfileUpdate>(
    {
      ...profileUpdateProperties,
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
