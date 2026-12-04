# Reference

> Source: [AdobeCampaignClient](src/client.ts)

## CustomResources

> Source: [CustomResources](src/resources/custom-resources.ts)

<details>
<summary><code>listCustomResources(request: CustomResources.ListCustomResourcesRequest, options?: RequestOptions): ApiPromise&lt;PaginatedResponse, CustomResources.ListCustomResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves records from a standalone custom resource not linked to profiles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customResources.listCustomResources({
    cusResourceName: "Example Campaign",
    xApiKey: "some example string",
  });
  // TODO: Handle 'response' of type PaginatedResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomResources.ListCustomResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customResources
  .listCustomResources({ cusResourceName: "Example Campaign", xApiKey: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cusResourceName</code> | <code>string</code> | The name of the custom resource. |
| <code>lineCount?</code> | <code>number</code> | Number of records to return per page. Default is 25.<br>**Default**: 25 |
| <code>lineStart?</code> | <code>number</code> | Pagination offset from the next node in previous response. |
| <code>order?</code> | <code>string</code> | Sort order. Use field name for ascending, append %20desc for descending (e.g., email%20desc). |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customResources.listCustomResources(request)`

- **OnSuccess**: <code>[PaginatedResponse](src/models/paginated-response.ts)</code>
- **OnError**: throws <code>[CustomResources.ListCustomResourcesError](src/resources/custom-resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customResources.listCustomResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedResponse, CustomResources.ListCustomResourcesError&gt;</code>, with `result.value` of type <code>[PaginatedResponse](src/models/paginated-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProfileLinkedCustomResources(request: CustomResources.ListProfileLinkedCustomResourcesRequest, options?: RequestOptions): ApiPromise&lt;PaginatedResponse, CustomResources.ListProfileLinkedCustomResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves records from a profile-linked custom resource. Custom resources are defined with the cus prefix in Campaign Standard.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customResources.listProfileLinkedCustomResources({
    cusResourceName: "Example Campaign",
    xApiKey: "some example string",
  });
  // TODO: Handle 'response' of type PaginatedResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomResources.ListProfileLinkedCustomResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customResources
  .listProfileLinkedCustomResources({ cusResourceName: "Example Campaign", xApiKey: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cusResourceName</code> | <code>string</code> | The name of the custom resource (with cus prefix, e.g., cusMyResource). |
| <code>lineCount?</code> | <code>number</code> | Number of records to return per page. Default is 25.<br>**Default**: 25 |
| <code>lineStart?</code> | <code>number</code> | Pagination offset from the next node in previous response. |
| <code>order?</code> | <code>string</code> | Sort order. Use field name for ascending, append %20desc for descending (e.g., email%20desc). |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customResources.listProfileLinkedCustomResources(request)`

- **OnSuccess**: <code>[PaginatedResponse](src/models/paginated-response.ts)</code>
- **OnError**: throws <code>[CustomResources.ListProfileLinkedCustomResourcesError](src/resources/custom-resources.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customResources.listProfileLinkedCustomResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedResponse, CustomResources.ListProfileLinkedCustomResourcesError&gt;</code>, with `result.value` of type <code>[PaginatedResponse](src/models/paginated-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataManagement

> Source: [DataManagement](src/resources/data-management.ts)

<details>
<summary><code>sessionWrite(request: DataManagement.SessionWriteRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataManagement.SessionWriteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Writes data records to a Campaign schema. The _operation attribute on the entity element controls the behavior: insert (create new), insertOrUpdate (create or update if exists), update (modify existing), delete (remove record). SOAP Action: xtk:session#Write

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataManagement.sessionWrite({ soapAction: SoapAction.XtkSessionWrite });
} catch (err) {
  // TODO: Handle 'err' of type DataManagement.SessionWriteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataManagement
  .sessionWrite({ soapAction: SoapAction.XtkSessionWrite })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapAction](src/models/soap-action.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataManagement.sessionWrite(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataManagement.SessionWriteError](src/resources/data-management.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataManagement.sessionWrite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataManagement.SessionWriteError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sessionWriteCollection(request: DataManagement.SessionWriteCollectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataManagement.SessionWriteCollectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Writes a collection of data records to a Campaign schema in a single call. Each entity element in the collection can have its own _operation attribute. SOAP Action: xtk:session#WriteCollection

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataManagement.sessionWriteCollection({
    soapAction: SoapActionSessionWriteCollection.XtkSessionWriteCollection,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataManagement.SessionWriteCollectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataManagement
  .sessionWriteCollection({ soapAction: SoapActionSessionWriteCollection.XtkSessionWriteCollection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionSessionWriteCollection](src/models/soap-action-session-write-collection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataManagement.sessionWriteCollection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataManagement.SessionWriteCollectionError](src/resources/data-management.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataManagement.sessionWriteCollection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataManagement.SessionWriteCollectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Delivery

> Source: [Delivery](src/resources/delivery.ts)

<details>
<summary><code>deliveryPrepareAndStart(request: Delivery.DeliveryPrepareAndStartRequest, options?: RequestOptions): ApiPromise&lt;undefined, Delivery.DeliveryPrepareAndStartError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Prepares and immediately starts sending a delivery. Combines the preparation (target calculation, personalization) and sending steps. SOAP Action: nms:delivery#PrepareAndStart

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.delivery.deliveryPrepareAndStart({
    soapAction: SoapActionAdobeCampaignClassicDeliveryApi.NmsDeliveryPrepareAndStart,
  });
} catch (err) {
  // TODO: Handle 'err' of type Delivery.DeliveryPrepareAndStartError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delivery
  .deliveryPrepareAndStart({
    soapAction: SoapActionAdobeCampaignClassicDeliveryApi.NmsDeliveryPrepareAndStart,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionAdobeCampaignClassicDeliveryApi](src/models/soap-action-adobe-campaign-classic-delivery-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delivery.deliveryPrepareAndStart(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Delivery.DeliveryPrepareAndStartError](src/resources/delivery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delivery.deliveryPrepareAndStart(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Delivery.DeliveryPrepareAndStartError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>submitDelivery(request: Delivery.SubmitDeliveryRequest, options?: RequestOptions): ApiPromise&lt;undefined, Delivery.SubmitDeliveryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a delivery for processing. The delivery must be in a valid state for submission. SOAP Action: nms:delivery#SubmitDelivery

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.delivery.submitDelivery({ soapAction: SoapActionSubmitDelivery.NmsDeliverySubmitDelivery });
} catch (err) {
  // TODO: Handle 'err' of type Delivery.SubmitDeliveryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delivery
  .submitDelivery({ soapAction: SoapActionSubmitDelivery.NmsDeliverySubmitDelivery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionSubmitDelivery](src/models/soap-action-submit-delivery.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delivery.submitDelivery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Delivery.SubmitDeliveryError](src/resources/delivery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delivery.submitDelivery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Delivery.SubmitDeliveryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MarketingHistoryApi

> Source: [MarketingHistoryApi](src/resources/marketing-history-api.ts)

<details>
<summary><code>getMarketingHistory(request: MarketingHistoryApi.GetMarketingHistoryRequest, options?: RequestOptions): ApiPromise&lt;MarketingHistory, MarketingHistoryApi.GetMarketingHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the marketing event history for a specific profile, including delivery logs and mirror page links.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.marketingHistoryApi.getMarketingHistory({
    pkey: "some example string",
    xApiKey: "some example string",
  });
  // TODO: Handle 'response' of type MarketingHistory
} catch (err) {
  // TODO: Handle 'err' of type MarketingHistoryApi.GetMarketingHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.marketingHistoryApi
  .getMarketingHistory({ pkey: "some example string", xApiKey: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MarketingHistory
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pkey</code> | <code>string</code> | The unique PKEY identifier of the resource. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.marketingHistoryApi.getMarketingHistory(request)`

- **OnSuccess**: <code>[MarketingHistory](src/models/marketing-history.ts)</code>
- **OnError**: throws <code>[MarketingHistoryApi.GetMarketingHistoryError](src/resources/marketing-history-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.marketingHistoryApi.getMarketingHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MarketingHistory, MarketingHistoryApi.GetMarketingHistoryError&gt;</code>, with `result.value` of type <code>[MarketingHistory](src/models/marketing-history.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Metadata

> Source: [Metadata](src/resources/metadata.ts)

<details>
<summary><code>getResourceMetadata(request: Metadata.GetResourceMetadataRequest, options?: RequestOptions): ApiPromise&lt;ResourceMetadata, Metadata.GetResourceMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves metadata for a Campaign Standard resource, including field definitions, data types, available filters, and data policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.metadata.getResourceMetadata({
    resourceName: "Example Campaign",
    xApiKey: "some example string",
  });
  // TODO: Handle 'response' of type ResourceMetadata
} catch (err) {
  // TODO: Handle 'err' of type Metadata.GetResourceMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadata
  .getResourceMetadata({ resourceName: "Example Campaign", xApiKey: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResourceMetadata
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceName</code> | <code>string</code> | The name of the resource to describe. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadata.getResourceMetadata(request)`

- **OnSuccess**: <code>[ResourceMetadata](src/models/resource-metadata.ts)</code>
- **OnError**: throws <code>[Metadata.GetResourceMetadataError](src/resources/metadata.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadata.getResourceMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResourceMetadata, Metadata.GetResourceMetadataError&gt;</code>, with `result.value` of type <code>[ResourceMetadata](src/models/resource-metadata.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## OrganizationalUnits

> Source: [OrganizationalUnits](src/resources/organizational-units.ts)

<details>
<summary><code>listOrgUnits(request: OrganizationalUnits.ListOrgUnitsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedOrgUnitResponse, OrganizationalUnits.ListOrgUnitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the list of organizational units used for access control and data partitioning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.organizationalUnits.listOrgUnits({ xApiKey: "some example string" });
  // TODO: Handle 'response' of type PaginatedOrgUnitResponse
} catch (err) {
  // TODO: Handle 'err' of type OrganizationalUnits.ListOrgUnitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.organizationalUnits
  .listOrgUnits({ xApiKey: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedOrgUnitResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>lineCount?</code> | <code>number</code> | Number of records to return per page. Default is 25.<br>**Default**: 25 |
| <code>lineStart?</code> | <code>number</code> | Pagination offset from the next node in previous response. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.organizationalUnits.listOrgUnits(request)`

- **OnSuccess**: <code>[PaginatedOrgUnitResponse](src/models/paginated-org-unit-response.ts)</code>
- **OnError**: throws <code>[OrganizationalUnits.ListOrgUnitsError](src/resources/organizational-units.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.organizationalUnits.listOrgUnits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedOrgUnitResponse, OrganizationalUnits.ListOrgUnitsError&gt;</code>, with `result.value` of type <code>[PaginatedOrgUnitResponse](src/models/paginated-org-unit-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Privacy

> Source: [Privacy](src/resources/privacy.ts)

<details>
<summary><code>createPrivacyRequest(request: Privacy.CreatePrivacyRequestRequest, options?: RequestOptions): ApiPromise&lt;PrivacyRequestResponse, Privacy.CreatePrivacyRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a GDPR or CCPA privacy request for data access or deletion. Supports both access requests (retrieve all data for a data subject) and delete requests (remove all data for a data subject).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.privacy.createPrivacyRequest({
    xApiKey: "some example string",
    body: {
      name: "some example string",
      namespaceName: "some example string",
      reconciliationValue: "some example string",
      regulation: Regulation.Gdpr,
      type: Type.Access,
    },
  });
  // TODO: Handle 'response' of type PrivacyRequestResponse
} catch (err) {
  // TODO: Handle 'err' of type Privacy.CreatePrivacyRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.privacy
  .createPrivacyRequest({
    xApiKey: "some example string",
    body: {
      name: "some example string",
      namespaceName: "some example string",
      reconciliationValue: "some example string",
      regulation: Regulation.Gdpr,
      type: Type.Access,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PrivacyRequestResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |
| <code>body</code> | <code>[PrivacyRequest](src/models/privacy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.privacy.createPrivacyRequest(request)`

- **OnSuccess**: <code>[PrivacyRequestResponse](src/models/privacy-request-response.ts)</code>
- **OnError**: throws <code>[Privacy.CreatePrivacyRequestError](src/resources/privacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.privacy.createPrivacyRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PrivacyRequestResponse, Privacy.CreatePrivacyRequestError&gt;</code>, with `result.value` of type <code>[PrivacyRequestResponse](src/models/privacy-request-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProfileAndServices

> Source: [ProfileAndServices](src/resources/profile-and-services.ts)

<details>
<summary><code>createService(request: ProfileAndServices.CreateServiceRequest, options?: RequestOptions): ApiPromise&lt;Service, ProfileAndServices.CreateServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new subscription service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profileAndServices.createService({
    xApiKey: "some example string",
    body: { label: "some example string" },
  });
  // TODO: Handle 'response' of type Service
} catch (err) {
  // TODO: Handle 'err' of type ProfileAndServices.CreateServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profileAndServices
  .createService({ xApiKey: "some example string", body: { label: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Service
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |
| <code>body</code> | <code>[ServiceCreate](src/models/service-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profileAndServices.createService(request)`

- **OnSuccess**: <code>[Service](src/models/service.ts)</code>
- **OnError**: throws <code>[ProfileAndServices.CreateServiceError](src/resources/profile-and-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profileAndServices.createService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Service, ProfileAndServices.CreateServiceError&gt;</code>, with `result.value` of type <code>[Service](src/models/service.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteService(request: ProfileAndServices.DeleteServiceRequest, options?: RequestOptions): ApiPromise&lt;undefined, ProfileAndServices.DeleteServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific subscription service by its PKEY identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.profileAndServices.deleteService({
    pkey: "some example string",
    xApiKey: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type ProfileAndServices.DeleteServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profileAndServices
  .deleteService({ pkey: "some example string", xApiKey: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pkey</code> | <code>string</code> | The unique PKEY identifier of the resource. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profileAndServices.deleteService(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProfileAndServices.DeleteServiceError](src/resources/profile-and-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profileAndServices.deleteService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProfileAndServices.DeleteServiceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getService(request: ProfileAndServices.GetServiceRequest, options?: RequestOptions): ApiPromise&lt;Service, ProfileAndServices.GetServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a specific subscription service by its PKEY identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profileAndServices.getService({
    pkey: "some example string",
    xApiKey: "some example string",
  });
  // TODO: Handle 'response' of type Service
} catch (err) {
  // TODO: Handle 'err' of type ProfileAndServices.GetServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profileAndServices
  .getService({ pkey: "some example string", xApiKey: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Service
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pkey</code> | <code>string</code> | The unique PKEY identifier of the resource. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profileAndServices.getService(request)`

- **OnSuccess**: <code>[Service](src/models/service.ts)</code>
- **OnError**: throws <code>[ProfileAndServices.GetServiceError](src/resources/profile-and-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profileAndServices.getService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Service, ProfileAndServices.GetServiceError&gt;</code>, with `result.value` of type <code>[Service](src/models/service.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listServices(request: ProfileAndServices.ListServicesRequest, options?: RequestOptions): ApiPromise&lt;PaginatedServiceResponse, ProfileAndServices.ListServicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of subscription services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profileAndServices.listServices({ xApiKey: "some example string" });
  // TODO: Handle 'response' of type PaginatedServiceResponse
} catch (err) {
  // TODO: Handle 'err' of type ProfileAndServices.ListServicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profileAndServices.listServices({ xApiKey: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedServiceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>lineCount?</code> | <code>number</code> | Number of records to return per page. Default is 25.<br>**Default**: 25 |
| <code>lineStart?</code> | <code>number</code> | Pagination offset from the next node in previous response. |
| <code>order?</code> | <code>string</code> | Sort order. Use field name for ascending, append %20desc for descending (e.g., email%20desc). |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profileAndServices.listServices(request)`

- **OnSuccess**: <code>[PaginatedServiceResponse](src/models/paginated-service-response.ts)</code>
- **OnError**: throws <code>[ProfileAndServices.ListServicesError](src/resources/profile-and-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profileAndServices.listServices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedServiceResponse, ProfileAndServices.ListServicesError&gt;</code>, with `result.value` of type <code>[PaginatedServiceResponse](src/models/paginated-service-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateService(request: ProfileAndServices.UpdateServiceRequest, options?: RequestOptions): ApiPromise&lt;Service, ProfileAndServices.UpdateServiceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially updates a subscription service with the provided attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profileAndServices.updateService({
    pkey: "some example string",
    xApiKey: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Service
} catch (err) {
  // TODO: Handle 'err' of type ProfileAndServices.UpdateServiceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profileAndServices
  .updateService({ pkey: "some example string", xApiKey: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Service
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pkey</code> | <code>string</code> | The unique PKEY identifier of the resource. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |
| <code>body</code> | <code>[ServiceUpdate](src/models/service-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profileAndServices.updateService(request)`

- **OnSuccess**: <code>[Service](src/models/service.ts)</code>
- **OnError**: throws <code>[ProfileAndServices.UpdateServiceError](src/resources/profile-and-services.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profileAndServices.updateService(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Service, ProfileAndServices.UpdateServiceError&gt;</code>, with `result.value` of type <code>[Service](src/models/service.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Profiles

> Source: [Profiles](src/resources/profiles.ts)

<details>
<summary><code>createProfile(request: Profiles.CreateProfileRequest, options?: RequestOptions): ApiPromise&lt;Profile, Profiles.CreateProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new recipient profile with the provided attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profiles.createProfile({
    xApiKey: "some example string",
    body: { email: "user@example.com" },
  });
  // TODO: Handle 'response' of type Profile
} catch (err) {
  // TODO: Handle 'err' of type Profiles.CreateProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles
  .createProfile({ xApiKey: "some example string", body: { email: "user@example.com" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Profile
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |
| <code>body</code> | <code>[ProfileCreate](src/models/profile-create.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.createProfile(request)`

- **OnSuccess**: <code>[Profile](src/models/profile.ts)</code>
- **OnError**: throws <code>[Profiles.CreateProfileError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.createProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Profile, Profiles.CreateProfileError&gt;</code>, with `result.value` of type <code>[Profile](src/models/profile.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProfile(request: Profiles.DeleteProfileRequest, options?: RequestOptions): ApiPromise&lt;undefined, Profiles.DeleteProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specific recipient profile by its PKEY identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.profiles.deleteProfile({ pkey: "some example string", xApiKey: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Profiles.DeleteProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles
  .deleteProfile({ pkey: "some example string", xApiKey: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pkey</code> | <code>string</code> | The unique PKEY identifier of the resource. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.deleteProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Profiles.DeleteProfileError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.deleteProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Profiles.DeleteProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProfile(request: Profiles.GetProfileRequest, options?: RequestOptions): ApiPromise&lt;Profile, Profiles.GetProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a specific recipient profile by its PKEY identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profiles.getProfile({
    pkey: "some example string",
    xApiKey: "some example string",
  });
  // TODO: Handle 'response' of type Profile
} catch (err) {
  // TODO: Handle 'err' of type Profiles.GetProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles
  .getProfile({ pkey: "some example string", xApiKey: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Profile
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pkey</code> | <code>string</code> | The unique PKEY identifier of the resource. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.getProfile(request)`

- **OnSuccess**: <code>[Profile](src/models/profile.ts)</code>
- **OnError**: throws <code>[Profiles.GetProfileError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.getProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Profile, Profiles.GetProfileError&gt;</code>, with `result.value` of type <code>[Profile](src/models/profile.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProfiles(request: Profiles.ListProfilesRequest, options?: RequestOptions): ApiPromise&lt;PaginatedProfileResponse, Profiles.ListProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of recipient profiles. Supports filtering, sorting, and pagination through query parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profiles.listProfiles({ xApiKey: "some example string" });
  // TODO: Handle 'response' of type PaginatedProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type Profiles.ListProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles.listProfiles({ xApiKey: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>lineCount?</code> | <code>number</code> | Number of records to return per page. Default is 25.<br>**Default**: 25 |
| <code>lineStart?</code> | <code>number</code> | Pagination offset from the next node in previous response. |
| <code>order?</code> | <code>string</code> | Sort order. Use field name for ascending, append %20desc for descending (e.g., email%20desc). |
| <code>forcePagination?</code> | <code>boolean</code> | Force pagination for tables with more than 100,000 records.<br>**Default**: false |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.listProfiles(request)`

- **OnSuccess**: <code>[PaginatedProfileResponse](src/models/paginated-profile-response.ts)</code>
- **OnError**: throws <code>[Profiles.ListProfilesError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.listProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedProfileResponse, Profiles.ListProfilesError&gt;</code>, with `result.value` of type <code>[PaginatedProfileResponse](src/models/paginated-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProfile(request: Profiles.UpdateProfileRequest, options?: RequestOptions): ApiPromise&lt;Profile, Profiles.UpdateProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Partially updates a recipient profile with the provided attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.profiles.updateProfile({
    pkey: "some example string",
    xApiKey: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Profile
} catch (err) {
  // TODO: Handle 'err' of type Profiles.UpdateProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.profiles
  .updateProfile({ pkey: "some example string", xApiKey: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Profile
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pkey</code> | <code>string</code> | The unique PKEY identifier of the resource. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |
| <code>body</code> | <code>[ProfileUpdate](src/models/profile-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.profiles.updateProfile(request)`

- **OnSuccess**: <code>[Profile](src/models/profile.ts)</code>
- **OnError**: throws <code>[Profiles.UpdateProfileError](src/resources/profiles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.profiles.updateProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Profile, Profiles.UpdateProfileError&gt;</code>, with `result.value` of type <code>[Profile](src/models/profile.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## QueryDefinitionApi

> Source: [QueryDefinitionApi](src/resources/query-definition-api.ts)

<details>
<summary><code>executeQuery(request: QueryDefinitionApi.ExecuteQueryRequest, options?: RequestOptions): ApiPromise&lt;undefined, QueryDefinitionApi.ExecuteQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Executes a query against a Campaign schema using the xtk:queryDef interface. Supports operations: get (single record, error if missing), getIfExists (single record, null if missing), select (multiple records with pagination), and count (record count). Uses XPath expressions for field selection and WHERE conditions. SOAP Action: xtk:queryDef#ExecuteQuery

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.queryDefinitionApi.executeQuery({
    soapAction: SoapActionAdobeCampaignClassicQueryDefinitionApi.XtkQueryDefExecuteQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type QueryDefinitionApi.ExecuteQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queryDefinitionApi
  .executeQuery({ soapAction: SoapActionAdobeCampaignClassicQueryDefinitionApi.XtkQueryDefExecuteQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionAdobeCampaignClassicQueryDefinitionApi](src/models/soap-action-adobe-campaign-classic-query-definition-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queryDefinitionApi.executeQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[QueryDefinitionApi.ExecuteQueryError](src/resources/query-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queryDefinitionApi.executeQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, QueryDefinitionApi.ExecuteQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RealTimeEvents

> Source: [RealTimeEvents](src/resources/real-time-events.ts)

<details>
<summary><code>pushEvent(request: RealTimeEvents.PushEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RealTimeEvents.PushEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Pushes a single real-time event to the Message Center execution instance for transactional message processing. The event must include the event type and recipient context data. Supports email, SMS, and push notification channels. SOAP Action: nms:rtEvent#PushEvent

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.realTimeEvents.pushEvent({
    soapAction: SoapActionAdobeCampaignClassicRealTimeEventsApi.NmsRtEventPushEvent,
  });
} catch (err) {
  // TODO: Handle 'err' of type RealTimeEvents.PushEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.realTimeEvents
  .pushEvent({ soapAction: SoapActionAdobeCampaignClassicRealTimeEventsApi.NmsRtEventPushEvent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionAdobeCampaignClassicRealTimeEventsApi](src/models/soap-action-adobe-campaign-classic-real-time-events-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.realTimeEvents.pushEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RealTimeEvents.PushEventError](src/resources/real-time-events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.realTimeEvents.pushEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RealTimeEvents.PushEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pushEvents(request: RealTimeEvents.PushEventsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RealTimeEvents.PushEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Pushes a batch of real-time events to the Message Center execution instance for transactional message processing. More efficient than individual PushEvent calls when sending multiple events. SOAP Action: nms:batchEvent#PushEvents

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.realTimeEvents.pushEvents({ soapAction: SoapActionPushEvents.NmsBatchEventPushEvents });
} catch (err) {
  // TODO: Handle 'err' of type RealTimeEvents.PushEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.realTimeEvents
  .pushEvents({ soapAction: SoapActionPushEvents.NmsBatchEventPushEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionPushEvents](src/models/soap-action-push-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.realTimeEvents.pushEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RealTimeEvents.PushEventsError](src/resources/real-time-events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.realTimeEvents.pushEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RealTimeEvents.PushEventsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SessionManagement

> Source: [SessionManagement](src/resources/session-management.ts)

<details>
<summary><code>sessionLogon(request: SessionManagement.SessionLogonRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SessionManagement.SessionLogonError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Authenticates with username and password credentials and returns session and security tokens. These tokens must be passed as cookie (__sessiontoken) and header (X-Security-Token) on all subsequent requests. SOAP Action: xtk:session#Logon

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sessionManagement.sessionLogon({
    soapAction: SoapActionAdobeCampaignClassicSessionManagementApi.XtkSessionLogon,
  });
} catch (err) {
  // TODO: Handle 'err' of type SessionManagement.SessionLogonError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessionManagement
  .sessionLogon({ soapAction: SoapActionAdobeCampaignClassicSessionManagementApi.XtkSessionLogon })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionAdobeCampaignClassicSessionManagementApi](src/models/soap-action-adobe-campaign-classic-session-management-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessionManagement.sessionLogon(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SessionManagement.SessionLogonError](src/resources/session-management.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessionManagement.sessionLogon(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SessionManagement.SessionLogonError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sessionLogout(request: SessionManagement.SessionLogoutRequest, options?: RequestOptions): ApiPromise&lt;undefined, SessionManagement.SessionLogoutError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Invalidates the current session and security tokens. SOAP Action: xtk:session#Logout

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sessionManagement.sessionLogout({ soapAction: SoapActionSessionLogout.XtkSessionLogout });
} catch (err) {
  // TODO: Handle 'err' of type SessionManagement.SessionLogoutError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sessionManagement
  .sessionLogout({ soapAction: SoapActionSessionLogout.XtkSessionLogout })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionSessionLogout](src/models/soap-action-session-logout.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sessionManagement.sessionLogout(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SessionManagement.SessionLogoutError](src/resources/session-management.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sessionManagement.sessionLogout(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SessionManagement.SessionLogoutError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Subscription

> Source: [Subscription](src/resources/subscription.ts)

<details>
<summary><code>subscribe(request: Subscription.SubscribeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Subscription.SubscribeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Subscribes a recipient to an information service. Requires the service name and a recipient DOM element. SOAP Action: nms:subscription#Subscribe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscription.subscribe({
    soapAction: SoapActionAdobeCampaignClassicSubscriptionApi.NmsSubscriptionSubscribe,
  });
} catch (err) {
  // TODO: Handle 'err' of type Subscription.SubscribeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscription
  .subscribe({ soapAction: SoapActionAdobeCampaignClassicSubscriptionApi.NmsSubscriptionSubscribe })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionAdobeCampaignClassicSubscriptionApi](src/models/soap-action-adobe-campaign-classic-subscription-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscription.subscribe(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Subscription.SubscribeError](src/resources/subscription.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscription.subscribe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Subscription.SubscribeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unsubscribe(request: Subscription.UnsubscribeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Subscription.UnsubscribeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unsubscribes a recipient from an information service. SOAP Action: nms:subscription#Unsubscribe

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscription.unsubscribe({ soapAction: SoapActionUnsubscribe.NmsSubscriptionUnsubscribe });
} catch (err) {
  // TODO: Handle 'err' of type Subscription.UnsubscribeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscription
  .unsubscribe({ soapAction: SoapActionUnsubscribe.NmsSubscriptionUnsubscribe })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionUnsubscribe](src/models/soap-action-unsubscribe.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscription.unsubscribe(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Subscription.UnsubscribeError](src/resources/subscription.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscription.unsubscribe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Subscription.UnsubscribeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SubscriptionsApi

> Source: [SubscriptionsApi](src/resources/subscriptions-api.ts)

<details>
<summary><code>subscribeProfile(request: SubscriptionsApi.SubscribeProfileRequest, options?: RequestOptions): ApiPromise&lt;undefined, SubscriptionsApi.SubscribeProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Subscribes a profile to a subscription service by providing the service PKEY in the request body.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscriptionsApi.subscribeProfile({
    pkey: "some example string",
    xApiKey: "some example string",
    body: { service: {} },
  });
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionsApi.SubscribeProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionsApi
  .subscribeProfile({ pkey: "some example string", xApiKey: "some example string", body: { service: {} } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pkey</code> | <code>string</code> | The unique PKEY identifier of the resource. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |
| <code>body</code> | <code>[SubscriptionRequestAdobeCampaignStandardSubscriptionsApi](src/models/subscription-request-adobe-campaign-standard-subscriptions-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionsApi.subscribeProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubscriptionsApi.SubscribeProfileError](src/resources/subscriptions-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionsApi.subscribeProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubscriptionsApi.SubscribeProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unsubscribeProfile(request: SubscriptionsApi.UnsubscribeProfileRequest, options?: RequestOptions): ApiPromise&lt;undefined, SubscriptionsApi.UnsubscribeProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a profile subscription from a service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscriptionsApi.unsubscribeProfile({
    servicePkey: "example_value",
    profilePkey: "example_value",
    xApiKey: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type SubscriptionsApi.UnsubscribeProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriptionsApi
  .unsubscribeProfile({
    servicePkey: "example_value",
    profilePkey: "example_value",
    xApiKey: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>servicePkey</code> | <code>string</code> | The PKEY of the service. |
| <code>profilePkey</code> | <code>string</code> | The PKEY of the profile to unsubscribe. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriptionsApi.unsubscribeProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubscriptionsApi.UnsubscribeProfileError](src/resources/subscriptions-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriptionsApi.unsubscribeProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubscriptionsApi.UnsubscribeProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TransactionalMessages

> Source: [TransactionalMessages](src/resources/transactional-messages.ts)

<details>
<summary><code>getTransactionalEventStatus(request: TransactionalMessages.GetTransactionalEventStatusRequest, options?: RequestOptions): ApiPromise&lt;TransactionalEventStatus, TransactionalMessages.GetTransactionalEventStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the current processing status of a previously triggered transactional event. Statuses include pending, processing, processed, deliveryFailed, routingFailed, targetingFailed, tooOld, and ignored.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.transactionalMessages.getTransactionalEventStatus({
    transactionalApi: "example_value",
    eventId: "CAM123456",
    xApiKey: "some example string",
  });
  // TODO: Handle 'response' of type TransactionalEventStatus
} catch (err) {
  // TODO: Handle 'err' of type TransactionalMessages.GetTransactionalEventStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transactionalMessages
  .getTransactionalEventStatus({
    transactionalApi: "example_value",
    eventId: "CAM123456",
    xApiKey: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TransactionalEventStatus
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>transactionalApi</code> | <code>string</code> | The transactional API name. |
| <code>eventId</code> | <code>string</code> | The unique event type identifier. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transactionalMessages.getTransactionalEventStatus(request)`

- **OnSuccess**: <code>[TransactionalEventStatus](src/models/transactional-event-status.ts)</code>
- **OnError**: throws <code>[TransactionalMessages.GetTransactionalEventStatusError](src/resources/transactional-messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transactionalMessages.getTransactionalEventStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TransactionalEventStatus, TransactionalMessages.GetTransactionalEventStatusError&gt;</code>, with `result.value` of type <code>[TransactionalEventStatus](src/models/transactional-event-status.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>triggerTransactionalEvent(request: TransactionalMessages.TriggerTransactionalEventRequest, options?: RequestOptions): ApiPromise&lt;TransactionalEventResponse, TransactionalMessages.TriggerTransactionalEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a transactional event to trigger a personalized message. The transactionalAPI path segment corresponds to the event configuration name. Events are processed asynchronously and support email, SMS, and push notification channels.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.transactionalMessages.triggerTransactionalEvent({
    transactionalApi: "example_value",
    eventId: "CAM123456",
    xApiKey: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type TransactionalEventResponse
} catch (err) {
  // TODO: Handle 'err' of type TransactionalMessages.TriggerTransactionalEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.transactionalMessages
  .triggerTransactionalEvent({
    transactionalApi: "example_value",
    eventId: "CAM123456",
    xApiKey: "some example string",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type TransactionalEventResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>transactionalApi</code> | <code>string</code> | The transactional API name corresponding to the event configuration (e.g., EVTorderConfirmation). |
| <code>eventId</code> | <code>string</code> | The unique event type identifier. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |
| <code>body</code> | <code>[TransactionalEvent](src/models/transactional-event.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.transactionalMessages.triggerTransactionalEvent(request)`

- **OnSuccess**: <code>[TransactionalEventResponse](src/models/transactional-event-response.ts)</code>
- **OnError**: throws <code>[TransactionalMessages.TriggerTransactionalEventError](src/resources/transactional-messages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.transactionalMessages.triggerTransactionalEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;TransactionalEventResponse, TransactionalMessages.TriggerTransactionalEventError&gt;</code>, with `result.value` of type <code>[TransactionalEventResponse](src/models/transactional-event-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workflow

> Source: [Workflow](src/resources/workflow.ts)

<details>
<summary><code>workflowPostEvent(request: Workflow.WorkflowPostEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Workflow.WorkflowPostEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends an asynchronous signal event to a workflow, triggering a transition from an external signal activity. Can include parameters passed as XML variables. SOAP Action: xtk:workflow#PostEvent

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workflow.workflowPostEvent({ soapAction: SoapActionWorkflowPostEvent.XtkWorkflowPostEvent });
} catch (err) {
  // TODO: Handle 'err' of type Workflow.WorkflowPostEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflow
  .workflowPostEvent({ soapAction: SoapActionWorkflowPostEvent.XtkWorkflowPostEvent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionWorkflowPostEvent](src/models/soap-action-workflow-post-event.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflow.workflowPostEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Workflow.WorkflowPostEventError](src/resources/workflow.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflow.workflowPostEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Workflow.WorkflowPostEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>workflowStart(request: Workflow.WorkflowStartRequest, options?: RequestOptions): ApiPromise&lt;undefined, Workflow.WorkflowStartError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a workflow by its internal ID. The workflow must be in a stopped state. SOAP Action: xtk:workflow#Start

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workflow.workflowStart({
    soapAction: SoapActionAdobeCampaignClassicWorkflowApi.XtkWorkflowStart,
  });
} catch (err) {
  // TODO: Handle 'err' of type Workflow.WorkflowStartError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflow
  .workflowStart({ soapAction: SoapActionAdobeCampaignClassicWorkflowApi.XtkWorkflowStart })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionAdobeCampaignClassicWorkflowApi](src/models/soap-action-adobe-campaign-classic-workflow-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflow.workflowStart(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Workflow.WorkflowStartError](src/resources/workflow.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflow.workflowStart(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Workflow.WorkflowStartError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>workflowStop(request: Workflow.WorkflowStopRequest, options?: RequestOptions): ApiPromise&lt;undefined, Workflow.WorkflowStopError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a running workflow by its internal ID. SOAP Action: xtk:workflow#Stop

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workflow.workflowStop({ soapAction: SoapActionWorkflowStop.XtkWorkflowStop });
} catch (err) {
  // TODO: Handle 'err' of type Workflow.WorkflowStopError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflow
  .workflowStop({ soapAction: SoapActionWorkflowStop.XtkWorkflowStop })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>soapAction</code> | <code>[SoapActionWorkflowStop](src/models/soap-action-workflow-stop.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflow.workflowStop(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Workflow.WorkflowStopError](src/resources/workflow.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflow.workflowStop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Workflow.WorkflowStopError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workflows

> Source: [Workflows](src/resources/workflows.ts)

<details>
<summary><code>controlWorkflow(request: Workflows.ControlWorkflowRequest, options?: RequestOptions): ApiPromise&lt;undefined, Workflows.ControlWorkflowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a control command to a workflow. Supported commands are start, pause, resume, and stop. Commands are executed asynchronously.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workflows.controlWorkflow({
    workflowId: "CAM123456",
    xApiKey: "some example string",
    body: { method: Method.Start },
  });
} catch (err) {
  // TODO: Handle 'err' of type Workflows.ControlWorkflowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workflows
  .controlWorkflow({
    workflowId: "CAM123456",
    xApiKey: "some example string",
    body: { method: Method.Start },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workflowId</code> | <code>string</code> | The ID of the workflow to control. |
| <code>xApiKey</code> | <code>string</code> | Your Adobe Developer Console API Key (Client ID). |
| <code>body</code> | <code>[WorkflowCommand](src/models/workflow-command.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workflows.controlWorkflow(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Workflows.ControlWorkflowError](src/resources/workflows.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workflows.controlWorkflow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Workflows.ControlWorkflowError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AdobeCampaignError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

