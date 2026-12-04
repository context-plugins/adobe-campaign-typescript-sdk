<!-- Generated file — do not edit; regenerated with the SDK. -->

# SessionManagement — operations

Accessor: `client.sessionManagement` · Source: `src/resources/session-management.ts` · 2 operations · Request and error types: namespace `SessionManagement`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `adobe-campaign`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### sessionLogon

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sessionLogon(request: SessionManagement.SessionLogonRequestParams, options?: RequestOptions): ApiPromise<undefined, SessionManagement.SessionLogonError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/xtk-session/Logon`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `SessionManagement.SessionLogonError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SessionManagement.SessionLogonRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionAdobeCampaignClassicSessionManagementApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionAdobeCampaignClassicSessionManagementApi` | `soapActionAdobeCampaignClassicSessionManagementApiSchema` | `src/models/soap-action-adobe-campaign-classic-session-management-api.ts` |

### sessionLogout

- **Server**: `defaultAdobeCampaignClassicDataManagementApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sessionLogout(request: SessionManagement.SessionLogoutRequest, options?: RequestOptions): ApiPromise<undefined, SessionManagement.SessionLogoutError>`
- **Wire**: `POST /nl/jsp/soaprouter.jsp/xtk-session/Logout`
- **Auth**: `sessionToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AdobeCampaignError` with `kind: "api"`, an instance of `SessionManagement.SessionLogoutError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SessionManagement.SessionLogoutRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `soapAction` | `header` | `SOAPAction` | `SoapActionSessionLogout` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SoapActionSessionLogout` | `soapActionSessionLogoutSchema` | `src/models/soap-action-session-logout.ts` |

