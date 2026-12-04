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
  paginatedServiceResponseSchema,
  type PaginatedServiceResponse,
} from "../models/paginated-service-response.js";
import { serviceCreateSchema, type ServiceCreate } from "../models/service-create.js";
import { serviceUpdateSchema, type ServiceUpdate } from "../models/service-update.js";
import { serviceSchema, type Service } from "../models/service.js";
import type { Servers } from "../servers.js";

export class ProfileAndServices {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Create a Service
   *
   * @remarks
   * Creates a new subscription service.
   *
   * @returns Service created successfully.
   *
   * @throws {@link ProfileAndServices.CreateServiceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createService(
    request: ProfileAndServices.CreateServiceRequest,
    options?: RequestOptions,
  ): ApiPromise<Service, ProfileAndServices.CreateServiceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/profileAndServices/service"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: serviceCreateSchema },
      },
      {
        success: { kind: "json", schema: serviceSchema },
        errorFactory: ProfileAndServices.CreateServiceError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Delete a Service
   *
   * @remarks
   * Deletes a specific subscription service by its PKEY identifier.
   *
   * @returns Service deleted successfully.
   *
   * @throws {@link ProfileAndServices.DeleteServiceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteService(
    request: ProfileAndServices.DeleteServiceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProfileAndServices.DeleteServiceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/profileAndServices/service/{PKEY}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "PKEY", value: request.pkey, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProfileAndServices.DeleteServiceError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Get a Service
   *
   * @remarks
   * Retrieves a specific subscription service by its PKEY identifier.
   *
   * @returns Service retrieved successfully.
   *
   * @throws {@link ProfileAndServices.GetServiceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getService(
    request: ProfileAndServices.GetServiceRequest,
    options?: RequestOptions,
  ): ApiPromise<Service, ProfileAndServices.GetServiceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profileAndServices/service/{PKEY}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "PKEY", value: request.pkey, schema: s.string() }],
        query: [],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: serviceSchema },
        errorFactory: ProfileAndServices.GetServiceError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign List Services
   *
   * @remarks
   * Retrieves a paginated list of subscription services.
   *
   * @returns List of services retrieved successfully.
   *
   * @throws {@link ProfileAndServices.ListServicesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listServices(
    request: ProfileAndServices.ListServicesRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedServiceResponse, ProfileAndServices.ListServicesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profileAndServices/service"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [],
        query: [
          { name: "_lineCount", value: request.lineCount, schema: s.defaulted(s.int(), 25) },
          { name: "_lineStart", value: request.lineStart, schema: s.optional(s.int()) },
          { name: "_order", value: request.order, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedServiceResponseSchema },
        errorFactory: ProfileAndServices.ListServicesError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Update a Service
   *
   * @remarks
   * Partially updates a subscription service with the provided attributes.
   *
   * @returns Service updated successfully.
   *
   * @throws {@link ProfileAndServices.UpdateServiceError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateService(
    request: ProfileAndServices.UpdateServiceRequest,
    options?: RequestOptions,
  ): ApiPromise<Service, ProfileAndServices.UpdateServiceError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/profileAndServices/service/{PKEY}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "PKEY", value: request.pkey, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: serviceUpdateSchema },
      },
      {
        success: { kind: "json", schema: serviceSchema },
        errorFactory: ProfileAndServices.UpdateServiceError,
      },
      options,
    );
  }
}

export namespace ProfileAndServices {
  export type CreateServiceRequest = {
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
    body: ServiceCreate;
  };

  export class CreateServiceError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateServiceError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteServiceRequest = {
    /** The unique PKEY identifier of the resource. */
    pkey: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class DeleteServiceError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteServiceError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetServiceRequest = {
    /** The unique PKEY identifier of the resource. */
    pkey: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class GetServiceError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetServiceError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListServicesRequest = {
    /** Number of records to return per page. Default is 25. @default 25 */
    lineCount?: number;
    /** Pagination offset from the next node in previous response. */
    lineStart?: number;
    /**
     * Sort order. Use field name for ascending, append %20desc for descending (e.g., email%20desc).
     */
    order?: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class ListServicesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListServicesError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateServiceRequest = {
    /** The unique PKEY identifier of the resource. */
    pkey: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
    body: ServiceUpdate;
  };

  export class UpdateServiceError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateServiceError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
