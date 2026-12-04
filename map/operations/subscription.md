<!-- Generated file — do not edit; regenerated with the SDK. -->

# Subscription — operations

Accessor: `client.subscription` · Source: `src/resources/subscription.ts` · 2 operations · Request and error types: namespace `Subscription`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### subscribe

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `subscribe(request: Subscription.SubscribeRequest, options?: RequestOptions): ApiPromise<undefined, Subscription.SubscribeError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/nms-subscription/Subscribe`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Subscription.SubscribeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscription.SubscribeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionAdobeCampaignClassicSubscriptionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionAdobeCampaignClassicSubscriptionApi` | `soapActionAdobeCampaignClassicSubscriptionApiSchema` | `src/models/soap-action-adobe-campaign-classic-subscription-api.ts` |

### unsubscribe

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `unsubscribe(request: Subscription.UnsubscribeRequest, options?: RequestOptions): ApiPromise<undefined, Subscription.UnsubscribeError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/nms-subscription/Unsubscribe`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Subscription.UnsubscribeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscription.UnsubscribeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionUnsubscribe` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionUnsubscribe` | `soapActionUnsubscribeSchema` | `src/models/soap-action-unsubscribe.ts` |

