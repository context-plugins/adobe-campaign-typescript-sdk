export { AdobeCampaignClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { CustomResources } from "./resources/custom-resources.js";
export { DataManagement } from "./resources/data-management.js";
export { Delivery } from "./resources/delivery.js";
export { MarketingHistoryApi } from "./resources/marketing-history-api.js";
export { Metadata } from "./resources/metadata.js";
export { OrganizationalUnits } from "./resources/organizational-units.js";
export { Privacy } from "./resources/privacy.js";
export { ProfileAndServices } from "./resources/profile-and-services.js";
export { Profiles } from "./resources/profiles.js";
export { QueryDefinitionApi } from "./resources/query-definition-api.js";
export { RealTimeEvents } from "./resources/real-time-events.js";
export { SessionManagement } from "./resources/session-management.js";
export { Subscription } from "./resources/subscription.js";
export { SubscriptionsApi } from "./resources/subscriptions-api.js";
export { TransactionalMessages } from "./resources/transactional-messages.js";
export { Workflow } from "./resources/workflow.js";
export { Workflows } from "./resources/workflows.js";

export { collectionSchema, type Collection } from "./models/collection.js";
export { countSchema, type Count } from "./models/count.js";
export { deliveryRequestSchema, type DeliveryRequest } from "./models/delivery-request.js";
export { entitySchema, type Entity } from "./models/entity.js";
export { errorResponseSchema, type ErrorResponse } from "./models/error-response.js";
export { errorResponseErrorSchema, type ErrorResponseError } from "./models/error-response-error.js";
export { eventSchema, type Event } from "./models/event.js";
export { fieldSchema, type Field } from "./models/field.js";
export { filterSchema, type Filter } from "./models/filter.js";
export { Gender, genderSchema } from "./models/gender.js";
export { GenderVariantEawgeq, genderVariantEawgeqSchema } from "./models/gender-variant-eawgeq.js";
export { marketingHistorySchema, type MarketingHistory } from "./models/marketing-history.js";
export { MessageType, messageTypeSchema } from "./models/message-type.js";
export {
  MessageTypeVariantIaecgi,
  messageTypeVariantIaecgiSchema,
} from "./models/message-type-variant-iaecgi.js";
export { Method, methodSchema } from "./models/method.js";
export { mirrorPageSchema, type MirrorPage } from "./models/mirror-page.js";
export { nextSchema, type Next } from "./models/next.js";
export { Operation, operationSchema } from "./models/operation.js";
export {
  OperationAdobeCampaignClassicQueryDefinitionApi,
  operationAdobeCampaignClassicQueryDefinitionApiSchema,
} from "./models/operation-adobe-campaign-classic-query-definition-api.js";
export { orgUnitSchema, type OrgUnit } from "./models/org-unit.js";
export {
  paginatedOrgUnitResponseSchema,
  type PaginatedOrgUnitResponse,
} from "./models/paginated-org-unit-response.js";
export {
  paginatedProfileResponseSchema,
  type PaginatedProfileResponse,
} from "./models/paginated-profile-response.js";
export { paginatedResponseSchema, type PaginatedResponse } from "./models/paginated-response.js";
export {
  paginatedServiceResponseSchema,
  type PaginatedServiceResponse,
} from "./models/paginated-service-response.js";
export { privacyRequestSchema, type PrivacyRequest } from "./models/privacy-request.js";
export {
  privacyRequestResponseSchema,
  type PrivacyRequestResponse,
} from "./models/privacy-request-response.js";
export { profileSchema, type Profile } from "./models/profile.js";
export { profileCreateSchema, type ProfileCreate } from "./models/profile-create.js";
export { profileUpdateSchema, type ProfileUpdate } from "./models/profile-update.js";
export { pushEventRequestSchema, type PushEventRequest } from "./models/push-event-request.js";
export { pushEventResponseSchema, type PushEventResponse } from "./models/push-event-response.js";
export { pushEventsRequestSchema, type PushEventsRequest } from "./models/push-events-request.js";
export { PushPlatform, pushPlatformSchema } from "./models/push-platform.js";
export { queryDefSchema, type QueryDef } from "./models/query-def.js";
export { queryDefinitionSchema, type QueryDefinition } from "./models/query-definition.js";
export { queryResultSchema, type QueryResult } from "./models/query-result.js";
export { recipientSchema, type Recipient } from "./models/recipient.js";
export { Regulation, regulationSchema } from "./models/regulation.js";
export { resourceMetadataSchema, type ResourceMetadata } from "./models/resource-metadata.js";
export { rtEventSchema, type RtEvent } from "./models/rt-event.js";
export { SoapAction, soapActionSchema } from "./models/soap-action.js";
export {
  SoapActionAdobeCampaignClassicDeliveryApi,
  soapActionAdobeCampaignClassicDeliveryApiSchema,
} from "./models/soap-action-adobe-campaign-classic-delivery-api.js";
export {
  SoapActionAdobeCampaignClassicQueryDefinitionApi,
  soapActionAdobeCampaignClassicQueryDefinitionApiSchema,
} from "./models/soap-action-adobe-campaign-classic-query-definition-api.js";
export {
  SoapActionAdobeCampaignClassicRealTimeEventsApi,
  soapActionAdobeCampaignClassicRealTimeEventsApiSchema,
} from "./models/soap-action-adobe-campaign-classic-real-time-events-api.js";
export {
  SoapActionAdobeCampaignClassicSessionManagementApi,
  soapActionAdobeCampaignClassicSessionManagementApiSchema,
} from "./models/soap-action-adobe-campaign-classic-session-management-api.js";
export {
  SoapActionAdobeCampaignClassicSubscriptionApi,
  soapActionAdobeCampaignClassicSubscriptionApiSchema,
} from "./models/soap-action-adobe-campaign-classic-subscription-api.js";
export {
  SoapActionAdobeCampaignClassicWorkflowApi,
  soapActionAdobeCampaignClassicWorkflowApiSchema,
} from "./models/soap-action-adobe-campaign-classic-workflow-api.js";
export { SoapActionPushEvents, soapActionPushEventsSchema } from "./models/soap-action-push-events.js";
export {
  SoapActionSessionLogout,
  soapActionSessionLogoutSchema,
} from "./models/soap-action-session-logout.js";
export {
  SoapActionSessionWriteCollection,
  soapActionSessionWriteCollectionSchema,
} from "./models/soap-action-session-write-collection.js";
export {
  SoapActionSubmitDelivery,
  soapActionSubmitDeliverySchema,
} from "./models/soap-action-submit-delivery.js";
export { SoapActionUnsubscribe, soapActionUnsubscribeSchema } from "./models/soap-action-unsubscribe.js";
export {
  SoapActionWorkflowPostEvent,
  soapActionWorkflowPostEventSchema,
} from "./models/soap-action-workflow-post-event.js";
export { SoapActionWorkflowStop, soapActionWorkflowStopSchema } from "./models/soap-action-workflow-stop.js";
export { soapFaultSchema, type SoapFault } from "./models/soap-fault.js";
export { soapFaultErrorSchema, type SoapFaultError } from "./models/soap-fault-error.js";
export { serviceSchema, type Service } from "./models/service.js";
export { serviceCreateSchema, type ServiceCreate } from "./models/service-create.js";
export { serviceUpdateSchema, type ServiceUpdate } from "./models/service-update.js";
export {
  serviceAdobeCampaignStandardSubscriptionsApiSchema,
  type ServiceAdobeCampaignStandardSubscriptionsApi,
} from "./models/service-adobe-campaign-standard-subscriptions-api.js";
export { sessionInfoSchema, type SessionInfo } from "./models/session-info.js";
export { sessionLogonRequestSchema, type SessionLogonRequest } from "./models/session-logon-request.js";
export { sessionLogonResponseSchema, type SessionLogonResponse } from "./models/session-logon-response.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusTransactionalEventResponse,
  statusTransactionalEventResponseSchema,
} from "./models/status-transactional-event-response.js";
export { subscriptionRequestSchema, type SubscriptionRequest } from "./models/subscription-request.js";
export {
  subscriptionRequestAdobeCampaignStandardSubscriptionsApiSchema,
  type SubscriptionRequestAdobeCampaignStandardSubscriptionsApi,
} from "./models/subscription-request-adobe-campaign-standard-subscriptions-api.js";
export { subscriptionsSchema, type Subscriptions } from "./models/subscriptions.js";
export { transactionalEventSchema, type TransactionalEvent } from "./models/transactional-event.js";
export {
  transactionalEventResponseSchema,
  type TransactionalEventResponse,
} from "./models/transactional-event-response.js";
export {
  transactionalEventStatusSchema,
  type TransactionalEventStatus,
} from "./models/transactional-event-status.js";
export { Type, typeSchema } from "./models/type.js";
export { workflowCommandSchema, type WorkflowCommand } from "./models/workflow-command.js";
export {
  workflowPostEventRequestSchema,
  type WorkflowPostEventRequest,
} from "./models/workflow-post-event-request.js";
export { workflowRequestSchema, type WorkflowRequest } from "./models/workflow-request.js";
export {
  writeCollectionRequestSchema,
  type WriteCollectionRequest,
} from "./models/write-collection-request.js";
export { writeRequestSchema, type WriteRequest } from "./models/write-request.js";
export { writeResponseSchema, type WriteResponse } from "./models/write-response.js";

export {
  CoreError as AdobeCampaignError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
