import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionSessionWriteCollection = {
  XtkSessionWriteCollection: "xtk:session#WriteCollection",
} as const;
export type SoapActionSessionWriteCollection =
  | (typeof SoapActionSessionWriteCollection)[keyof typeof SoapActionSessionWriteCollection]
  | (string & {});

export const soapActionSessionWriteCollectionSchema: EnumSchema<SoapActionSessionWriteCollection> =
  s.enumOf<SoapActionSessionWriteCollection>(SoapActionSessionWriteCollection);
