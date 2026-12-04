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
  transactionalEventResponseSchema,
  type TransactionalEventResponse,
} from "../models/transactional-event-response.js";
import {
  transactionalEventStatusSchema,
  type TransactionalEventStatus,
} from "../models/transactional-event-status.js";
import { transactionalEventInternalSchema, type TransactionalEvent } from "../models/transactional-event.js";
import type { Servers } from "../servers.js";

/**
 * Trigger and monitor transactional messages across email, SMS, and push notification channels.
 */
export class TransactionalMessages {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Get Transactional Event Status
   *
   * @remarks
   * Retrieves the current processing status of a previously triggered transactional event. Statuses
   * include pending, processing, processed, deliveryFailed, routingFailed, targetingFailed, tooOld,
   * and ignored.
   *
   * @returns Event status retrieved successfully.
   *
   * @throws {@link TransactionalMessages.GetTransactionalEventStatusError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTransactionalEventStatus(
    request: TransactionalMessages.GetTransactionalEventStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<TransactionalEventStatus, TransactionalMessages.GetTransactionalEventStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/{transactionalAPI}/{eventID}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [
          { name: "transactionalAPI", value: request.transactionalApi, schema: s.string() },
          { name: "eventID", value: request.eventId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: transactionalEventStatusSchema },
        errorFactory: TransactionalMessages.GetTransactionalEventStatusError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Trigger a Transactional Event
   *
   * @remarks
   * Sends a transactional event to trigger a personalized message. The transactionalAPI path
   * segment corresponds to the event configuration name. Events are processed asynchronously and
   * support email, SMS, and push notification channels.
   *
   * @returns Transactional event accepted for processing.
   *
   * @throws {@link TransactionalMessages.TriggerTransactionalEventError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  triggerTransactionalEvent(
    request: TransactionalMessages.TriggerTransactionalEventRequest,
    options?: RequestOptions,
  ): ApiPromise<TransactionalEventResponse, TransactionalMessages.TriggerTransactionalEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/{transactionalAPI}/{eventID}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [
          { name: "transactionalAPI", value: request.transactionalApi, schema: s.string() },
          { name: "eventID", value: request.eventId, schema: s.string() },
        ],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: transactionalEventInternalSchema },
      },
      {
        success: { kind: "json", schema: transactionalEventResponseSchema },
        errorFactory: TransactionalMessages.TriggerTransactionalEventError,
      },
      options,
    );
  }
}

export namespace TransactionalMessages {
  export type GetTransactionalEventStatusRequest = {
    /** The transactional API name. */
    transactionalApi: string;
    /** The unique event type identifier. */
    eventId: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class GetTransactionalEventStatusError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTransactionalEventStatusError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type TriggerTransactionalEventRequest = {
    /**
     * The transactional API name corresponding to the event configuration (e.g.,
     * EVTorderConfirmation).
     */
    transactionalApi: string;
    /** The unique event type identifier. */
    eventId: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
    body: TransactionalEvent;
  };

  export class TriggerTransactionalEventError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<TriggerTransactionalEventError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
