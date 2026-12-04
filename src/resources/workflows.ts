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
import { workflowCommandSchema, type WorkflowCommand } from "../models/workflow-command.js";
import type { Servers } from "../servers.js";

/**
 * Control workflow execution including starting, pausing, resuming, and stopping marketing
 * workflows.
 */
export class Workflows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Control a Workflow
   *
   * @remarks
   * Sends a control command to a workflow. Supported commands are start, pause, resume, and stop.
   * Commands are executed asynchronously.
   *
   * @returns Workflow command accepted successfully.
   *
   * @throws {@link Workflows.ControlWorkflowError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  controlWorkflow(
    request: Workflows.ControlWorkflowRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Workflows.ControlWorkflowError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/workflow/execution/{workflowID}/commands"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "workflowID", value: request.workflowId, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: workflowCommandSchema },
      },
      {
        success: { kind: "empty" },
        errorFactory: Workflows.ControlWorkflowError,
      },
      options,
    );
  }
}

export namespace Workflows {
  export type ControlWorkflowRequest = {
    /** The ID of the workflow to control. */
    workflowId: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
    body: WorkflowCommand;
  };

  export class ControlWorkflowError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ControlWorkflowError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
