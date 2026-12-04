import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  soapActionAdobeCampaignClassicQueryDefinitionApiSchema,
  type SoapActionAdobeCampaignClassicQueryDefinitionApi,
} from "../models/soap-action-adobe-campaign-classic-query-definition-api.js";
import type { Servers } from "../servers.js";

/**
 * Execute queries against Campaign schemas using the xtk:queryDef interface. Supports get,
 * getIfExists, select, and count operations with XPath field expressions, WHERE conditions, and
 * pagination.
 */
export class QueryDefinitionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Execute a Query
   *
   * @remarks
   * Executes a query against a Campaign schema using the xtk:queryDef interface. Supports
   * operations: get (single record, error if missing), getIfExists (single record, null if
   * missing), select (multiple records with pagination), and count (record count). Uses XPath
   * expressions for field selection and WHERE conditions. SOAP Action: xtk:queryDef#ExecuteQuery
   *
   * @returns Query executed successfully.
   *
   * @throws {@link QueryDefinitionApi.ExecuteQueryError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  executeQuery(
    request: QueryDefinitionApi.ExecuteQueryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, QueryDefinitionApi.ExecuteQueryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/xtk-queryDef/ExecuteQuery",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "SOAPAction",
            value: request.soapAction,
            schema: soapActionAdobeCampaignClassicQueryDefinitionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: QueryDefinitionApi.ExecuteQueryError,
      },
      options,
    );
  }
}

export namespace QueryDefinitionApi {
  export type ExecuteQueryRequest = {
    soapAction: SoapActionAdobeCampaignClassicQueryDefinitionApi;
  };

  export class ExecuteQueryError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteQueryError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
