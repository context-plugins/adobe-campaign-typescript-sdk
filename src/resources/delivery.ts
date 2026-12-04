import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  soapActionAdobeCampaignClassicDeliveryApiSchema,
  type SoapActionAdobeCampaignClassicDeliveryApi,
} from "../models/soap-action-adobe-campaign-classic-delivery-api.js";
import {
  soapActionSubmitDeliverySchema,
  type SoapActionSubmitDelivery,
} from "../models/soap-action-submit-delivery.js";
import type { Servers } from "../servers.js";

/**
 * Prepare and submit message deliveries including email, SMS, and push notifications.
 */
export class Delivery {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Prepare and Start a Delivery
   *
   * @remarks
   * Prepares and immediately starts sending a delivery. Combines the preparation (target
   * calculation, personalization) and sending steps. SOAP Action: nms:delivery#PrepareAndStart
   *
   * @returns Delivery preparation and sending started.
   *
   * @throws {@link Delivery.DeliveryPrepareAndStartError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deliveryPrepareAndStart(
    request: Delivery.DeliveryPrepareAndStartRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Delivery.DeliveryPrepareAndStartError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/nms-delivery/PrepareAndStart",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "SOAPAction",
            value: request.soapAction,
            schema: soapActionAdobeCampaignClassicDeliveryApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Delivery.DeliveryPrepareAndStartError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Submit a Delivery
   *
   * @remarks
   * Submits a delivery for processing. The delivery must be in a valid state for submission. SOAP
   * Action: nms:delivery#SubmitDelivery
   *
   * @returns Delivery submitted successfully.
   *
   * @throws {@link Delivery.SubmitDeliveryError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitDelivery(
    request: Delivery.SubmitDeliveryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Delivery.SubmitDeliveryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/nms-delivery/SubmitDelivery",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "SOAPAction", value: request.soapAction, schema: soapActionSubmitDeliverySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Delivery.SubmitDeliveryError,
      },
      options,
    );
  }
}

export namespace Delivery {
  export type DeliveryPrepareAndStartRequest = {
    soapAction: SoapActionAdobeCampaignClassicDeliveryApi;
  };

  export class DeliveryPrepareAndStartError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeliveryPrepareAndStartError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SubmitDeliveryRequest = {
    soapAction: SoapActionSubmitDelivery;
  };

  export class SubmitDeliveryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SubmitDeliveryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
