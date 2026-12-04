<!-- Generated file — do not edit; regenerated with the SDK. -->

# QueryDefinitionApi — operations

Accessor: `client.queryDefinitionApi` · Source: `src/resources/query-definition-api.ts` · 1 operation · Request and error types: namespace `QueryDefinitionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### executeQuery

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `executeQuery(request: QueryDefinitionApi.ExecuteQueryRequest, options?: RequestOptions): ApiPromise<undefined, QueryDefinitionApi.ExecuteQueryError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/xtk-queryDef/ExecuteQuery`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `QueryDefinitionApi.ExecuteQueryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `QueryDefinitionApi.ExecuteQueryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionAdobeCampaignClassicQueryDefinitionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionAdobeCampaignClassicQueryDefinitionApi` | `soapActionAdobeCampaignClassicQueryDefinitionApiSchema` | `src/models/soap-action-adobe-campaign-classic-query-definition-api.ts` |

