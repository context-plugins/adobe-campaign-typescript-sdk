<!-- Generated file — do not edit; regenerated with the SDK. -->

# Privacy — operations

Accessor: `client.privacy` · Source: `src/resources/privacy.ts` · 1 operation · Request and error types: namespace `Privacy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPrivacyRequest

- **Signature**: `createPrivacyRequest(request: Privacy.CreatePrivacyRequestRequest, options?: RequestOptions): ApiPromise<PrivacyRequestResponse, Privacy.CreatePrivacyRequestError>`
- **Wire**: `POST /privacy/privacyTool`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PrivacyRequestResponse`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Privacy.CreatePrivacyRequestError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Privacy.CreatePrivacyRequestRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |
| `body` | `body` | — | `PrivacyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `PrivacyRequest` | `privacyRequestSchema` | `src/models/privacy-request.ts` |
| `PrivacyRequestResponse` | `privacyRequestResponseSchema` | `src/models/privacy-request-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

