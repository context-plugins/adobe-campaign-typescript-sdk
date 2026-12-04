import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { allAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedOrgUnitResponseSchema,
  type PaginatedOrgUnitResponse,
} from "../models/paginated-org-unit-response.js";
import type { Servers } from "../servers.js";

/**
 * Retrieve organizational unit structures used for access control and data partitioning.
 */
export class OrganizationalUnits {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign List Organizational Units
   *
   * @remarks
   * Retrieves the list of organizational units used for access control and data partitioning.
   *
   * @returns Organizational units retrieved successfully.
   *
   * @throws {@link OrganizationalUnits.ListOrgUnitsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOrgUnits(
    request: OrganizationalUnits.ListOrgUnitsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedOrgUnitResponse, OrganizationalUnits.ListOrgUnitsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profileAndServicesExt/orgUnitBase"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [],
        query: [
          { name: "_lineCount", value: request.lineCount, schema: s.defaulted(s.int(), 25) },
          { name: "_lineStart", value: request.lineStart, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedOrgUnitResponseSchema },
        errorFactory: OrganizationalUnits.ListOrgUnitsError,
      },
      options,
    );
  }
}

export namespace OrganizationalUnits {
  export type ListOrgUnitsRequest = {
    /** Number of records to return per page. Default is 25. @default 25 */
    lineCount?: number;
    /** Pagination offset from the next node in previous response. */
    lineStart?: number;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class ListOrgUnitsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOrgUnitsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
