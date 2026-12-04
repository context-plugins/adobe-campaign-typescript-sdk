<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProfileAndServices — operations

Accessor: `client.profileAndServices` · Source: `src/resources/profile-and-services.ts` · 5 operations · Request and error types: namespace `ProfileAndServices`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createService

- **Signature**: `createService(request: ProfileAndServices.CreateServiceRequest, options?: RequestOptions): ApiPromise<Service, ProfileAndServices.CreateServiceError>`
- **Wire**: `POST /profileAndServices/service`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Service`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `ProfileAndServices.CreateServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfileAndServices.CreateServiceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |
| `body` | `body` | — | `ServiceCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceCreate` | `serviceCreateSchema` | `src/models/service-create.ts` |
| `Service` | `serviceSchema` | `src/models/service.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteService

- **Signature**: `deleteService(request: ProfileAndServices.DeleteServiceRequest, options?: RequestOptions): ApiPromise<undefined, ProfileAndServices.DeleteServiceError>`
- **Wire**: `DELETE /profileAndServices/service/{PKEY}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `ProfileAndServices.DeleteServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfileAndServices.DeleteServiceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pkey` | `path` | `PKEY` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getService

- **Signature**: `getService(request: ProfileAndServices.GetServiceRequest, options?: RequestOptions): ApiPromise<Service, ProfileAndServices.GetServiceError>`
- **Wire**: `GET /profileAndServices/service/{PKEY}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Service`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `ProfileAndServices.GetServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfileAndServices.GetServiceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pkey` | `path` | `PKEY` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Service` | `serviceSchema` | `src/models/service.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listServices

- **Signature**: `listServices(request: ProfileAndServices.ListServicesRequest, options?: RequestOptions): ApiPromise<PaginatedServiceResponse, ProfileAndServices.ListServicesError>`
- **Wire**: `GET /profileAndServices/service`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedServiceResponse`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `ProfileAndServices.ListServicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfileAndServices.ListServicesRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `lineCount` | `query` | `_lineCount` | `number` | no | `25` |
| `lineStart` | `query` | `_lineStart` | `number` | no | — |
| `order` | `query` | `_order` | `string` | no | — |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedServiceResponse` | `paginatedServiceResponseSchema` | `src/models/paginated-service-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateService

- **Signature**: `updateService(request: ProfileAndServices.UpdateServiceRequest, options?: RequestOptions): ApiPromise<Service, ProfileAndServices.UpdateServiceError>`
- **Wire**: `PATCH /profileAndServices/service/{PKEY}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Service`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `ProfileAndServices.UpdateServiceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProfileAndServices.UpdateServiceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pkey` | `path` | `PKEY` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |
| `body` | `body` | — | `ServiceUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ServiceUpdate` | `serviceUpdateSchema` | `src/models/service-update.ts` |
| `Service` | `serviceSchema` | `src/models/service.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

