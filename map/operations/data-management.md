<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataManagement — operations

Accessor: `client.dataManagement` · Source: `src/resources/data-management.ts` · 2 operations · Request and error types: namespace `DataManagement`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### sessionWrite

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sessionWrite(request: DataManagement.SessionWriteRequest, options?: RequestOptions): ApiPromise<undefined, DataManagement.SessionWriteError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/xtk-session/Write`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `DataManagement.SessionWriteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataManagement.SessionWriteRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapAction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapAction` | `soapActionSchema` | `src/models/soap-action.ts` |

### sessionWriteCollection

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sessionWriteCollection(request: DataManagement.SessionWriteCollectionRequest, options?: RequestOptions): ApiPromise<undefined, DataManagement.SessionWriteCollectionError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/xtk-session/WriteCollection`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `DataManagement.SessionWriteCollectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataManagement.SessionWriteCollectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionSessionWriteCollection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionSessionWriteCollection` | `soapActionSessionWriteCollectionSchema` | `src/models/soap-action-session-write-collection.ts` |

