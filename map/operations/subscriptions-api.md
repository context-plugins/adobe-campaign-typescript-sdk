<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubscriptionsApi — operations

Accessor: `client.subscriptionsApi` · Source: `src/resources/subscriptions-api.ts` · 2 operations · Request and error types: namespace `SubscriptionsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### subscribeProfile

- **Signature**: `subscribeProfile(request: SubscriptionsApi.SubscribeProfileRequest, options?: RequestOptions): ApiPromise<undefined, SubscriptionsApi.SubscribeProfileError>`
- **Wire**: `POST /profileAndServices/profile/{PKEY}/subscriptions`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `SubscriptionsApi.SubscribeProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionsApi.SubscribeProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `pkey` | `path` | `PKEY` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |
| `body` | `body` | — | `SubscriptionRequestAdobeCampaignStandardSubscriptionsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SubscriptionRequestAdobeCampaignStandardSubscriptionsApi` | `subscriptionRequestAdobeCampaignStandardSubscriptionsApiSchema` | `src/models/subscription-request-adobe-campaign-standard-subscriptions-api.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### unsubscribeProfile

- **Signature**: `unsubscribeProfile(request: SubscriptionsApi.UnsubscribeProfileRequest, options?: RequestOptions): ApiPromise<undefined, SubscriptionsApi.UnsubscribeProfileError>`
- **Wire**: `DELETE /profileAndServices/service/{servicePKEY}/subscriptions/{profilePKEY}`
- **Auth**: all of `bearerAuth`, `apiKeyAuth` — both are sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `SubscriptionsApi.UnsubscribeProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [401] `ErrorResponse` · `"errorResponse2"` [404] `ErrorResponse` · `"errorResponse3"` [500] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriptionsApi.UnsubscribeProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `servicePkey` | `path` | `servicePKEY` | `string` | yes |
| `profilePkey` | `path` | `profilePKEY` | `string` | yes |
| `xApiKey` | `header` | `X-Api-Key` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

