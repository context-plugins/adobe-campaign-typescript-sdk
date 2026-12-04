import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAdobeCampaignClassicDataManagementApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://mc.adobe.io/{ORGANIZATION}/campaign")),
    organization: s.of(s.defaulted(s.string(), "YOUR_ORG_ID")),
  },
  defaultAdobeCampaignClassicDataManagementApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{instance}.campaign.adobe.com")),
    instance: s.of(s.defaulted(s.string(), "YOUR_INSTANCE")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAdobeCampaignClassicDataManagementApi: resolveBaseUrl(
      defaultAdobeCampaignClassicDataManagementApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAdobeCampaignClassicDataManagementApi: (subPath) => ({
      baseUrl: base.defaultAdobeCampaignClassicDataManagementApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: {
      ORGANIZATION: serverSchemas.default.organization.decode(options.serverOptions?.default?.organization),
    },
  };
}

function defaultAdobeCampaignClassicDataManagementApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAdobeCampaignClassicDataManagementApi.baseUrl.decode(
      options.serverOptions?.defaultAdobeCampaignClassicDataManagementApi?.baseUrl,
    ),
    variables: {
      instance: serverSchemas.defaultAdobeCampaignClassicDataManagementApi.instance.decode(
        options.serverOptions?.defaultAdobeCampaignClassicDataManagementApi?.instance,
      ),
    },
  };
}
