<!-- Generated file — do not edit; regenerated with the SDK. -->

# RealTimeEvents — operations

Accessor: `client.realTimeEvents` · Source: `src/resources/real-time-events.ts` · 2 operations · Request and error types: namespace `RealTimeEvents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### pushEvent

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `pushEvent(request: RealTimeEvents.PushEventRequestParams, options?: RequestOptions): ApiPromise<undefined, RealTimeEvents.PushEventError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/nms-rtEvent/PushEvent`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `RealTimeEvents.PushEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RealTimeEvents.PushEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionAdobeCampaignClassicRealTimeEventsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionAdobeCampaignClassicRealTimeEventsApi` | `soapActionAdobeCampaignClassicRealTimeEventsApiSchema` | `src/models/soap-action-adobe-campaign-classic-real-time-events-api.ts` |

### pushEvents

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `pushEvents(request: RealTimeEvents.PushEventsRequestParams, options?: RequestOptions): ApiPromise<undefined, RealTimeEvents.PushEventsError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/nms-batchEvent/PushEvents`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `RealTimeEvents.PushEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RealTimeEvents.PushEventsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionPushEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionPushEvents` | `soapActionPushEventsSchema` | `src/models/soap-action-push-events.ts` |

