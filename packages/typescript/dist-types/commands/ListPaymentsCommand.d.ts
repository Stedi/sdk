import type { MetadataBearer as __MetadataBearer } from "@smithy/types";
import type { ListPaymentsInput, ListPaymentsOutput } from "../models/models_0";
/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListPaymentsCommand}.
 */
export interface ListPaymentsCommandInput extends ListPaymentsInput {
}
/**
 * @public
 *
 * The output of {@link ListPaymentsCommand}.
 */
export interface ListPaymentsCommandOutput extends ListPaymentsOutput, __MetadataBearer {
}
declare const ListPaymentsCommand_base: {
    new (input: ListPaymentsCommandInput): import("@smithy/core/client").CommandImpl<ListPaymentsCommandInput, ListPaymentsCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    new (...[input]: [] | [ListPaymentsCommandInput]): import("@smithy/core/client").CommandImpl<ListPaymentsCommandInput, ListPaymentsCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    getEndpointParameterInstructions(): import("@smithy/types").EndpointParameterInstructions;
};
/**
 * Lists the payments to your account, with optional filtering and pagination
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { StediClient, ListPaymentsCommand } from "@stedi/sdk"; // ES Modules import
 * // const { StediClient, ListPaymentsCommand } = require("@stedi/sdk"); // CommonJS import
 * // import type { StediClientConfig } from "@stedi/sdk";
 * const config = {}; // type is StediClientConfig
 * const client = new StediClient(config);
 * const input = { // ListPaymentsInput
 *   pageSize: Number("int"),
 *   pageToken: "STRING_VALUE",
 *   billingEntityId: "STRING_VALUE",
 *   payoutId: "STRING_VALUE",
 *   checkDepositId: "STRING_VALUE",
 *   checkNumber: "STRING_VALUE",
 *   status: "FAILED" || "PENDING" || "SETTLED",
 *   achTraceNumber: "STRING_VALUE",
 *   reassociationTraceNumber: "STRING_VALUE",
 *   transactionPurpose: "PAYMENT" || "VERIFICATION",
 * };
 * const command = new ListPaymentsCommand(input);
 * const response = await client.send(command);
 * // { // ListPaymentsOutput
 * //   nextPageToken: "STRING_VALUE",
 * //   items: [ // Payments // required
 * //     { // Payment
 * //       id: "STRING_VALUE", // required
 * //       amount: "STRING_VALUE", // required
 * //       billingEntityId: "STRING_VALUE", // required
 * //       transaction: { // PaymentTransaction Union: only one key present
 * //         ach: { // PaymentAchTransaction
 * //           acceptance: { // PaymentAchAcceptance
 * //             acceptedAt: new Date("TIMESTAMP"), // required
 * //           },
 * //           automaticallyResolvesAt: new Date("TIMESTAMP"), // required
 * //           effectiveDate: "STRING_VALUE", // required
 * //           settlement: { // PaymentAchSettlement
 * //             expectedFundsSettlementAt: new Date("TIMESTAMP"), // required
 * //             schedule: "FUTURE_DATED" || "SAME_DAY", // required
 * //           },
 * //           traceNumber: "STRING_VALUE", // required
 * //         },
 * //         check: { // PaymentCheckTransaction
 * //           checkDepositId: "STRING_VALUE", // required
 * //           checkNumber: "STRING_VALUE",
 * //         },
 * //       },
 * //       companyName: "STRING_VALUE",
 * //       description: "STRING_VALUE",
 * //       status: "FAILED" || "PENDING" || "SETTLED", // required
 * //       transactionPurpose: "PAYMENT" || "VERIFICATION", // required
 * //       reassociationTraceNumber: "STRING_VALUE",
 * //       reassociationTraceSegment: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       audit: { // PaymentAudit
 * //         failedAt: new Date("TIMESTAMP"),
 * //         pendingAt: new Date("TIMESTAMP"), // required
 * //         settledAt: new Date("TIMESTAMP"),
 * //       },
 * //       payoutCount: Number("int"), // required
 * //       payer: { // PaymentPayerSummary
 * //         name: "STRING_VALUE", // required
 * //         stediPayerId: "STRING_VALUE", // required
 * //       },
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListPaymentsCommandInput - {@link ListPaymentsCommandInput}
 * @returns {@link ListPaymentsCommandOutput}
 * @see {@link ListPaymentsCommandInput} for command's `input` shape.
 * @see {@link ListPaymentsCommandOutput} for command's `response` shape.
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
 * @example List payments
 * ```javascript
 * // Payments are returned newest first, ordered by creation date.
 * const input = {
 *   pageSize: 3
 * };
 * const command = new ListPaymentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       amount: "2400.00",
 *       audit: {
 *         pendingAt: "2026-04-08T08:00:00Z"
 *       },
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       companyName: "AETNA HEALTH INC",
 *       createdAt: "2026-04-08T08:00:00Z",
 *       description: "HCCLAIMPMT",
 *       id: "pay_3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d",
 *       payer: {
 *         name: "Aetna",
 *         stediPayerId: "HPQRS"
 *       },
 *       payoutCount: 0,
 *       reassociationTraceNumber: "REASSO789",
 *       reassociationTraceSegment: "TRN*1*REASSO789*1234567890~",
 *       status: "PENDING",
 *       transaction: {
 *         ach: {
 *           automaticallyResolvesAt: "2026-04-10T14:30:00Z",
 *           effectiveDate: "2026-04-10",
 *           settlement: {
 *             expectedFundsSettlementAt: "2026-04-10T14:30:00Z",
 *             schedule: "FUTURE_DATED"
 *           },
 *           traceNumber: "021000021234570"
 *         }
 *       },
 *       transactionPurpose: "PAYMENT",
 *       updatedAt: "2026-04-08T08:00:00Z"
 *     },
 *     {
 *       amount: "875.25",
 *       audit: {
 *         pendingAt: "2026-04-05T09:15:00Z"
 *       },
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       createdAt: "2026-04-05T09:15:00Z",
 *       id: "pay_1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
 *       payoutCount: 0,
 *       reassociationTraceNumber: "10482",
 *       status: "PENDING",
 *       transaction: {
 *         check: {
 *           checkDepositId: "chk_7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d",
 *           checkNumber: "10482"
 *         }
 *       },
 *       transactionPurpose: "PAYMENT",
 *       updatedAt: "2026-04-05T09:15:00Z"
 *     },
 *     {
 *       amount: "1250.00",
 *       audit: {
 *         pendingAt: "2026-04-04T12:00:00Z",
 *         settledAt: "2026-04-04T12:05:00Z"
 *       },
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       companyName: "AETNA HEALTH INC",
 *       createdAt: "2026-04-04T12:00:00Z",
 *       description: "HCCLAIMPMT",
 *       id: "pay_9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
 *       payer: {
 *         name: "Aetna",
 *         stediPayerId: "HPQRS"
 *       },
 *       payoutCount: 1,
 *       reassociationTraceNumber: "REASSO456",
 *       reassociationTraceSegment: "TRN*1*REASSO456*1234567890~",
 *       status: "SETTLED",
 *       transaction: {
 *         ach: {
 *           acceptance: {
 *             acceptedAt: "2026-04-04T12:05:00Z"
 *           },
 *           automaticallyResolvesAt: "2026-04-04T14:30:00Z",
 *           effectiveDate: "2026-04-04",
 *           settlement: {
 *             expectedFundsSettlementAt: "2026-04-04T14:30:00Z",
 *             schedule: "SAME_DAY"
 *           },
 *           traceNumber: "021000021234567"
 *         }
 *       },
 *       transactionPurpose: "PAYMENT",
 *       updatedAt: "2026-04-04T12:06:00Z"
 *     }
 *   ],
 *   nextPageToken: "eyJpZCI6InBheV85ZjhlN2Q2Yy01YjRhLTRjM2QtOGUyZi0xYTBiOWM4ZDdlNmYifQ"
 * }
 * *\/
 * ```
 *
 * @example List payments for a billing entity
 * ```javascript
 * // Filters combine, so this returns only the payments for one billing entity that are `SETTLED`.
 * const input = {
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   pageSize: 50,
 *   status: "SETTLED"
 * };
 * const command = new ListPaymentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       amount: "1250.00",
 *       audit: {
 *         pendingAt: "2026-04-04T12:00:00Z",
 *         settledAt: "2026-04-04T12:05:00Z"
 *       },
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       companyName: "AETNA HEALTH INC",
 *       createdAt: "2026-04-04T12:00:00Z",
 *       description: "HCCLAIMPMT",
 *       id: "pay_9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
 *       payer: {
 *         name: "Aetna",
 *         stediPayerId: "HPQRS"
 *       },
 *       payoutCount: 1,
 *       reassociationTraceNumber: "REASSO456",
 *       reassociationTraceSegment: "TRN*1*REASSO456*1234567890~",
 *       status: "SETTLED",
 *       transaction: {
 *         ach: {
 *           acceptance: {
 *             acceptedAt: "2026-04-04T12:05:00Z"
 *           },
 *           automaticallyResolvesAt: "2026-04-04T14:30:00Z",
 *           effectiveDate: "2026-04-04",
 *           settlement: {
 *             expectedFundsSettlementAt: "2026-04-04T14:30:00Z",
 *             schedule: "SAME_DAY"
 *           },
 *           traceNumber: "021000021234567"
 *         }
 *       },
 *       transactionPurpose: "PAYMENT",
 *       updatedAt: "2026-04-04T12:06:00Z"
 *     },
 *     {
 *       amount: "1500.00",
 *       audit: {
 *         pendingAt: "2026-04-03T09:20:00Z",
 *         settledAt: "2026-04-08T15:00:00Z"
 *       },
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       createdAt: "2026-04-03T09:20:00Z",
 *       id: "pay_8b9c0d1e-2f3a-4b5c-8d6e-7f8a9b0c1d2e",
 *       payoutCount: 1,
 *       reassociationTraceNumber: "10483",
 *       status: "SETTLED",
 *       transaction: {
 *         check: {
 *           checkDepositId: "chk_8c9d0e1f-2a3b-4c4d-8e5f-6a7b8c9d0e1f",
 *           checkNumber: "10483"
 *         }
 *       },
 *       transactionPurpose: "PAYMENT",
 *       updatedAt: "2026-04-08T15:00:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example List the payments in a payout
 * ```javascript
 * // Filter by `payoutId` to find the payments included in a payout.
 * const input = {
 *   payoutId: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2911"
 * };
 * const command = new ListPaymentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       amount: "1250.00",
 *       audit: {
 *         pendingAt: "2026-04-04T12:00:00Z",
 *         settledAt: "2026-04-04T12:05:00Z"
 *       },
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       companyName: "AETNA HEALTH INC",
 *       createdAt: "2026-04-04T12:00:00Z",
 *       description: "HCCLAIMPMT",
 *       id: "pay_9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
 *       payer: {
 *         name: "Aetna",
 *         stediPayerId: "HPQRS"
 *       },
 *       payoutCount: 1,
 *       reassociationTraceNumber: "REASSO456",
 *       reassociationTraceSegment: "TRN*1*REASSO456*1234567890~",
 *       status: "SETTLED",
 *       transaction: {
 *         ach: {
 *           acceptance: {
 *             acceptedAt: "2026-04-04T12:05:00Z"
 *           },
 *           automaticallyResolvesAt: "2026-04-04T14:30:00Z",
 *           effectiveDate: "2026-04-04",
 *           settlement: {
 *             expectedFundsSettlementAt: "2026-04-04T14:30:00Z",
 *             schedule: "SAME_DAY"
 *           },
 *           traceNumber: "021000021234567"
 *         }
 *       },
 *       transactionPurpose: "PAYMENT",
 *       updatedAt: "2026-04-04T12:06:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example List verification transactions
 * ```javascript
 * // The results include `VERIFICATION` transactions only when you filter for them with `transactionPurpose`.
 * const input = {
 *   transactionPurpose: "VERIFICATION"
 * };
 * const command = new ListPaymentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       amount: "0.02",
 *       audit: {
 *         pendingAt: "2026-04-03T08:00:00Z",
 *         settledAt: "2026-04-03T10:45:00Z"
 *       },
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       companyName: "AETNA HEALTH INC",
 *       createdAt: "2026-04-03T08:00:00Z",
 *       id: "pay_5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b",
 *       payer: {
 *         name: "Aetna",
 *         stediPayerId: "HPQRS"
 *       },
 *       payoutCount: 0,
 *       status: "SETTLED",
 *       transaction: {
 *         ach: {
 *           acceptance: {
 *             acceptedAt: "2026-04-03T10:45:00Z"
 *           },
 *           automaticallyResolvesAt: "2026-04-03T10:45:00Z",
 *           effectiveDate: "2026-04-03",
 *           settlement: {
 *             expectedFundsSettlementAt: "2026-04-03T10:45:00Z",
 *             schedule: "SAME_DAY"
 *           },
 *           traceNumber: "021000029876543"
 *         }
 *       },
 *       transactionPurpose: "VERIFICATION",
 *       updatedAt: "2026-04-03T10:45:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example Invalid page size
 * ```javascript
 * // Stedi returns `ValidationException` when a parameter breaks its constraints, such as a `pageSize` above 500. `fieldList` names each invalid parameter.
 * const input = {
 *   pageSize: 1000
 * };
 * const command = new ListPaymentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export declare class ListPaymentsCommand extends ListPaymentsCommand_base {
    /** @internal type navigation helper, not in runtime. */
    protected static __types: {
        api: {
            input: ListPaymentsInput;
            output: ListPaymentsOutput;
        };
        sdk: {
            input: ListPaymentsCommandInput;
            output: ListPaymentsCommandOutput;
        };
    };
}
