import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  soapActionAdobeCampaignClassicWorkflowApiSchema,
  type SoapActionAdobeCampaignClassicWorkflowApi,
} from "../models/soap-action-adobe-campaign-classic-workflow-api.js";
import {
  soapActionWorkflowPostEventSchema,
  type SoapActionWorkflowPostEvent,
} from "../models/soap-action-workflow-post-event.js";
import {
  soapActionWorkflowStopSchema,
  type SoapActionWorkflowStop,
} from "../models/soap-action-workflow-stop.js";
import type { Servers } from "../servers.js";

/**
 * Start, stop, and signal workflows. PostEvent sends asynchronous signals to trigger workflow
 * transitions.
 */
export class Workflow {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Post an Event Signal to a Workflow
   *
   * @remarks
   * Sends an asynchronous signal event to a workflow, triggering a transition from an external
   * signal activity. Can include parameters passed as XML variables. SOAP Action:
   * xtk:workflow#PostEvent
   *
   * @returns Event signal posted to workflow.
   *
   * @throws {@link Workflow.WorkflowPostEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  workflowPostEvent(
    request: Workflow.WorkflowPostEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Workflow.WorkflowPostEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/xtk-workflow/PostEvent",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "SOAPAction", value: request.soapAction, schema: soapActionWorkflowPostEventSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Workflow.WorkflowPostEventError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Start a Workflow
   *
   * @remarks
   * Starts a workflow by its internal ID. The workflow must be in a stopped state. SOAP Action:
   * xtk:workflow#Start
   *
   * @returns Workflow started successfully.
   *
   * @throws {@link Workflow.WorkflowStartError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  workflowStart(
    request: Workflow.WorkflowStartRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Workflow.WorkflowStartError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/xtk-workflow/Start",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "SOAPAction",
            value: request.soapAction,
            schema: soapActionAdobeCampaignClassicWorkflowApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Workflow.WorkflowStartError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Stop a Workflow
   *
   * @remarks
   * Stops a running workflow by its internal ID. SOAP Action: xtk:workflow#Stop
   *
   * @returns Workflow stopped successfully.
   *
   * @throws {@link Workflow.WorkflowStopError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  workflowStop(
    request: Workflow.WorkflowStopRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Workflow.WorkflowStopError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAdobeCampaignClassicDataManagementApi(
          "/nl/jsp/soaprouter.jsp/xtk-workflow/Stop",
        ),
        auth: this.#auth.sessionToken,
        pathParams: [],
        query: [],
        headers: [
          { name: "SOAPAction", value: request.soapAction, schema: soapActionWorkflowStopSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Workflow.WorkflowStopError,
      },
      options,
    );
  }
}

export namespace Workflow {
  export type WorkflowPostEventRequestParams = {
    soapAction: SoapActionWorkflowPostEvent;
  };

  export class WorkflowPostEventError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<WorkflowPostEventError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type WorkflowStartRequest = {
    soapAction: SoapActionAdobeCampaignClassicWorkflowApi;
  };

  export class WorkflowStartError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<WorkflowStartError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type WorkflowStopRequest = {
    soapAction: SoapActionWorkflowStop;
  };

  export class WorkflowStopError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<WorkflowStopError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
