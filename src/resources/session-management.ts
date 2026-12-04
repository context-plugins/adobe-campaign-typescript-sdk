import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  soapActionAdobeCampaignClassicSessionManagementApiSchema,
  type SoapActionAdobeCampaignClassicSessionManagementApi,
} from "../models/soap-action-adobe-campaign-classic-session-management-api.js";
import {
  soapActionSessionLogoutSchema,
  type SoapActionSessionLogout,
} from "../models/soap-action-session-logout.js";
import type { Servers } from "../servers.js";

/**
 * Authenticate and manage server sessions. Logon returns session and security tokens required for
 * all subsequent API calls.
 */
export class SessionManagement {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Authenticate and Create a Session
   *
   * @remarks
   * Authenticates with username and password credentials and returns session and security tokens.
   * These tokens must be passed as cookie (__sessiontoken) and header (X-Security-Token) on all
   * subsequent requests. SOAP Action: xtk:session#Logon
   *
   * @returns Authentication successful. Returns session and security tokens.
   *
   * @throws {@link SessionManagement.SessionLogonError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sessionLogon(
    request: SessionManagement.SessionLogonRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SessionManagement.SessionLogonError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/xtk-session/Logon",
        ),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "SOAPAction",
            value: request.soapAction,
            schema: soapActionAdobeCampaignClassicSessionManagementApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SessionManagement.SessionLogonError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Terminate a Session
   *
   * @remarks
   * Invalidates the current session and security tokens. SOAP Action: xtk:session#Logout
   *
   * @returns Session terminated successfully.
   *
   * @throws {@link SessionManagement.SessionLogoutError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sessionLogout(
    request: SessionManagement.SessionLogoutRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SessionManagement.SessionLogoutError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/xtk-session/Logout",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "SOAPAction", value: request.soapAction, schema: soapActionSessionLogoutSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SessionManagement.SessionLogoutError,
      },
      options,
    );
  }
}

export namespace SessionManagement {
  export type SessionLogonRequestParams = {
    soapAction: SoapActionAdobeCampaignClassicSessionManagementApi;
  };

  export class SessionLogonError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SessionLogonError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SessionLogoutRequest = {
    soapAction: SoapActionSessionLogout;
  };

  export class SessionLogoutError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SessionLogoutError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
