<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomResources — operations

Accessor: `client.customResources` · Source: `src/resources/custom-resources.ts` · 2 operations · Request and error types: namespace `CustomResources`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listCustomResources

- **Signature**: `listCustomResources(request: CustomResources.ListCustomResourcesRequest, options?: RequestOptions): ApiPromise<PaginatedResponse, CustomResources.ListCustomResourcesError>`
- **Wire**: `GET /customResources/{cusResourceName}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedResponse`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `CustomResources.ListCustomResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomResources.ListCustomResourcesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `cusResourceName` | `path` | — | `string` | yes | — |
| `lineCount` | `query` | `_lineCount` | `number` | no | `25` |
| `lineStart` | `query` | `_lineStart` | `number` | no | — |
| `order` | `query` | `_order` | `string` | no | — |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedResponse` | `paginatedResponseSchema` | `src/models/paginated-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listProfileLinkedCustomResources

- **Signature**: `listProfileLinkedCustomResources(request: CustomResources.ListProfileLinkedCustomResourcesRequest, options?: RequestOptions): ApiPromise<PaginatedResponse, CustomResources.ListProfileLinkedCustomResourcesError>`
- **Wire**: `GET /profileAndServicesExt/{cusResourceName}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedResponse`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `CustomResources.ListProfileLinkedCustomResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomResources.ListProfileLinkedCustomResourcesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `cusResourceName` | `path` | — | `string` | yes | — |
| `lineCount` | `query` | `_lineCount` | `number` | no | `25` |
| `lineStart` | `query` | `_lineStart` | `number` | no | — |
| `order` | `query` | `_order` | `string` | no | — |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedResponse` | `paginatedResponseSchema` | `src/models/paginated-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

