import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  soapActionAdobeCampaignClassicRealTimeEventsApiSchema,
  type SoapActionAdobeCampaignClassicRealTimeEventsApi,
} from "../models/soap-action-adobe-campaign-classic-real-time-events-api.js";
import { soapActionPushEventsSchema, type SoapActionPushEvents } from "../models/soap-action-push-events.js";
import type { Servers } from "../servers.js";

/**
 * Push real-time transactional events for immediate or batched processing by the Message Center
 * execution instances.
 */
export class RealTimeEvents {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Push a Real-time Transactional Event
   *
   * @remarks
   * Pushes a single real-time event to the Message Center execution instance for transactional
   * message processing. The event must include the event type and recipient context data. Supports
   * email, SMS, and push notification channels. SOAP Action: nms:rtEvent#PushEvent
   *
   * @returns Event accepted for processing. Returns the event ID.
   *
   * @throws {@link RealTimeEvents.PushEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pushEvent(
    request: RealTimeEvents.PushEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RealTimeEvents.PushEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/nms-rtEvent/PushEvent",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "SOAPAction",
            value: request.soapAction,
            schema: soapActionAdobeCampaignClassicRealTimeEventsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RealTimeEvents.PushEventError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Push Batch Real-time Events
   *
   * @remarks
   * Pushes a batch of real-time events to the Message Center execution instance for transactional
   * message processing. More efficient than individual PushEvent calls when sending multiple
   * events. SOAP Action: nms:batchEvent#PushEvents
   *
   * @returns Batch of events accepted for processing.
   *
   * @throws {@link RealTimeEvents.PushEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  pushEvents(
    request: RealTimeEvents.PushEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RealTimeEvents.PushEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/nms-batchEvent/PushEvents",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "SOAPAction", value: request.soapAction, schema: soapActionPushEventsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RealTimeEvents.PushEventsError,
      },
      options,
    );
  }
}

export namespace RealTimeEvents {
  export type PushEventRequestParams = {
    soapAction: SoapActionAdobeCampaignClassicRealTimeEventsApi;
  };

  export class PushEventError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PushEventError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PushEventsRequestParams = {
    soapAction: SoapActionPushEvents;
  };

  export class PushEventsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PushEventsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
