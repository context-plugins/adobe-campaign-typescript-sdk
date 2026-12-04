<!-- Generated file — do not edit; regenerated with the SDK. -->

# Delivery — operations

Accessor: `client.delivery` · Source: `src/resources/delivery.ts` · 2 operations · Request and error types: namespace `Delivery`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deliveryPrepareAndStart

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deliveryPrepareAndStart(request: Delivery.DeliveryPrepareAndStartRequest, options?: RequestOptions): ApiPromise<undefined, Delivery.DeliveryPrepareAndStartError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/nms-delivery/PrepareAndStart`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Delivery.DeliveryPrepareAndStartError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Delivery.DeliveryPrepareAndStartRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionAdobeCampaignClassicDeliveryApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionAdobeCampaignClassicDeliveryApi` | `soapActionAdobeCampaignClassicDeliveryApiSchema` | `src/models/soap-action-adobe-campaign-classic-delivery-api.ts` |

### submitDelivery

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `submitDelivery(request: Delivery.SubmitDeliveryRequest, options?: RequestOptions): ApiPromise<undefined, Delivery.SubmitDeliveryError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/nms-delivery/SubmitDelivery`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `Delivery.SubmitDeliveryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Delivery.SubmitDeliveryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionSubmitDelivery` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionSubmitDelivery` | `soapActionSubmitDeliverySchema` | `src/models/soap-action-submit-delivery.ts` |

