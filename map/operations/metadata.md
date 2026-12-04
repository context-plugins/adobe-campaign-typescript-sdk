<!-- Generated file — do not edit; regenerated with the SDK. -->

# Metadata — operations

Accessor: `client.metadata` · Source: `src/resources/metadata.ts` · 1 operation · Request and error types: namespace `Metadata`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getResourceMetadata

- **Signature**: `getResourceMetadata(request: Metadata.GetResourceMetadataRequest, options?: RequestOptions): ApiPromise<ResourceMetadata, Metadata.GetResourceMetadataError>`
- **Wire**: `GET /profileAndServices/resourceType/{resourceName}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ResourceMetadata`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Metadata.GetResourceMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Metadata.GetResourceMetadataRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceName` | `path` | — | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceMetadata` | `resourceMetadataSchema` | `src/models/resource-metadata.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

