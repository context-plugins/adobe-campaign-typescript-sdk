import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  soapActionAdobeCampaignClassicSubscriptionApiSchema,
  type SoapActionAdobeCampaignClassicSubscriptionApi,
} from "../models/soap-action-adobe-campaign-classic-subscription-api.js";
import {
  soapActionUnsubscribeSchema,
  type SoapActionUnsubscribe,
} from "../models/soap-action-unsubscribe.js";
import type { Servers } from "../servers.js";

/**
 * Subscribe and unsubscribe recipients to and from information services.
 */
export class Subscription {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Subscribe a Recipient to a Service
   *
   * @remarks
   * Subscribes a recipient to an information service. Requires the service name and a recipient DOM
   * element. SOAP Action: nms:subscription#Subscribe
   *
   * @returns Recipient subscribed successfully.
   *
   * @throws {@link Subscription.SubscribeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  subscribe(
    request: Subscription.SubscribeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Subscription.SubscribeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/nms-subscription/Subscribe",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "SOAPAction",
            value: request.soapAction,
            schema: soapActionAdobeCampaignClassicSubscriptionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Subscription.SubscribeError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Unsubscribe a Recipient from a Service
   *
   * @remarks
   * Unsubscribes a recipient from an information service. SOAP Action: nms:subscription#Unsubscribe
   *
   * @returns Recipient unsubscribed successfully.
   *
   * @throws {@link Subscription.UnsubscribeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unsubscribe(
    request: Subscription.UnsubscribeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Subscription.UnsubscribeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/nms-subscription/Unsubscribe",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "SOAPAction", value: request.soapAction, schema: soapActionUnsubscribeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Subscription.UnsubscribeError,
      },
      options,
    );
  }
}

export namespace Subscription {
  export type SubscribeRequest = {
    soapAction: SoapActionAdobeCampaignClassicSubscriptionApi;
  };

  export class SubscribeError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SubscribeError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UnsubscribeRequest = {
    soapAction: SoapActionUnsubscribe;
  };

  export class UnsubscribeError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UnsubscribeError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
