<!-- Generated file — do not edit; regenerated with the SDK. -->

# Profiles — operations

Accessor: `client.profiles` · Source: `src/resources/profiles.ts` · 5 operations · Request and error types: namespace `Profiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProfile

- **Signature**: `createProfile(request: Profiles.CreateProfileRequest, options?: RequestOptions): ApiPromise<Profile, Profiles.CreateProfileError>`
- **Wire**: `POST /profileAndServices/profile`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Profile`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Profiles.CreateProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.CreateProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |
| `body` | `body` | — | `ProfileCreate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileCreate` | `profileCreateSchema` | `src/models/profile-create.ts` |
| `Profile` | `profileSchema` | `src/models/profile.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### deleteProfile

- **Signature**: `deleteProfile(request: Profiles.DeleteProfileRequest, options?: RequestOptions): ApiPromise<undefined, Profiles.DeleteProfileError>`
- **Wire**: `DELETE /profileAndServices/profile/{PKEY}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Profiles.DeleteProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.DeleteProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pkey` | `path` | `PKEY` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getProfile

- **Signature**: `getProfile(request: Profiles.GetProfileRequest, options?: RequestOptions): ApiPromise<Profile, Profiles.GetProfileError>`
- **Wire**: `GET /profileAndServices/profile/{PKEY}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Profile`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Profiles.GetProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.GetProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pkey` | `path` | `PKEY` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Profile` | `profileSchema` | `src/models/profile.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listProfiles

- **Signature**: `listProfiles(request: Profiles.ListProfilesRequest, options?: RequestOptions): ApiPromise<PaginatedProfileResponse, Profiles.ListProfilesError>`
- **Wire**: `GET /profileAndServices/profile`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedProfileResponse`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Profiles.ListProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [403] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.ListProfilesRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `lineCount` | `query` | `_lineCount` | `number` | no | `25` |
| `lineStart` | `query` | `_lineStart` | `number` | no | — |
| `order` | `query` | `_order` | `string` | no | — |
| `forcePagination` | `query` | `_forcePagination` | `boolean` | no | `false` |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedProfileResponse` | `paginatedProfileResponseSchema` | `src/models/paginated-profile-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### updateProfile

- **Signature**: `updateProfile(request: Profiles.UpdateProfileRequest, options?: RequestOptions): ApiPromise<Profile, Profiles.UpdateProfileError>`
- **Wire**: `PATCH /profileAndServices/profile/{PKEY}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Profile`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Profiles.UpdateProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.UpdateProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pkey` | `path` | `PKEY` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |
| `body` | `body` | — | `ProfileUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileUpdate` | `profileUpdateSchema` | `src/models/profile-update.ts` |
| `Profile` | `profileSchema` | `src/models/profile.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

