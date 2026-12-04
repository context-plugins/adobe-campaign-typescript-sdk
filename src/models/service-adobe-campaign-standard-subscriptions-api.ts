import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceAdobeCampaignStandardSubscriptionsApi = {
  /** The PKEY of the service to subscribe to. */
  pKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceAdobeCampaignStandardSubscriptionsApiSchema: Schema<ServiceAdobeCampaignStandardSubscriptionsApi> =
  s.object<ServiceAdobeCampaignStandardSubscriptionsApi>(
    {
      pKey: s.optional(s.string()),
      _keysMap: {
        pKey: "PKey",
      },
    },
    { additionalProperties: s.json() },
  );
