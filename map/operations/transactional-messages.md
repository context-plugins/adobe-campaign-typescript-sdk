<!-- Generated file — do not edit; regenerated with the SDK. -->

# TransactionalMessages — operations

Accessor: `client.transactionalMessages` · Source: `src/resources/transactional-messages.ts` · 2 operations · Request and error types: namespace `TransactionalMessages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getTransactionalEventStatus

- **Signature**: `getTransactionalEventStatus(request: TransactionalMessages.GetTransactionalEventStatusRequest, options?: RequestOptions): ApiPromise<TransactionalEventStatus, TransactionalMessages.GetTransactionalEventStatusError>`
- **Wire**: `GET /{transactionalAPI}/{eventID}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `TransactionalEventStatus`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `TransactionalMessages.GetTransactionalEventStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransactionalMessages.GetTransactionalEventStatusRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `transactionalApi` | `path` | `transactionalAPI` | `string` | yes |
| `eventId` | `path` | `eventID` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TransactionalEventStatus` | `transactionalEventStatusSchema` | `src/models/transactional-event-status.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### triggerTransactionalEvent

- **Signature**: `triggerTransactionalEvent(request: TransactionalMessages.TriggerTransactionalEventRequest, options?: RequestOptions): ApiPromise<TransactionalEventResponse, TransactionalMessages.TriggerTransactionalEventError>`
- **Wire**: `POST /{transactionalAPI}/{eventID}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `TransactionalEventResponse`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `TransactionalMessages.TriggerTransactionalEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TransactionalMessages.TriggerTransactionalEventRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `transactionalApi` | `path` | `transactionalAPI` | `string` | yes |
| `eventId` | `path` | `eventID` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |
| `body` | `body` | — | `TransactionalEvent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TransactionalEvent` | `transactionalEventSchema` | `src/models/transactional-event.ts` |
| `TransactionalEventResponse` | `transactionalEventResponseSchema` | `src/models/transactional-event-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

