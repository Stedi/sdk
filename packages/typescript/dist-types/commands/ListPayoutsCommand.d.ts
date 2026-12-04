import type { MetadataBearer as __MetadataBearer } from "@smithy/types";
import type { ListPayoutsInput, ListPayoutsOutput } from "../models/models_0";
/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListPayoutsCommand}.
 */
export interface ListPayoutsCommandInput extends ListPayoutsInput {
}
/**
 * @public
 *
 * The output of {@link ListPayoutsCommand}.
 */
export interface ListPayoutsCommandOutput extends ListPayoutsOutput, __MetadataBearer {
}
declare const ListPayoutsCommand_base: {
    new (input: ListPayoutsCommandInput): import("@smithy/core/client").CommandImpl<ListPayoutsCommandInput, ListPayoutsCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    new (...[input]: [] | [ListPayoutsCommandInput]): import("@smithy/core/client").CommandImpl<ListPayoutsCommandInput, ListPayoutsCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    getEndpointParameterInstructions(): import("@smithy/types").EndpointParameterInstructions;
};
/**
 * Lists the payouts to your external bank accounts, with optional filtering and pagination
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { StediClient, ListPayoutsCommand } from "@stedi/sdk"; // ES Modules import
 * // const { StediClient, ListPayoutsCommand } = require("@stedi/sdk"); // CommonJS import
 * // import type { StediClientConfig } from "@stedi/sdk";
 * const config = {}; // type is StediClientConfig
 * const client = new StediClient(config);
 * const input = { // ListPayoutsInput
 *   pageSize: Number("int"),
 *   pageToken: "STRING_VALUE",
 *   billingEntityId: "STRING_VALUE",
 *   externalBankAccountId: "STRING_VALUE",
 *   paymentId: "STRING_VALUE",
 *   status: "FAILED" || "IN_TRANSIT" || "PAID_OUT" || "PENDING",
 *   achTraceNumber: "STRING_VALUE",
 * };
 * const command = new ListPayoutsCommand(input);
 * const response = await client.send(command);
 * // { // ListPayoutsOutput
 * //   nextPageToken: "STRING_VALUE",
 * //   items: [ // Payouts // required
 * //     { // Payout
 * //       id: "STRING_VALUE", // required
 * //       amount: "STRING_VALUE", // required
 * //       bankAccountId: "STRING_VALUE", // required
 * //       billingEntityId: "STRING_VALUE", // required
 * //       externalBankAccountId: "STRING_VALUE", // required
 * //       status: "FAILED" || "IN_TRANSIT" || "PAID_OUT" || "PENDING", // required
 * //       transaction: { // PayoutTransaction Union: only one key present
 * //         ach: { // PayoutAchTransaction
 * //           acknowledgment: { // PayoutAchAcknowledgment
 * //             acknowledgedAt: new Date("TIMESTAMP"),
 * //           },
 * //           settlement: { // PayoutAchSettlement
 * //             settledAt: new Date("TIMESTAMP"),
 * //           },
 * //           submission: { // PayoutAchSubmission
 * //             effectiveDate: "STRING_VALUE",
 * //             expectedFundsSettlementAt: new Date("TIMESTAMP"),
 * //             expectedSettlementSchedule: "FUTURE_DATED" || "SAME_DAY",
 * //             submittedAt: new Date("TIMESTAMP"),
 * //           },
 * //           traceNumber: "STRING_VALUE",
 * //         },
 * //       },
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       audit: { // PayoutAudit
 * //         pendingAt: new Date("TIMESTAMP"), // required
 * //         inTransitAt: new Date("TIMESTAMP"),
 * //         paidOutAt: new Date("TIMESTAMP"),
 * //         failedAt: new Date("TIMESTAMP"),
 * //       },
 * //       paymentCount: Number("int"), // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListPayoutsCommandInput - {@link ListPayoutsCommandInput}
 * @returns {@link ListPayoutsCommandOutput}
 * @see {@link ListPayoutsCommandInput} for command's `input` shape.
 * @see {@link ListPayoutsCommandOutput} for command's `response` shape.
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
 * @example List payouts
 * ```javascript
 * // Payouts are returned newest first, ordered by creation date.
 * const input = { /* empty *\/ };
 * const command = new ListPayoutsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       amount: "312.00",
 *       audit: {
 *         failedAt: "2026-04-07T14:20:00Z",
 *         inTransitAt: "2026-04-07T09:45:00Z",
 *         pendingAt: "2026-04-07T09:00:00Z"
 *       },
 *       bankAccountId: "bnk_a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       createdAt: "2026-04-07T09:00:00Z",
 *       externalBankAccountId: "eba_f1e2d3c4-b5a6-4f7e-8d9c-0b1a2f3e4d5c",
 *       id: "pyt_c4d5e6f7-a8b9-4c0d-8e1f-2a3b4c5d6e7f",
 *       paymentCount: 1,
 *       status: "FAILED",
 *       transaction: {
 *         ach: {
 *           acknowledgment: {
 *             acknowledgedAt: "2026-04-07T09:45:00Z"
 *           },
 *           submission: {
 *             effectiveDate: "2026-04-07",
 *             expectedFundsSettlementAt: "2026-04-07T17:00:00Z",
 *             expectedSettlementSchedule: "SAME_DAY",
 *             submittedAt: "2026-04-07T09:15:00Z"
 *           },
 *           traceNumber: "021000021234569"
 *         }
 *       },
 *       updatedAt: "2026-04-07T14:20:00Z"
 *     },
 *     {
 *       amount: "1250.00",
 *       audit: {
 *         pendingAt: "2026-04-04T12:06:00Z"
 *       },
 *       bankAccountId: "bnk_a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       createdAt: "2026-04-04T12:06:00Z",
 *       externalBankAccountId: "eba_f1e2d3c4-b5a6-4f7e-8d9c-0b1a2f3e4d5c",
 *       id: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2911",
 *       paymentCount: 1,
 *       status: "PENDING",
 *       transaction: {
 *         ach: {
 *           submission: {
 *             effectiveDate: "2026-04-04",
 *             expectedFundsSettlementAt: "2026-04-04T17:00:00Z",
 *             expectedSettlementSchedule: "SAME_DAY",
 *             submittedAt: "2026-04-04T12:30:00Z"
 *           },
 *           traceNumber: "021000021234565"
 *         }
 *       },
 *       updatedAt: "2026-04-04T12:30:00Z"
 *     },
 *     {
 *       amount: "1042.75",
 *       audit: {
 *         inTransitAt: "2026-04-04T13:00:00Z",
 *         paidOutAt: "2026-04-04T17:00:00Z",
 *         pendingAt: "2026-04-04T12:00:00Z"
 *       },
 *       bankAccountId: "bnk_b1a2c3d5-e5f6-4a7b-8c9d-0e1f2a3b235d",
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       createdAt: "2026-04-04T12:00:00Z",
 *       externalBankAccountId: "eba_f1e2d3c4-b5a6-4f7e-8d9c-0b1a2f3e4d5c",
 *       id: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2912",
 *       paymentCount: 1,
 *       status: "PAID_OUT",
 *       transaction: {
 *         ach: {
 *           acknowledgment: {
 *             acknowledgedAt: "2026-04-04T13:00:00Z"
 *           },
 *           settlement: {
 *             settledAt: "2026-04-04T17:00:00Z"
 *           },
 *           submission: {
 *             effectiveDate: "2026-04-04",
 *             expectedFundsSettlementAt: "2026-04-04T17:00:00Z",
 *             expectedSettlementSchedule: "SAME_DAY",
 *             submittedAt: "2026-04-04T12:30:00Z"
 *           },
 *           traceNumber: "021000021234568"
 *         }
 *       },
 *       updatedAt: "2026-04-04T17:00:00Z"
 *     },
 *     {
 *       amount: "521.45",
 *       audit: {
 *         inTransitAt: "2026-04-04T13:00:00Z",
 *         pendingAt: "2026-04-04T12:00:00Z"
 *       },
 *       bankAccountId: "bnk_b1a2c3d5-e5f6-4a7b-8c9d-0e1f2a3b235d",
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       createdAt: "2026-04-04T12:00:00Z",
 *       externalBankAccountId: "eba_f1e2d3c4-b5a6-4f7e-8d9c-0b1a2f3e4d5c",
 *       id: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2910",
 *       paymentCount: 1,
 *       status: "IN_TRANSIT",
 *       transaction: {
 *         ach: {
 *           acknowledgment: {
 *             acknowledgedAt: "2026-04-04T13:00:00Z"
 *           },
 *           submission: {
 *             effectiveDate: "2026-04-04",
 *             expectedFundsSettlementAt: "2026-04-04T17:00:00Z",
 *             expectedSettlementSchedule: "SAME_DAY",
 *             submittedAt: "2026-04-04T12:30:00Z"
 *           },
 *           traceNumber: "021000021234566"
 *         }
 *       },
 *       updatedAt: "2026-04-04T13:00:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example List payouts for a billing entity
 * ```javascript
 * // Filters combine, so this returns only the payouts for one billing entity that are `PAID_OUT`.
 * const input = {
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   pageSize: 25,
 *   status: "PAID_OUT"
 * };
 * const command = new ListPayoutsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       amount: "1042.75",
 *       audit: {
 *         inTransitAt: "2026-04-04T13:00:00Z",
 *         paidOutAt: "2026-04-04T17:00:00Z",
 *         pendingAt: "2026-04-04T12:00:00Z"
 *       },
 *       bankAccountId: "bnk_b1a2c3d5-e5f6-4a7b-8c9d-0e1f2a3b235d",
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       createdAt: "2026-04-04T12:00:00Z",
 *       externalBankAccountId: "eba_f1e2d3c4-b5a6-4f7e-8d9c-0b1a2f3e4d5c",
 *       id: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2912",
 *       paymentCount: 1,
 *       status: "PAID_OUT",
 *       transaction: {
 *         ach: {
 *           acknowledgment: {
 *             acknowledgedAt: "2026-04-04T13:00:00Z"
 *           },
 *           settlement: {
 *             settledAt: "2026-04-04T17:00:00Z"
 *           },
 *           submission: {
 *             effectiveDate: "2026-04-04",
 *             expectedFundsSettlementAt: "2026-04-04T17:00:00Z",
 *             expectedSettlementSchedule: "SAME_DAY",
 *             submittedAt: "2026-04-04T12:30:00Z"
 *           },
 *           traceNumber: "021000021234568"
 *         }
 *       },
 *       updatedAt: "2026-04-04T17:00:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example List the payouts for a payment
 * ```javascript
 * // Filter by `paymentId` to find the payouts that sent a payment's funds to the external bank account.
 * const input = {
 *   paymentId: "pay_9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f"
 * };
 * const command = new ListPayoutsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       amount: "1250.00",
 *       audit: {
 *         pendingAt: "2026-04-04T12:06:00Z"
 *       },
 *       bankAccountId: "bnk_a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *       billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *       createdAt: "2026-04-04T12:06:00Z",
 *       externalBankAccountId: "eba_f1e2d3c4-b5a6-4f7e-8d9c-0b1a2f3e4d5c",
 *       id: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2911",
 *       paymentCount: 1,
 *       status: "PENDING",
 *       transaction: {
 *         ach: {
 *           submission: {
 *             effectiveDate: "2026-04-04",
 *             expectedFundsSettlementAt: "2026-04-04T17:00:00Z",
 *             expectedSettlementSchedule: "SAME_DAY",
 *             submittedAt: "2026-04-04T12:30:00Z"
 *           },
 *           traceNumber: "021000021234565"
 *         }
 *       },
 *       updatedAt: "2026-04-04T12:30:00Z"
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
 * const command = new ListPayoutsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export declare class ListPayoutsCommand extends ListPayoutsCommand_base {
    /** @internal type navigation helper, not in runtime. */
    protected static __types: {
        api: {
            input: ListPayoutsInput;
            output: ListPayoutsOutput;
        };
        sdk: {
            input: ListPayoutsCommandInput;
            output: ListPayoutsCommandOutput;
        };
    };
}
