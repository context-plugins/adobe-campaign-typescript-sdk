import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { allAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { paginatedResponseSchema, type PaginatedResponse } from "../models/paginated-response.js";
import type { Servers } from "../servers.js";

/**
 * Access custom resources defined in Campaign Standard, both profile-linked and standalone.
 */
export class CustomResources {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign List Non-profile Custom Resources
   *
   * @remarks
   * Retrieves records from a standalone custom resource not linked to profiles.
   *
   * @returns Custom resource records retrieved successfully.
   *
   * @throws {@link CustomResources.ListCustomResourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCustomResources(
    request: CustomResources.ListCustomResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedResponse, CustomResources.ListCustomResourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/customResources/{cusResourceName}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "cusResourceName", value: request.cusResourceName, schema: s.string() }],
        query: [
          { name: "_lineCount", value: request.lineCount, schema: s.defaulted(s.int(), 25) },
          { name: "_lineStart", value: request.lineStart, schema: s.optional(s.int()) },
          { name: "_order", value: request.order, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedResponseSchema },
        errorFactory: CustomResources.ListCustomResourcesError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign List Profile-linked Custom Resources
   *
   * @remarks
   * Retrieves records from a profile-linked custom resource. Custom resources are defined with the
   * cus prefix in Campaign Standard.
   *
   * @returns Custom resource records retrieved successfully.
   *
   * @throws {@link CustomResources.ListProfileLinkedCustomResourcesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProfileLinkedCustomResources(
    request: CustomResources.ListProfileLinkedCustomResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedResponse, CustomResources.ListProfileLinkedCustomResourcesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profileAndServicesExt/{cusResourceName}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "cusResourceName", value: request.cusResourceName, schema: s.string() }],
        query: [
          { name: "_lineCount", value: request.lineCount, schema: s.defaulted(s.int(), 25) },
          { name: "_lineStart", value: request.lineStart, schema: s.optional(s.int()) },
          { name: "_order", value: request.order, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedResponseSchema },
        errorFactory: CustomResources.ListProfileLinkedCustomResourcesError,
      },
      options,
    );
  }
}

export namespace CustomResources {
  export type ListCustomResourcesRequest = {
    /** The name of the custom resource. */
    cusResourceName: string;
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

  export class ListCustomResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomResourcesError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListProfileLinkedCustomResourcesRequest = {
    /** The name of the custom resource (with cus prefix, e.g., cusMyResource). */
    cusResourceName: string;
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

  export class ListProfileLinkedCustomResourcesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfileLinkedCustomResourcesError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
