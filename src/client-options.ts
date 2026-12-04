import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * OAuth Server-to-Server access token obtained from Adobe IMS at
   * https://ims-na1.adobelogin.com/ims/token/v3
   *
   * @remarks
   * Unset, it is read from `ADOBE_CAMPAIGN_BEARER_AUTH`.
   */
  readonly bearerAuth?: SecretProvider | undefined;
  /**
   * Your Adobe Developer Console API Key (Client ID).
   *
   * @remarks
   * Unset, it is read from `ADOBE_CAMPAIGN_API_KEY_AUTH`.
   */
  readonly apiKeyAuth?: SecretProvider | undefined;
  /**
   * Security token obtained from xtk:session#Logon. Must be passed alongside the session token
   * cookie (__sessiontoken) on all authenticated requests. Tokens have a 24-hour lifecycle.
   *
   * @remarks
   * Unset, it is read from `ADOBE_CAMPAIGN_SESSION_TOKEN`.
   */
  readonly sessionToken?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    /** Adobe Campaign Standard Production */
    default?: {
      baseUrl?: string;
      /** Your Adobe IMS Organization ID @default "YOUR_ORG_ID" */
      organization?: string;
    };
    /** Adobe Campaign Standard Production */
    defaultAdobeCampaignClassicDataManagementApi?: {
      baseUrl?: string;
      /** Your Campaign Classic instance name @default "YOUR_INSTANCE" */
      instance?: string;
    };
  };
};
