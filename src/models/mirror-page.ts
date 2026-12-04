import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MirrorPage = {
  /** Link to the mirror page. */
  href?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mirrorPageProperties: s.Shape<MirrorPage> = {
  href: s.optional(s.string()),
};

export const mirrorPageInternalSchema: Schema<MirrorPage> = s.object<MirrorPage>(mirrorPageProperties, {
  additionalProperties: s.json(),
});

export const mirrorPageSchema: Schema<MirrorPage> = s.lazySchema(() =>
  s.object<MirrorPage>(
    {
      ...mirrorPageProperties,
      href: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
