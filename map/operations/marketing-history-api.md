<!-- Generated file — do not edit; regenerated with the SDK. -->

# MarketingHistoryApi — operations

Accessor: `client.marketingHistoryApi` · Source: `src/resources/marketing-history-api.ts` · 1 operation · Request and error types: namespace `MarketingHistoryApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getMarketingHistory

- **Signature**: `getMarketingHistory(request: MarketingHistoryApi.GetMarketingHistoryRequest, options?: RequestOptions): ApiPromise<MarketingHistory, MarketingHistoryApi.GetMarketingHistoryError>`
- **Wire**: `GET /profileAndServices/history/{PKEY}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MarketingHistory`
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `MarketingHistoryApi.GetMarketingHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MarketingHistoryApi.GetMarketingHistoryRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pkey` | `path` | `PKEY` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `MarketingHistory` | `marketingHistorySchema` | `src/models/marketing-history.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

