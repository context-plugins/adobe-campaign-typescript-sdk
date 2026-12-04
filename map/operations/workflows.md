<!-- Generated file — do not edit; regenerated with the SDK. -->

# Workflows — operations

Accessor: `client.workflows` · Source: `src/resources/workflows.ts` · 1 operation · Request and error types: namespace `Workflows`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### controlWorkflow

- **Signature**: `controlWorkflow(request: Workflows.ControlWorkflowRequest, options?: RequestOptions): ApiPromise<undefined, Workflows.ControlWorkflowError>`
- **Wire**: `POST /workflow/execution/{workflowID}/commands`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Workflows.ControlWorkflowError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflows.ControlWorkflowRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `workflowId` | `path` | `workflowID` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |
| `body` | `body` | — | `WorkflowCommand` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `WorkflowCommand` | `workflowCommandSchema` | `src/models/workflow-command.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

