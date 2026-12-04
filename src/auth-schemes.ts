import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth, bearerAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly bearerAuth: AuthScheme;
  readonly apiKeyAuth: AuthScheme;
  readonly sessionToken: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    bearerAuth: bearerAuth(
      "bearerAuth",
      options.bearerAuth ?? environmentVariable("ADOBE_CAMPAIGN_BEARER_AUTH"),
    ),
    apiKeyAuth: apiKeyHeaderAuth("apiKeyAuth", {
      name: "X-Api-Key",
      secret: options.apiKeyAuth ?? environmentVariable("ADOBE_CAMPAIGN_API_KEY_AUTH"),
    }),
    sessionToken: apiKeyHeaderAuth("sessionToken", {
      name: "X-Security-Token",
      secret: options.sessionToken ?? environmentVariable("ADOBE_CAMPAIGN_SESSION_TOKEN"),
    }),
  };
}
