import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The privacy regulation for the request. */
export const Regulation = {
  Gdpr: "gdpr",
  Ccpa: "ccpa",
} as const;
export type Regulation = (typeof Regulation)[keyof typeof Regulation] | (string & {});

export const regulationSchema: EnumSchema<Regulation> = s.enumOf<Regulation>(Regulation);
