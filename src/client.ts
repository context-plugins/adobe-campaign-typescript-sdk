import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { CustomResources } from "./resources/custom-resources.js";
import { DataManagement } from "./resources/data-management.js";
import { Delivery } from "./resources/delivery.js";
import { MarketingHistoryApi } from "./resources/marketing-history-api.js";
import { Metadata } from "./resources/metadata.js";
import { OrganizationalUnits } from "./resources/organizational-units.js";
import { Privacy } from "./resources/privacy.js";
import { ProfileAndServices } from "./resources/profile-and-services.js";
import { Profiles } from "./resources/profiles.js";
import { QueryDefinitionApi } from "./resources/query-definition-api.js";
import { RealTimeEvents } from "./resources/real-time-events.js";
import { SessionManagement } from "./resources/session-management.js";
import { Subscription } from "./resources/subscription.js";
import { SubscriptionsApi } from "./resources/subscriptions-api.js";
import { TransactionalMessages } from "./resources/transactional-messages.js";
import { Workflow } from "./resources/workflow.js";
import { Workflows } from "./resources/workflows.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * REST API for Adobe Campaign Standard enabling integration with marketing campaigns, profiles,
 * workflows, and messaging services. Provides CRUD operations for profiles and services, workflow
 * control, transactional messaging triggers, GDPR/CCPA privacy requests, marketing history access,
 * and custom resource management.
 */
export class AdobeCampaignClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #customResources?: CustomResources;
  #dataManagement?: DataManagement;
  #delivery?: Delivery;
  #marketingHistoryApi?: MarketingHistoryApi;
  #metadata?: Metadata;
  #organizationalUnits?: OrganizationalUnits;
  #privacy?: Privacy;
  #profileAndServices?: ProfileAndServices;
  #profiles?: Profiles;
  #queryDefinitionApi?: QueryDefinitionApi;
  #realTimeEvents?: RealTimeEvents;
  #sessionManagement?: SessionManagement;
  #subscription?: Subscription;
  #subscriptionsApi?: SubscriptionsApi;
  #transactionalMessages?: TransactionalMessages;
  #workflow?: Workflow;
  #workflows?: Workflows;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "ADOBE_CAMPAIGN_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AdobeCampaignClient/1.0.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.0.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Access custom resources defined in Campaign Standard, both profile-linked and standalone.
   */
  get customResources(): CustomResources {
    return (this.#customResources ??= new CustomResources(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Write, update, and delete data records using the xtk:session#Write method. Supports insert,
   * insertOrUpdate, update, and delete operations via the _operation attribute.
   */
  get dataManagement(): DataManagement {
    return (this.#dataManagement ??= new DataManagement(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Prepare and submit message deliveries including email, SMS, and push notifications.
   */
  get delivery(): Delivery {
    return (this.#delivery ??= new Delivery(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Retrieve marketing event history for profiles including delivery logs and mirror page links.
   */
  get marketingHistoryApi(): MarketingHistoryApi {
    return (this.#marketingHistoryApi ??= new MarketingHistoryApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Discover resource schemas, fields, filters, and data policies for Campaign Standard resources.
   */
  get metadata(): Metadata {
    return (this.#metadata ??= new Metadata(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Retrieve organizational unit structures used for access control and data partitioning.
   */
  get organizationalUnits(): OrganizationalUnits {
    return (this.#organizationalUnits ??= new OrganizationalUnits(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Create GDPR and CCPA privacy access and deletion requests for data subject compliance.
   */
  get privacy(): Privacy {
    return (this.#privacy ??= new Privacy(this.#rawClient, this.#servers, this.#auth));
  }

  get profileAndServices(): ProfileAndServices {
    return (this.#profileAndServices ??= new ProfileAndServices(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Manage recipient profiles including creation, retrieval, update, and deletion of contact
   * records.
   */
  get profiles(): Profiles {
    return (this.#profiles ??= new Profiles(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Execute queries against Campaign schemas using the xtk:queryDef interface. Supports get,
   * getIfExists, select, and count operations with XPath field expressions, WHERE conditions, and
   * pagination.
   */
  get queryDefinitionApi(): QueryDefinitionApi {
    return (this.#queryDefinitionApi ??= new QueryDefinitionApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Push real-time transactional events for immediate or batched processing by the Message Center
   * execution instances.
   */
  get realTimeEvents(): RealTimeEvents {
    return (this.#realTimeEvents ??= new RealTimeEvents(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Authenticate and manage server sessions. Logon returns session and security tokens required for
   * all subsequent API calls.
   */
  get sessionManagement(): SessionManagement {
    return (this.#sessionManagement ??= new SessionManagement(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Subscribe and unsubscribe recipients to and from information services.
   */
  get subscription(): Subscription {
    return (this.#subscription ??= new Subscription(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Subscribe and unsubscribe profiles to and from services.
   */
  get subscriptionsApi(): SubscriptionsApi {
    return (this.#subscriptionsApi ??= new SubscriptionsApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Trigger and monitor transactional messages across email, SMS, and push notification channels.
   */
  get transactionalMessages(): TransactionalMessages {
    return (this.#transactionalMessages ??= new TransactionalMessages(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Start, stop, and signal workflows. PostEvent sends asynchronous signals to trigger workflow
   * transitions.
   */
  get workflow(): Workflow {
    return (this.#workflow ??= new Workflow(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Control workflow execution including starting, pausing, resuming, and stopping marketing
   * workflows.
   */
  get workflows(): Workflows {
    return (this.#workflows ??= new Workflows(this.#rawClient, this.#servers, this.#auth));
  }
}
