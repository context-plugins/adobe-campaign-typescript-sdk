import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { allAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  subscriptionRequestAdobeCampaignStandardSubscriptionsApiSchema,
  type SubscriptionRequestAdobeCampaignStandardSubscriptionsApi,
} from "../models/subscription-request-adobe-campaign-standard-subscriptions-api.js";
import type { Servers } from "../servers.js";

/**
 * Subscribe and unsubscribe profiles to and from services.
 */
export class SubscriptionsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Subscribe a Profile to a Service
   *
   * @remarks
   * Subscribes a profile to a subscription service by providing the service PKEY in the request
   * body.
   *
   * @returns Profile subscribed successfully.
   *
   * @throws {@link SubscriptionsApi.SubscribeProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  subscribeProfile(
    request: SubscriptionsApi.SubscribeProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubscriptionsApi.SubscribeProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/profileAndServices/profile/{PKEY}/subscriptions"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "PKEY", value: request.pkey, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: subscriptionRequestAdobeCampaignStandardSubscriptionsApiSchema,
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubscriptionsApi.SubscribeProfileError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Unsubscribe a Profile from a Service
   *
   * @remarks
   * Removes a profile subscription from a service.
   *
   * @returns Profile unsubscribed successfully.
   *
   * @throws {@link SubscriptionsApi.UnsubscribeProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unsubscribeProfile(
    request: SubscriptionsApi.UnsubscribeProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubscriptionsApi.UnsubscribeProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/profileAndServices/service/{servicePKEY}/subscriptions/{profilePKEY}",
        ),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [
          { name: "servicePKEY", value: request.servicePkey, schema: s.string() },
          { name: "profilePKEY", value: request.profilePkey, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubscriptionsApi.UnsubscribeProfileError,
      },
      options,
    );
  }
}

export namespace SubscriptionsApi {
  export type SubscribeProfileRequest = {
    /** The unique PKEY identifier of the resource. */
    pkey: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
    body: SubscriptionRequestAdobeCampaignStandardSubscriptionsApi;
  };

  export class SubscribeProfileError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubscribeProfileError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UnsubscribeProfileRequest = {
    /** The PKEY of the service. */
    servicePkey: string;
    /** The PKEY of the profile to unsubscribe. */
    profilePkey: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class UnsubscribeProfileError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnsubscribeProfileError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
