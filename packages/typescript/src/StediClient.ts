// smithy-typescript generated code
import {
  type HostHeaderInputConfig,
  type HostHeaderResolvedConfig,
  type UserAgentInputConfig,
  type UserAgentResolvedConfig,
  getHostHeaderPlugin,
  getLoggerPlugin,
  getRecursionDetectionPlugin,
  getUserAgentPlugin,
  resolveHostHeaderConfig,
  resolveUserAgentConfig,
} from "@aws-sdk/core/client";
import {
  DefaultIdentityProviderConfig,
  getHttpAuthSchemeEndpointRuleSetPlugin,
  getHttpSigningPlugin,
} from "@smithy/core";
import {
  type DefaultsMode as __DefaultsMode,
  type SmithyConfiguration as __SmithyConfiguration,
  type SmithyResolvedConfiguration as __SmithyResolvedConfiguration,
  Client as __Client,
} from "@smithy/core/client";
import { type EndpointInputConfig, type EndpointResolvedConfig, resolveEndpointConfig } from "@smithy/core/endpoints";
import { type HttpHandlerUserInput as __HttpHandlerUserInput, getContentLengthPlugin } from "@smithy/core/protocols";
import {
  type RetryInputConfig,
  type RetryResolvedConfig,
  getRetryPlugin,
  resolveRetryConfig,
} from "@smithy/core/retry";
import { getSchemaSerdePlugin } from "@smithy/core/schema";
import type {
  BodyLengthCalculator as __BodyLengthCalculator,
  CheckOptionalClientConfig as __CheckOptionalClientConfig,
  ChecksumConstructor as __ChecksumConstructor,
  Decoder as __Decoder,
  Encoder as __Encoder,
  HashConstructor as __HashConstructor,
  HttpHandlerOptions as __HttpHandlerOptions,
  Logger as __Logger,
  Provider as __Provider,
  StreamCollector as __StreamCollector,
  UrlParser as __UrlParser,
  UserAgent as __UserAgent,
} from "@smithy/types";

import {
  type HttpAuthSchemeInputConfig,
  type HttpAuthSchemeResolvedConfig,
  defaultStediHttpAuthSchemeParametersProvider,
  resolveHttpAuthSchemeConfig,
} from "./auth/httpAuthSchemeProvider";
import type {
  CreateEligibilityCheckCommandInput,
  CreateEligibilityCheckCommandOutput,
} from "./commands/CreateEligibilityCheckCommand";
import type {
  CreateEventDestinationCommandInput,
  CreateEventDestinationCommandOutput,
} from "./commands/CreateEventDestinationCommand";
import type {
  CreateProfessionalClaimSubmissionCommandInput,
  CreateProfessionalClaimSubmissionCommandOutput,
} from "./commands/CreateProfessionalClaimSubmissionCommand";
import type {
  DeleteEventDestinationCommandInput,
  DeleteEventDestinationCommandOutput,
} from "./commands/DeleteEventDestinationCommand";
import type { GetBillingEntityCommandInput, GetBillingEntityCommandOutput } from "./commands/GetBillingEntityCommand";
import type { GetClaimCommandInput, GetClaimCommandOutput } from "./commands/GetClaimCommand";
import type { GetClaimTimelineCommandInput, GetClaimTimelineCommandOutput } from "./commands/GetClaimTimelineCommand";
import type {
  GetEventDestinationCommandInput,
  GetEventDestinationCommandOutput,
} from "./commands/GetEventDestinationCommand";
import type {
  GetEventDestinationEventCommandInput,
  GetEventDestinationEventCommandOutput,
} from "./commands/GetEventDestinationEventCommand";
import type {
  GetEventDestinationSecretCommandInput,
  GetEventDestinationSecretCommandOutput,
} from "./commands/GetEventDestinationSecretCommand";
import type { GetPaymentCommandInput, GetPaymentCommandOutput } from "./commands/GetPaymentCommand";
import type { GetPayoutCommandInput, GetPayoutCommandOutput } from "./commands/GetPayoutCommand";
import type {
  GetProfessionalClaimSubmissionCommandInput,
  GetProfessionalClaimSubmissionCommandOutput,
} from "./commands/GetProfessionalClaimSubmissionCommand";
import type { ListClaimsCommandInput, ListClaimsCommandOutput } from "./commands/ListClaimsCommand";
import type {
  ListEventDestinationEventsCommandInput,
  ListEventDestinationEventsCommandOutput,
} from "./commands/ListEventDestinationEventsCommand";
import type {
  ListEventDestinationsCommandInput,
  ListEventDestinationsCommandOutput,
} from "./commands/ListEventDestinationsCommand";
import type { ListPaymentsCommandInput, ListPaymentsCommandOutput } from "./commands/ListPaymentsCommand";
import type { ListPayoutsCommandInput, ListPayoutsCommandOutput } from "./commands/ListPayoutsCommand";
import type {
  RotateEventDestinationSecretCommandInput,
  RotateEventDestinationSecretCommandOutput,
} from "./commands/RotateEventDestinationSecretCommand";
import type {
  SearchBillingEntitiesCommandInput,
  SearchBillingEntitiesCommandOutput,
} from "./commands/SearchBillingEntitiesCommand";
import type {
  UpdateEventDestinationCommandInput,
  UpdateEventDestinationCommandOutput,
} from "./commands/UpdateEventDestinationCommand";
import type {
  ValidateProfessionalClaimSubmissionCommandInput,
  ValidateProfessionalClaimSubmissionCommandOutput,
} from "./commands/ValidateProfessionalClaimSubmissionCommand";
import {
  type ClientInputEndpointParameters,
  type ClientResolvedEndpointParameters,
  type EndpointParameters,
  resolveClientEndpointParameters,
} from "./endpoint/EndpointParameters";
import { getStediUserAgentPlugin } from "./middleware/stediUserAgentMiddleware";
import { getRuntimeConfig as __getRuntimeConfig } from "./runtimeConfig";
import { type RuntimeExtension, type RuntimeExtensionsConfig, resolveRuntimeExtensions } from "./runtimeExtensions";

export { __Client };

/**
 * @public
 */
export type ServiceInputTypes =
  | CreateEligibilityCheckCommandInput
  | CreateEventDestinationCommandInput
  | CreateProfessionalClaimSubmissionCommandInput
  | DeleteEventDestinationCommandInput
  | GetBillingEntityCommandInput
  | GetClaimCommandInput
  | GetClaimTimelineCommandInput
  | GetEventDestinationCommandInput
  | GetEventDestinationEventCommandInput
  | GetEventDestinationSecretCommandInput
  | GetPaymentCommandInput
  | GetPayoutCommandInput
  | GetProfessionalClaimSubmissionCommandInput
  | ListClaimsCommandInput
  | ListEventDestinationEventsCommandInput
  | ListEventDestinationsCommandInput
  | ListPaymentsCommandInput
  | ListPayoutsCommandInput
  | RotateEventDestinationSecretCommandInput
  | SearchBillingEntitiesCommandInput
  | UpdateEventDestinationCommandInput
  | ValidateProfessionalClaimSubmissionCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | CreateEligibilityCheckCommandOutput
  | CreateEventDestinationCommandOutput
  | CreateProfessionalClaimSubmissionCommandOutput
  | DeleteEventDestinationCommandOutput
  | GetBillingEntityCommandOutput
  | GetClaimCommandOutput
  | GetClaimTimelineCommandOutput
  | GetEventDestinationCommandOutput
  | GetEventDestinationEventCommandOutput
  | GetEventDestinationSecretCommandOutput
  | GetPaymentCommandOutput
  | GetPayoutCommandOutput
  | GetProfessionalClaimSubmissionCommandOutput
  | ListClaimsCommandOutput
  | ListEventDestinationEventsCommandOutput
  | ListEventDestinationsCommandOutput
  | ListPaymentsCommandOutput
  | ListPayoutsCommandOutput
  | RotateEventDestinationSecretCommandOutput
  | SearchBillingEntitiesCommandOutput
  | UpdateEventDestinationCommandOutput
  | ValidateProfessionalClaimSubmissionCommandOutput;

/**
 * @public
 */
export interface ClientDefaults extends Partial<__SmithyConfiguration<__HttpHandlerOptions>> {
  /**
   * The HTTP handler to use or its constructor options. Fetch in browser and Https in Nodejs.
   */
  requestHandler?: __HttpHandlerUserInput;

  /**
   * A constructor for a class implementing the {@link @smithy/types#ChecksumConstructor} interface
   * that computes the SHA-256 HMAC or checksum of a string or binary buffer.
   * @internal
   */
  sha256?: __ChecksumConstructor | __HashConstructor;

  /**
   * The function that will be used to convert strings into HTTP endpoints.
   * @internal
   */
  urlParser?: __UrlParser;

  /**
   * A function that can calculate the length of a request body.
   * @internal
   */
  bodyLengthChecker?: __BodyLengthCalculator;

  /**
   * A function that converts a stream into an array of bytes.
   * @internal
   */
  streamCollector?: __StreamCollector;

  /**
   * The function that will be used to convert a base64-encoded string to a byte array.
   * @internal
   */
  base64Decoder?: __Decoder;

  /**
   * The function that will be used to convert binary data to a base64-encoded string.
   * @internal
   */
  base64Encoder?: __Encoder;

  /**
   * The function that will be used to convert a UTF8-encoded string to a byte array.
   * @internal
   */
  utf8Decoder?: __Decoder;

  /**
   * The function that will be used to convert binary data to a UTF-8 encoded string.
   * @internal
   */
  utf8Encoder?: __Encoder;

  /**
   * The runtime environment.
   * @internal
   */
  runtime?: string;

  /**
   * Disable dynamically changing the endpoint of the client based on the hostPrefix
   * trait of an operation.
   */
  disableHostPrefix?: boolean;

  /**
   * Setting a client profile is similar to setting a value for the
   * AWS_PROFILE environment variable. Setting a profile on a client
   * in code only affects the single client instance, unlike AWS_PROFILE.
   *
   * When set, and only for environments where an AWS configuration
   * file exists, fields configurable by this file will be retrieved
   * from the specified profile within that file.
   * Conflicting code configuration and environment variables will
   * still have higher priority.
   *
   * For client credential resolution that involves checking the AWS
   * configuration file, the client's profile (this value) will be
   * used unless a different profile is set in the credential
   * provider options.
   *
   */
  profile?: string;

  /**
   * The provider populating default tracking information to be sent with `user-agent`, `x-amz-user-agent` header
   * @internal
   */
  defaultUserAgentProvider?: __Provider<__UserAgent>;

  /**
   * Value for how many times a request will be made at most in case of retry.
   */
  maxAttempts?: number | __Provider<number>;

  /**
   * Specifies which retry algorithm to use.
   * Accepted values are "standard" and "adaptive".
   * @see https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html
   *
   */
  retryMode?: string | __Provider<string>;

  /**
   * Optional logger for logging debug/info/warn/error.
   */
  logger?: __Logger;

  /**
   * Optional extensions
   */
  extensions?: RuntimeExtension[];

  /**
   * The {@link @smithy/smithy-client#DefaultsMode} that will be used to determine how certain default configuration options are resolved in the SDK.
   */
  defaultsMode?: __DefaultsMode | __Provider<__DefaultsMode>;
}

/**
 * @public
 */
export type StediClientConfigType = Partial<__SmithyConfiguration<__HttpHandlerOptions>> &
  ClientDefaults &
  UserAgentInputConfig &
  RetryInputConfig &
  HostHeaderInputConfig &
  EndpointInputConfig<EndpointParameters> &
  HttpAuthSchemeInputConfig &
  ClientInputEndpointParameters;
/**
 * @public
 *
 *  The configuration interface of StediClient class constructor that set the region, credentials and other options.
 */
export interface StediClientConfig extends StediClientConfigType {}

/**
 * @public
 */
export type StediClientResolvedConfigType = __SmithyResolvedConfiguration<__HttpHandlerOptions> &
  Required<ClientDefaults> &
  RuntimeExtensionsConfig &
  UserAgentResolvedConfig &
  RetryResolvedConfig &
  HostHeaderResolvedConfig &
  EndpointResolvedConfig<EndpointParameters> &
  HttpAuthSchemeResolvedConfig &
  ClientResolvedEndpointParameters;
/**
 * @public
 *
 *  The resolved configuration interface of StediClient class. This is resolved and normalized from the {@link StediClientConfig | constructor configuration interface}.
 */
export interface StediClientResolvedConfig extends StediClientResolvedConfigType {}

/**
 * The Stedi SDK — unified, typed access to Stedi's healthcare APIs.
 * @public
 */
export class StediClient extends __Client<
  __HttpHandlerOptions,
  ServiceInputTypes,
  ServiceOutputTypes,
  StediClientResolvedConfig
> {
  /**
   * The resolved configuration of StediClient class. This is resolved and normalized from the {@link StediClientConfig | constructor configuration interface}.
   */
  readonly config: StediClientResolvedConfig;

  constructor(...[configuration]: __CheckOptionalClientConfig<StediClientConfig>) {
    const _config_0 = __getRuntimeConfig(configuration || {});
    super(_config_0 as any);
    this.initConfig = _config_0;
    const _config_1 = resolveClientEndpointParameters(_config_0);
    const _config_2 = resolveUserAgentConfig(_config_1);
    const _config_3 = resolveRetryConfig(_config_2);
    const _config_4 = resolveHostHeaderConfig(_config_3);
    const _config_5 = resolveEndpointConfig(_config_4);
    const _config_6 = resolveHttpAuthSchemeConfig(_config_5);
    const _config_7 = resolveRuntimeExtensions(_config_6, configuration?.extensions || []);
    this.config = _config_7;
    this.middlewareStack.use(getSchemaSerdePlugin(this.config));
    this.middlewareStack.use(getUserAgentPlugin(this.config));
    this.middlewareStack.use(getStediUserAgentPlugin(this.config));
    this.middlewareStack.use(getRetryPlugin(this.config));
    this.middlewareStack.use(getContentLengthPlugin(this.config));
    this.middlewareStack.use(getHostHeaderPlugin(this.config));
    this.middlewareStack.use(getLoggerPlugin(this.config));
    this.middlewareStack.use(getRecursionDetectionPlugin(this.config));
    this.middlewareStack.use(
      getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: defaultStediHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: async (config: StediClientResolvedConfig) =>
          new DefaultIdentityProviderConfig({
            "smithy.api#httpApiKeyAuth": config.apiKey,
            "smithy.api#httpBearerAuth": config.token,
          }),
      })
    );
    this.middlewareStack.use(getHttpSigningPlugin(this.config));
  }

  /**
   * Destroy underlying resources, like sockets. It's usually not necessary to do this.
   * However in Node.js, it's best to explicitly shut down the client's agent when it is no longer needed.
   * Otherwise, sockets might stay open for quite a long time before the server terminates them.
   */
  destroy(): void {
    super.destroy();
  }
}
