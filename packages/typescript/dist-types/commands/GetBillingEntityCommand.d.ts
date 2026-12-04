import type { MetadataBearer as __MetadataBearer } from "@smithy/types";
import type { GetBillingEntityInput, GetBillingEntityOutput } from "../models/models_0";
/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetBillingEntityCommand}.
 */
export interface GetBillingEntityCommandInput extends GetBillingEntityInput {
}
/**
 * @public
 *
 * The output of {@link GetBillingEntityCommand}.
 */
export interface GetBillingEntityCommandOutput extends GetBillingEntityOutput, __MetadataBearer {
}
declare const GetBillingEntityCommand_base: {
    new (input: GetBillingEntityCommandInput): import("@smithy/core/client").CommandImpl<GetBillingEntityCommandInput, GetBillingEntityCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    new (input: GetBillingEntityCommandInput): import("@smithy/core/client").CommandImpl<GetBillingEntityCommandInput, GetBillingEntityCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    getEndpointParameterInstructions(): import("@smithy/types").EndpointParameterInstructions;
};
/**
 * Retrieves a billing entity, including its legal structure and name, tax ID, and capabilities
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { StediClient, GetBillingEntityCommand } from "@stedi/sdk"; // ES Modules import
 * // const { StediClient, GetBillingEntityCommand } = require("@stedi/sdk"); // CommonJS import
 * // import type { StediClientConfig } from "@stedi/sdk";
 * const config = {}; // type is StediClientConfig
 * const client = new StediClient(config);
 * const input = { // GetBillingEntityInput
 *   billingEntityId: "STRING_VALUE", // required
 * };
 * const command = new GetBillingEntityCommand(input);
 * const response = await client.send(command);
 * // { // GetBillingEntityOutput
 * //   id: "STRING_VALUE", // required
 * //   taxEntityId: "STRING_VALUE",
 * //   dbaName: "STRING_VALUE",
 * //   structure: { // EntityStructure Union: only one key present
 * //     organization: { // OrganizationName
 * //       name: "STRING_VALUE", // required
 * //     },
 * //     soleProprietor: { // SoleProprietorName
 * //       firstName: "STRING_VALUE", // required
 * //       lastName: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   capabilities: [ // BillingEntityCapabilities // required
 * //     "PAYMENT" || "PAYOUT",
 * //   ],
 * //   onboardingAttemptId: "STRING_VALUE",
 * //   taxId: { // BillingEntityTaxId Union: only one key present
 * //     ein: "STRING_VALUE",
 * //     ssn: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetBillingEntityCommandInput - {@link GetBillingEntityCommandInput}
 * @returns {@link GetBillingEntityCommandOutput}
 * @see {@link GetBillingEntityCommandInput} for command's `input` shape.
 * @see {@link GetBillingEntityCommandOutput} for command's `response` shape.
 * @see {@link StediClientResolvedConfig | config} for StediClient's `config` shape.
 *
 * @throws {@link NotFoundException} (client fault)
 *  The requested resource does not exist.
 *
 * @throws {@link ValidationException} (client fault)
 *  A standard error for input validation failures.
 * This should be thrown by services when a member of the input structure
 * falls outside of the modeled or documented constraints.
 *
 * @throws {@link StediServiceException}
 * <p>Base exception class for all service exceptions from Stedi service.</p>
 *
 *
 * @example Get a billing entity
 * ```javascript
 * //
 * const input = {
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53"
 * };
 * const command = new GetBillingEntityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   capabilities: [
 *     "PAYMENT",
 *     "PAYOUT"
 *   ],
 *   createdAt: "2026-03-01T10:00:00Z",
 *   dbaName: "Acme Family Medicine",
 *   id: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   onboardingAttemptId: "onb_2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e",
 *   structure: {
 *     organization: {
 *       name: "Acme Medical Group LLC"
 *     }
 *   },
 *   taxId: {
 *     ein: "123456789"
 *   },
 *   updatedAt: "2026-04-04T12:00:00Z"
 * }
 * *\/
 * ```
 *
 * @example Get a sole proprietor billing entity without payouts
 * ```javascript
 * // A sole proprietor has a `soleProprietor` structure, and Stedi masks all but the last 4 digits of their SSN in `taxId.ssn`. `capabilities` gains `PAYOUT` once the entity links an active external bank account.
 * const input = {
 *   billingEntityId: "bil_7d8e9f0a-1b2c-4d3e-8f4a-5b6c7d8e9f0a"
 * };
 * const command = new GetBillingEntityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   capabilities: [
 *     "PAYMENT"
 *   ],
 *   createdAt: "2026-04-02T15:30:00Z",
 *   id: "bil_7d8e9f0a-1b2c-4d3e-8f4a-5b6c7d8e9f0a",
 *   onboardingAttemptId: "onb_4d5e6f7a-8b9c-4d0e-8f1a-2b3c4d5e6f7a",
 *   structure: {
 *     soleProprietor: {
 *       firstName: "Jane",
 *       lastName: "Doe"
 *     }
 *   },
 *   taxId: {
 *     ssn: "*****4321"
 *   },
 *   updatedAt: "2026-04-02T15:30:00Z"
 * }
 * *\/
 * ```
 *
 * @example Billing entity not found
 * ```javascript
 * // Stedi returns `NotFoundException` when no billing entity has this identifier.
 * const input = {
 *   billingEntityId: "bil_00000000-0000-4000-8000-000000000000"
 * };
 * const command = new GetBillingEntityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export declare class GetBillingEntityCommand extends GetBillingEntityCommand_base {
    /** @internal type navigation helper, not in runtime. */
    protected static __types: {
        api: {
            input: GetBillingEntityInput;
            output: GetBillingEntityOutput;
        };
        sdk: {
            input: GetBillingEntityCommandInput;
            output: GetBillingEntityCommandOutput;
        };
    };
}
