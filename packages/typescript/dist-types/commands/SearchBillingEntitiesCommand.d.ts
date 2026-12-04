import type { MetadataBearer as __MetadataBearer } from "@smithy/types";
import type { SearchBillingEntitiesInput, SearchBillingEntitiesOutput } from "../models/models_0";
/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchBillingEntitiesCommand}.
 */
export interface SearchBillingEntitiesCommandInput extends SearchBillingEntitiesInput {
}
/**
 * @public
 *
 * The output of {@link SearchBillingEntitiesCommand}.
 */
export interface SearchBillingEntitiesCommandOutput extends SearchBillingEntitiesOutput, __MetadataBearer {
}
declare const SearchBillingEntitiesCommand_base: {
    new (input: SearchBillingEntitiesCommandInput): import("@smithy/core/client").CommandImpl<SearchBillingEntitiesCommandInput, SearchBillingEntitiesCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    new (...[input]: [] | [SearchBillingEntitiesCommandInput]): import("@smithy/core/client").CommandImpl<SearchBillingEntitiesCommandInput, SearchBillingEntitiesCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    getEndpointParameterInstructions(): import("@smithy/types").EndpointParameterInstructions;
};
/**
 * Lists the billing entities in your Stedi account, with an optional tax ID filter and pagination
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { StediClient, SearchBillingEntitiesCommand } from "@stedi/sdk"; // ES Modules import
 * // const { StediClient, SearchBillingEntitiesCommand } = require("@stedi/sdk"); // CommonJS import
 * // import type { StediClientConfig } from "@stedi/sdk";
 * const config = {}; // type is StediClientConfig
 * const client = new StediClient(config);
 * const input = { // SearchBillingEntitiesInput
 *   pageToken: "STRING_VALUE",
 *   pageSize: Number("int"),
 *   taxId: "STRING_VALUE",
 * };
 * const command = new SearchBillingEntitiesCommand(input);
 * const response = await client.send(command);
 * // { // SearchBillingEntitiesOutput
 * //   nextPageToken: "STRING_VALUE",
 * //   items: [ // BillingEntitySummaries // required
 * //     { // BillingEntitySummary
 * //       id: "STRING_VALUE", // required
 * //       taxEntityId: "STRING_VALUE",
 * //       dbaName: "STRING_VALUE",
 * //       structure: { // EntityStructure Union: only one key present
 * //         organization: { // OrganizationName
 * //           name: "STRING_VALUE", // required
 * //         },
 * //         soleProprietor: { // SoleProprietorName
 * //           firstName: "STRING_VALUE", // required
 * //           lastName: "STRING_VALUE", // required
 * //         },
 * //       },
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       capabilities: [ // BillingEntityCapabilities // required
 * //         "PAYMENT" || "PAYOUT",
 * //       ],
 * //       onboardingAttemptId: "STRING_VALUE",
 * //       taxId: { // BillingEntityTaxId Union: only one key present
 * //         ein: "STRING_VALUE",
 * //         ssn: "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param SearchBillingEntitiesCommandInput - {@link SearchBillingEntitiesCommandInput}
 * @returns {@link SearchBillingEntitiesCommandOutput}
 * @see {@link SearchBillingEntitiesCommandInput} for command's `input` shape.
 * @see {@link SearchBillingEntitiesCommandOutput} for command's `response` shape.
 * @see {@link StediClientResolvedConfig | config} for StediClient's `config` shape.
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
 * @example Find a billing entity by EIN
 * ```javascript
 * //
 * const input = {
 *   taxId: "123456789"
 * };
 * const command = new SearchBillingEntitiesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       capabilities: [
 *         "PAYMENT",
 *         "PAYOUT"
 *       ],
 *       createdAt: "2026-03-01T10:00:00Z",
 *       dbaName: "Acme Family Medicine",
 *       id: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       onboardingAttemptId: "onb_2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e",
 *       structure: {
 *         organization: {
 *           name: "Acme Medical Group LLC"
 *         }
 *       },
 *       taxId: {
 *         ein: "123456789"
 *       },
 *       updatedAt: "2026-04-04T12:00:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example Find a sole proprietor by SSN
 * ```javascript
 * // You search with the full SSN. The response masks all but its last 4 digits.
 * const input = {
 *   taxId: "987654321"
 * };
 * const command = new SearchBillingEntitiesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       capabilities: [
 *         "PAYMENT"
 *       ],
 *       createdAt: "2026-04-02T15:30:00Z",
 *       id: "bil_7d8e9f0a-1b2c-4d3e-8f4a-5b6c7d8e9f0a",
 *       onboardingAttemptId: "onb_4d5e6f7a-8b9c-4d0e-8f1a-2b3c4d5e6f7a",
 *       structure: {
 *         soleProprietor: {
 *           firstName: "Jane",
 *           lastName: "Doe"
 *         }
 *       },
 *       taxId: {
 *         ssn: "*****4321"
 *       },
 *       updatedAt: "2026-04-02T15:30:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example Page through every billing entity
 * ```javascript
 * // Send `pageSize` and `pageToken` in the request body, next to `taxId`. Without `taxId`, Stedi returns every billing entity in your account, newest first by creation date.
 * const input = {
 *   pageSize: 2
 * };
 * const command = new SearchBillingEntitiesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       capabilities: [
 *         "PAYMENT"
 *       ],
 *       createdAt: "2026-04-02T15:30:00Z",
 *       id: "bil_7d8e9f0a-1b2c-4d3e-8f4a-5b6c7d8e9f0a",
 *       onboardingAttemptId: "onb_4d5e6f7a-8b9c-4d0e-8f1a-2b3c4d5e6f7a",
 *       structure: {
 *         soleProprietor: {
 *           firstName: "Jane",
 *           lastName: "Doe"
 *         }
 *       },
 *       taxId: {
 *         ssn: "*****4321"
 *       },
 *       updatedAt: "2026-04-02T15:30:00Z"
 *     },
 *     {
 *       capabilities: [
 *         "PAYMENT",
 *         "PAYOUT"
 *       ],
 *       createdAt: "2026-03-01T10:00:00Z",
 *       dbaName: "Acme Family Medicine",
 *       id: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       onboardingAttemptId: "onb_2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e",
 *       structure: {
 *         organization: {
 *           name: "Acme Medical Group LLC"
 *         }
 *       },
 *       taxId: {
 *         ein: "123456789"
 *       },
 *       updatedAt: "2026-04-04T12:00:00Z"
 *     }
 *   ],
 *   nextPageToken: "McVPKfSSHLFr4wob_6Yp0GQJsEKYOf67E8cTh1Cl4Dx6yRxroalK-C3LGhv_pnjSNA3-Qc8g4-9ykBWQVPTtbmffT2L13lixPsRMWPbmL4NjDL8P"
 * }
 * *\/
 * ```
 *
 * @example Get the next page of billing entities
 * ```javascript
 * // Send the `nextPageToken` value from the previous response as `pageToken` in the request body. The last page has no `nextPageToken`.
 * const input = {
 *   pageSize: 2,
 *   pageToken: "McVPKfSSHLFr4wob_6Yp0GQJsEKYOf67E8cTh1Cl4Dx6yRxroalK-C3LGhv_pnjSNA3-Qc8g4-9ykBWQVPTtbmffT2L13lixPsRMWPbmL4NjDL8P"
 * };
 * const command = new SearchBillingEntitiesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       capabilities: [
 *         "PAYMENT"
 *       ],
 *       createdAt: "2026-02-10T14:00:00Z",
 *       id: "bil_3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f",
 *       onboardingAttemptId: "onb_5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b",
 *       structure: {
 *         organization: {
 *           name: "Riverside Pediatrics PC"
 *         }
 *       },
 *       taxId: {
 *         ein: "234567890"
 *       },
 *       updatedAt: "2026-02-10T14:00:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example Invalid tax ID
 * ```javascript
 * // Stedi returns `ValidationException` when a property breaks its constraints, such as a `taxId` that contains dashes. `fieldList` names each invalid property.
 * const input = {
 *   taxId: "98-7654321"
 * };
 * const command = new SearchBillingEntitiesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export declare class SearchBillingEntitiesCommand extends SearchBillingEntitiesCommand_base {
    /** @internal type navigation helper, not in runtime. */
    protected static __types: {
        api: {
            input: SearchBillingEntitiesInput;
            output: SearchBillingEntitiesOutput;
        };
        sdk: {
            input: SearchBillingEntitiesCommandInput;
            output: SearchBillingEntitiesCommandOutput;
        };
    };
}
