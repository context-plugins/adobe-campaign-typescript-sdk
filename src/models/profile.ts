import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { genderSchema, type Gender } from "./gender.js";
import { subscriptionsSchema, type Subscriptions } from "./subscriptions.js";

export type Profile = {
  /** Unique identifier for the profile. */
  pKey?: string;
  /** Email address of the profile. */
  email?: string;
  /** First name of the profile. */
  firstName?: string;
  /** Last name of the profile. */
  lastName?: string;
  /** Phone number of the profile. */
  phone?: string;
  /** Mobile phone number. */
  mobilePhone?: string;
  /** Date of birth. */
  birthDate?: string;
  /** Gender of the profile. */
  gender?: Gender;
  /** Preferred language code. */
  preferredLanguage?: string;
  /** Whether the profile is on the deny list. */
  blackList?: boolean;
  /** Whether email is blocked for this profile. */
  blackListEmail?: boolean;
  /** Whether SMS is blocked for this profile. */
  blackListMobile?: boolean;
  /** Profile creation timestamp. */
  created?: Date;
  /** Last modification timestamp. */
  lastModified?: Date;
  /** Link to the profile subscriptions. */
  subscriptions?: Subscriptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const profileProperties: s.Shape<Profile> = {
  pKey: s.optional(s.string()),
  email: s.optional(s.string()),
  firstName: s.optional(s.string()),
  lastName: s.optional(s.string()),
  phone: s.optional(s.string()),
  mobilePhone: s.optional(s.string()),
  birthDate: s.optional(s.dateOnly()),
  gender: s.optional(s.lazy(() => genderSchema)),
  preferredLanguage: s.optional(s.string()),
  blackList: s.optional(s.boolean()),
  blackListEmail: s.optional(s.boolean()),
  blackListMobile: s.optional(s.boolean()),
  created: s.optional(s.dateTime()),
  lastModified: s.optional(s.dateTime()),
  subscriptions: s.optional(s.lazy(() => subscriptionsSchema)),
  _keysMap: {
    pKey: "PKey",
  },
};

export const profileInternalSchema: Schema<Profile> = s.object<Profile>(profileProperties, {
  additionalProperties: s.json(),
});

export const profileSchema: Schema<Profile> = s.lazySchema(() =>
  s.object<Profile>(
    {
      ...profileProperties,
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
