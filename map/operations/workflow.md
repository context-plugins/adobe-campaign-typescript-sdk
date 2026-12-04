<!-- Generated file — do not edit; regenerated with the SDK. -->

# Workflow — operations

Accessor: `client.workflow` · Source: `src/resources/workflow.ts` · 3 operations · Request and error types: namespace `Workflow`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### workflowPostEvent

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `workflowPostEvent(request: Workflow.WorkflowPostEventRequestParams, options?: RequestOptions): ApiPromise<undefined, Workflow.WorkflowPostEventError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/xtk-workflow/PostEvent`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Workflow.WorkflowPostEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflow.WorkflowPostEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionWorkflowPostEvent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionWorkflowPostEvent` | `soapActionWorkflowPostEventSchema` | `src/models/soap-action-workflow-post-event.ts` |

### workflowStart

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `workflowStart(request: Workflow.WorkflowStartRequest, options?: RequestOptions): ApiPromise<undefined, Workflow.WorkflowStartError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/xtk-workflow/Start`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Workflow.WorkflowStartError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflow.WorkflowStartRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionAdobeCampaignClassicWorkflowApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionAdobeCampaignClassicWorkflowApi` | `soapActionAdobeCampaignClassicWorkflowApiSchema` | `src/models/soap-action-adobe-campaign-classic-workflow-api.ts` |

### workflowStop

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `workflowStop(request: Workflow.WorkflowStopRequest, options?: RequestOptions): ApiPromise<undefined, Workflow.WorkflowStopError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/xtk-workflow/Stop`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Workflow.WorkflowStopError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Workflow.WorkflowStopRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionWorkflowStop` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionWorkflowStop` | `soapActionWorkflowStopSchema` | `src/models/soap-action-workflow-stop.ts` |

