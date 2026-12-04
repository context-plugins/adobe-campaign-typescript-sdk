import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { allAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { marketingHistoryInternalSchema, type MarketingHistory } from "../models/marketing-history.js";
import type { Servers } from "../servers.js";

/**
 * Retrieve marketing event history for profiles including delivery logs and mirror page links.
 */
export class MarketingHistoryApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Get Marketing History for a Profile
   *
   * @remarks
   * Retrieves the marketing event history for a specific profile, including delivery logs and
   * mirror page links.
   *
   * @returns Marketing history retrieved successfully.
   *
   * @throws {@link MarketingHistoryApi.GetMarketingHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMarketingHistory(
    request: MarketingHistoryApi.GetMarketingHistoryRequest,
    options?: RequestOptions,
  ): ApiPromise<MarketingHistory, MarketingHistoryApi.GetMarketingHistoryError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profileAndServices/history/{PKEY}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "PKEY", value: request.pkey, schema: s.string() }],
        query: [],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: marketingHistoryInternalSchema },
        errorFactory: MarketingHistoryApi.GetMarketingHistoryError,
      },
      options,
    );
  }
}

export namespace MarketingHistoryApi {
  export type GetMarketingHistoryRequest = {
    /** The unique PKEY identifier of the resource. */
    pkey: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class GetMarketingHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMarketingHistoryError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
