import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { allAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import {
  paginatedProfileResponseInternalSchema,
  type PaginatedProfileResponse,
} from "../models/paginated-profile-response.js";
import { profileCreateInternalSchema, type ProfileCreate } from "../models/profile-create.js";
import { profileUpdateInternalSchema, type ProfileUpdate } from "../models/profile-update.js";
import { profileInternalSchema, type Profile } from "../models/profile.js";
import type { Servers } from "../servers.js";

/**
 * Manage recipient profiles including creation, retrieval, update, and deletion of contact records.
 */
export class Profiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Adobe Campaign Create a Profile
   *
   * @remarks
   * Creates a new recipient profile with the provided attributes.
   *
   * @returns Profile created successfully.
   *
   * @throws {@link Profiles.CreateProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createProfile(
    request: Profiles.CreateProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Profile, Profiles.CreateProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/profileAndServices/profile"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: profileCreateInternalSchema },
      },
      {
        success: { kind: "json", schema: profileInternalSchema },
        errorFactory: Profiles.CreateProfileError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Delete a Profile
   *
   * @remarks
   * Deletes a specific recipient profile by its PKEY identifier.
   *
   * @returns Profile deleted successfully.
   *
   * @throws {@link Profiles.DeleteProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProfile(
    request: Profiles.DeleteProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Profiles.DeleteProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/profileAndServices/profile/{PKEY}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "PKEY", value: request.pkey, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Profiles.DeleteProfileError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Get a Profile
   *
   * @remarks
   * Retrieves a specific recipient profile by its PKEY identifier.
   *
   * @returns Profile retrieved successfully.
   *
   * @throws {@link Profiles.GetProfileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProfile(
    request: Profiles.GetProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Profile, Profiles.GetProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profileAndServices/profile/{PKEY}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "PKEY", value: request.pkey, schema: s.string() }],
        query: [],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileInternalSchema },
        errorFactory: Profiles.GetProfileError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign List Profiles
   *
   * @remarks
   * Retrieves a paginated list of recipient profiles. Supports filtering, sorting, and pagination
   * through query parameters.
   *
   * @returns List of profiles retrieved successfully.
   *
   * @throws {@link Profiles.ListProfilesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProfiles(
    request: Profiles.ListProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedProfileResponse, Profiles.ListProfilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/profileAndServices/profile"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [],
        query: [
          { name: "_lineCount", value: request.lineCount, schema: s.defaulted(s.int(), 25) },
          { name: "_lineStart", value: request.lineStart, schema: s.optional(s.int()) },
          { name: "_order", value: request.order, schema: s.optional(s.string()) },
          {
            name: "_forcePagination",
            value: request.forcePagination,
            schema: s.defaulted(s.boolean(), false),
          },
        ],
        headers: [{ name: "X-Api-Key", value: request.xApiKey, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: paginatedProfileResponseInternalSchema },
        errorFactory: Profiles.ListProfilesError,
      },
      options,
    );
  }

  /**
   * Adobe Campaign Update a Profile
   *
   * @remarks
   * Partially updates a recipient profile with the provided attributes.
   *
   * @returns Profile updated successfully.
   *
   * @throws {@link Profiles.UpdateProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AdobeCampaignError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateProfile(
    request: Profiles.UpdateProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<Profile, Profiles.UpdateProfileError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/profileAndServices/profile/{PKEY}"),
        auth: allAuth(this.#auth.bearerAuth, this.#auth.apiKeyAuth),
        pathParams: [{ name: "PKEY", value: request.pkey, schema: s.string() }],
        query: [],
        headers: [
          { name: "X-Api-Key", value: request.xApiKey, schema: s.string() },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: profileUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: profileInternalSchema },
        errorFactory: Profiles.UpdateProfileError,
      },
      options,
    );
  }
}

export namespace Profiles {
  export type CreateProfileRequest = {
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
    body: ProfileCreate;
  };

  export class CreateProfileError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProfileError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type DeleteProfileRequest = {
    /** The unique PKEY identifier of the resource. */
    pkey: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class DeleteProfileError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProfileError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type GetProfileRequest = {
    /** The unique PKEY identifier of the resource. */
    pkey: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class GetProfileError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListProfilesRequest = {
    /** Number of records to return per page. Default is 25. @default 25 */
    lineCount?: number;
    /** Pagination offset from the next node in previous response. */
    lineStart?: number;
    /**
     * Sort order. Use field name for ascending, append %20desc for descending (e.g., email%20desc).
     */
    order?: string;
    /** Force pagination for tables with more than 100,000 records. @default false */
    forcePagination?: boolean;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
  };

  export class ListProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfilesError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 403, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type UpdateProfileRequest = {
    /** The unique PKEY identifier of the resource. */
    pkey: string;
    /** Your Adobe Developer Console API Key (Client ID). */
    xApiKey: string;
    body: ProfileUpdate;
  };

  export class UpdateProfileError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProfileError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 500, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
