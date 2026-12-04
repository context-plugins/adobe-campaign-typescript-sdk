import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const GenderVariantEawgeq = {
  Male: "male",
  Female: "female",
  Unknown: "unknown",
} as const;
export type GenderVariantEawgeq =
  | (typeof GenderVariantEawgeq)[keyof typeof GenderVariantEawgeq]
  | (string & {});

export const genderVariantEawgeqSchema: EnumSchema<GenderVariantEawgeq> =
  s.enumOf<GenderVariantEawgeq>(GenderVariantEawgeq);
