import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceAdobeCampaignStandardSubscriptionsApiSchema,
  type ServiceAdobeCampaignStandardSubscriptionsApi,
} from "./service-adobe-campaign-standard-subscriptions-api.js";

export type SubscriptionRequestAdobeCampaignStandardSubscriptionsApi = {
  service: ServiceAdobeCampaignStandardSubscriptionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionRequestAdobeCampaignStandardSubscriptionsApiSchema: Schema<SubscriptionRequestAdobeCampaignStandardSubscriptionsApi> =
  s.object<SubscriptionRequestAdobeCampaignStandardSubscriptionsApi>(
    {
      service: serviceAdobeCampaignStandardSubscriptionsApiSchema,
    },
    { additionalProperties: s.json() },
  );
