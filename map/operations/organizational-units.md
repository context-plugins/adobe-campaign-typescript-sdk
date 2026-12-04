<!-- Generated file — do not edit; regenerated with the SDK. -->

# OrganizationalUnits — operations

Accessor: `client.organizationalUnits` · Source: `src/resources/organizational-units.ts` · 1 operation · Request and error types: namespace `OrganizationalUnits`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listOrgUnits

- **Signature**: `listOrgUnits(request: OrganizationalUnits.ListOrgUnitsRequest, options?: RequestOptions): ApiPromise<PaginatedOrgUnitResponse, OrganizationalUnits.ListOrgUnitsError>`
- **Wire**: `GET /profileAndServicesExt/orgUnitBase`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedOrgUnitResponse`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `OrganizationalUnits.ListOrgUnitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationalUnits.ListOrgUnitsRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `lineCount` | `query` | `_lineCount` | `number` | no | `25` |
| `lineStart` | `query` | `_lineStart` | `number` | no | — |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedOrgUnitResponse` | `paginatedOrgUnitResponseSchema` | `src/models/paginated-org-unit-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

