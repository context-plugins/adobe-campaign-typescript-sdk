import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { allAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { resourceMetadataSchema, type ResourceMetadata } from "../models/resource-metadata.js";
import type { Servers } from "../servers.js";

/**
 * Discover resource schemas, fields, filters, and data policies for Campaign Standard resources.
 */
export class Metadata {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Get Resource Metadata
   *
   * @remarks
   * Retrieves metadata for a Campaign Standard resource, including field definitions, data types,
   * available filters, and data policies.
   *
   * @returns Resource metadata retrieved successfully.
   *
   * @throws {@link Metadata.GetResourceMetadataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getResourceMetadata(
    request: Metadata.GetResourceMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<ResourceMetadata, Metadata.GetResourceMetadataError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profileAndServices/resourceType/{resourceName}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "resourceName", value: request.resourceName, schema: s.string() }],
        query: [],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: resourceMetadataSchema },
        errorFactory: Metadata.GetResourceMetadataError,
      },
      options,
    );
  }
}

export namespace Metadata {
  export type GetResourceMetadataRequest = {
    /** The name of the resource to describe. */
    resourceName: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class GetResourceMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourceMetadataError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
