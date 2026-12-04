import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapActionSessionLogout = {
  XtkSessionLogout: "xtk:session#Logout",
} as const;
export type SoapActionSessionLogout =
  | (typeof SoapActionSessionLogout)[keyof typeof SoapActionSessionLogout]
  | (string & {});

export const soapActionSessionLogoutSchema: EnumSchema<SoapActionSessionLogout> =
  s.enumOf<SoapActionSessionLogout>(SoapActionSessionLogout);
