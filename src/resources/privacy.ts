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
  privacyRequestResponseSchema,
  type PrivacyRequestResponse,
} from "../models/privacy-request-response.js";
import { privacyRequestSchema, type PrivacyRequest } from "../models/privacy-request.js";
import type { Servers } from "../servers.js";

/**
 * Create GDPR and CCPA privacy access and deletion requests for data subject compliance.
 */
export class Privacy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Create a Privacy Request
   *
   * @remarks
   * Creates a GDPR or CCPA privacy request for data access or deletion. Supports both access
   * requests (retrieve all data for a data subject) and delete requests (remove all data for a data
   * subject).
   *
   * @returns Privacy request created successfully.
   *
   * @throws {@link Privacy.CreatePrivacyRequestError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPrivacyRequest(
    request: Privacy.CreatePrivacyRequestRequest,
    options?: RequestOptions,
  ): ApiPromise<PrivacyRequestResponse, Privacy.CreatePrivacyRequestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/privacy/privacyTool"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: privacyRequestSchema },
      },
      {
        success: { kind: "json", schema: privacyRequestResponseSchema },
        errorFactory: Privacy.CreatePrivacyRequestError,
      },
      options,
    );
  }
}

export namespace Privacy {
  export type CreatePrivacyRequestRequest = {
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
    body: PrivacyRequest;
  };

  export class CreatePrivacyRequestError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePrivacyRequestError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
