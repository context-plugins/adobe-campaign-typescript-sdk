import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  soapActionSessionWriteCollectionSchema,
  type SoapActionSessionWriteCollection,
} from "../models/soap-action-session-write-collection.js";
import { soapActionSchema, type SoapAction } from "../models/soap-action.js";
import type { Servers } from "../servers.js";

/**
 * Write, update, and delete data records using the xtk:session#Write method. Supports insert,
 * insertOrUpdate, update, and delete operations via the _operation attribute.
 */
export class DataManagement {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Write Data Records
   *
   * @remarks
   * Writes data records to a Campaign schema. The _operation attribute on the entity element
   * controls the behavior: insert (create new), insertOrUpdate (create or update if exists), update
   * (modify existing), delete (remove record). SOAP Action: xtk:session#Write
   *
   * @returns Data written successfully.
   *
   * @throws {@link DataManagement.SessionWriteError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sessionWrite(
    request: DataManagement.SessionWriteRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataManagement.SessionWriteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/xtk-session/Write",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "SOAPAction", value: request.soapAction, schema: soapActionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataManagement.SessionWriteError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Write Multiple Data Records
   *
   * @remarks
   * Writes a collection of data records to a Campaign schema in a single call. Each entity element
   * in the collection can have its own _operation attribute. SOAP Action:
   * xtk:session#WriteCollection
   *
   * @returns Data collection written successfully.
   *
   * @throws {@link DataManagement.SessionWriteCollectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sessionWriteCollection(
    request: DataManagement.SessionWriteCollectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataManagement.SessionWriteCollectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/xtk-session/WriteCollection",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "SOAPAction", value: request.soapAction, schema: soapActionSessionWriteCollectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataManagement.SessionWriteCollectionError,
      },
      options,
    );
  }
}

export namespace DataManagement {
  export type SessionWriteRequest = {
    soapAction: SoapAction;
  };

  export class SessionWriteError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SessionWriteError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SessionWriteCollectionRequest = {
    soapAction: SoapActionSessionWriteCollection;
  };

  export class SessionWriteCollectionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SessionWriteCollectionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
