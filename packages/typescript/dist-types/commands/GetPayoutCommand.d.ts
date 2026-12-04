import type { MetadataBearer as __MetadataBearer } from "@smithy/types";
import type { GetPayoutInput, GetPayoutOutput } from "../models/models_0";
/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPayoutCommand}.
 */
export interface GetPayoutCommandInput extends GetPayoutInput {
}
/**
 * @public
 *
 * The output of {@link GetPayoutCommand}.
 */
export interface GetPayoutCommandOutput extends GetPayoutOutput, __MetadataBearer {
}
declare const GetPayoutCommand_base: {
    new (input: GetPayoutCommandInput): import("@smithy/core/client").CommandImpl<GetPayoutCommandInput, GetPayoutCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    new (input: GetPayoutCommandInput): import("@smithy/core/client").CommandImpl<GetPayoutCommandInput, GetPayoutCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    getEndpointParameterInstructions(): import("@smithy/types").EndpointParameterInstructions;
};
/**
 * Retrieves a payout, including its status, amount, and ACH transfer details
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { StediClient, GetPayoutCommand } from "@stedi/sdk"; // ES Modules import
 * // const { StediClient, GetPayoutCommand } = require("@stedi/sdk"); // CommonJS import
 * // import type { StediClientConfig } from "@stedi/sdk";
 * const config = {}; // type is StediClientConfig
 * const client = new StediClient(config);
 * const input = { // GetPayoutInput
 *   payoutId: "STRING_VALUE", // required
 * };
 * const command = new GetPayoutCommand(input);
 * const response = await client.send(command);
 * // { // GetPayoutOutput
 * //   id: "STRING_VALUE", // required
 * //   amount: "STRING_VALUE", // required
 * //   bankAccountId: "STRING_VALUE", // required
 * //   billingEntityId: "STRING_VALUE", // required
 * //   externalBankAccountId: "STRING_VALUE", // required
 * //   status: "FAILED" || "IN_TRANSIT" || "PAID_OUT" || "PENDING", // required
 * //   transaction: { // PayoutTransaction Union: only one key present
 * //     ach: { // PayoutAchTransaction
 * //       acknowledgment: { // PayoutAchAcknowledgment
 * //         acknowledgedAt: new Date("TIMESTAMP"),
 * //       },
 * //       settlement: { // PayoutAchSettlement
 * //         settledAt: new Date("TIMESTAMP"),
 * //       },
 * //       submission: { // PayoutAchSubmission
 * //         effectiveDate: "STRING_VALUE",
 * //         expectedFundsSettlementAt: new Date("TIMESTAMP"),
 * //         expectedSettlementSchedule: "FUTURE_DATED" || "SAME_DAY",
 * //         submittedAt: new Date("TIMESTAMP"),
 * //       },
 * //       traceNumber: "STRING_VALUE",
 * //     },
 * //   },
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   audit: { // PayoutAudit
 * //     pendingAt: new Date("TIMESTAMP"), // required
 * //     inTransitAt: new Date("TIMESTAMP"),
 * //     paidOutAt: new Date("TIMESTAMP"),
 * //     failedAt: new Date("TIMESTAMP"),
 * //   },
 * //   paymentCount: Number("int"), // required
 * // };
 *
 * ```
 *
 * @param GetPayoutCommandInput - {@link GetPayoutCommandInput}
 * @returns {@link GetPayoutCommandOutput}
 * @see {@link GetPayoutCommandInput} for command's `input` shape.
 * @see {@link GetPayoutCommandOutput} for command's `response` shape.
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
 * @example Get a pending payout
 * ```javascript
 * // A payout is `PENDING` once Stedi submits a request to transfer the funds. Stedi adds `transaction.ach.submission` at submission, and `acknowledgment` and `settlement` aren't present yet.
 * const input = {
 *   payoutId: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2911"
 * };
 * const command = new GetPayoutCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   amount: "1250.00",
 *   audit: {
 *     pendingAt: "2026-04-04T12:06:00Z"
 *   },
 *   bankAccountId: "bnk_a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   createdAt: "2026-04-04T12:06:00Z",
 *   externalBankAccountId: "eba_f1e2d3c4-b5a6-4f7e-8d9c-0b1a2f3e4d5c",
 *   id: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2911",
 *   paymentCount: 1,
 *   status: "PENDING",
 *   transaction: {
 *     ach: {
 *       submission: {
 *         effectiveDate: "2026-04-04",
 *         expectedFundsSettlementAt: "2026-04-04T17:00:00Z",
 *         expectedSettlementSchedule: "SAME_DAY",
 *         submittedAt: "2026-04-04T12:30:00Z"
 *       },
 *       traceNumber: "021000021234565"
 *     }
 *   },
 *   updatedAt: "2026-04-04T12:30:00Z"
 * }
 * *\/
 * ```
 *
 * @example Get a paid-out payout
 * ```javascript
 * // Once the funds have been transferred to the external bank account, the payout is `PAID_OUT` and contains `submission`, `acknowledgment`, and `settlement` details.
 * const input = {
 *   payoutId: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2912"
 * };
 * const command = new GetPayoutCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   amount: "1042.75",
 *   audit: {
 *     inTransitAt: "2026-04-04T13:00:00Z",
 *     paidOutAt: "2026-04-04T17:00:00Z",
 *     pendingAt: "2026-04-04T12:00:00Z"
 *   },
 *   bankAccountId: "bnk_b1a2c3d5-e5f6-4a7b-8c9d-0e1f2a3b235d",
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   createdAt: "2026-04-04T12:00:00Z",
 *   externalBankAccountId: "eba_f1e2d3c4-b5a6-4f7e-8d9c-0b1a2f3e4d5c",
 *   id: "pyt_db6675c5-7b07-4af9-8c68-a54a336d2912",
 *   paymentCount: 1,
 *   status: "PAID_OUT",
 *   transaction: {
 *     ach: {
 *       acknowledgment: {
 *         acknowledgedAt: "2026-04-04T13:00:00Z"
 *       },
 *       settlement: {
 *         settledAt: "2026-04-04T17:00:00Z"
 *       },
 *       submission: {
 *         effectiveDate: "2026-04-04",
 *         expectedFundsSettlementAt: "2026-04-04T17:00:00Z",
 *         expectedSettlementSchedule: "SAME_DAY",
 *         submittedAt: "2026-04-04T12:30:00Z"
 *       },
 *       traceNumber: "021000021234568"
 *     }
 *   },
 *   updatedAt: "2026-04-04T17:00:00Z"
 * }
 * *\/
 * ```
 *
 * @example Get a failed payout
 * ```javascript
 * // A payout moves to `FAILED` when the bank returns, rejects, or cancels the transfer. This can happen at any point, so `audit` keeps the earlier timestamps and `settlement` is absent.
 * const input = {
 *   payoutId: "pyt_c4d5e6f7-a8b9-4c0d-8e1f-2a3b4c5d6e7f"
 * };
 * const command = new GetPayoutCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   amount: "312.00",
 *   audit: {
 *     failedAt: "2026-04-07T14:20:00Z",
 *     inTransitAt: "2026-04-07T09:45:00Z",
 *     pendingAt: "2026-04-07T09:00:00Z"
 *   },
 *   bankAccountId: "bnk_a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   createdAt: "2026-04-07T09:00:00Z",
 *   externalBankAccountId: "eba_f1e2d3c4-b5a6-4f7e-8d9c-0b1a2f3e4d5c",
 *   id: "pyt_c4d5e6f7-a8b9-4c0d-8e1f-2a3b4c5d6e7f",
 *   paymentCount: 1,
 *   status: "FAILED",
 *   transaction: {
 *     ach: {
 *       acknowledgment: {
 *         acknowledgedAt: "2026-04-07T09:45:00Z"
 *       },
 *       submission: {
 *         effectiveDate: "2026-04-07",
 *         expectedFundsSettlementAt: "2026-04-07T17:00:00Z",
 *         expectedSettlementSchedule: "SAME_DAY",
 *         submittedAt: "2026-04-07T09:15:00Z"
 *       },
 *       traceNumber: "021000021234569"
 *     }
 *   },
 *   updatedAt: "2026-04-07T14:20:00Z"
 * }
 * *\/
 * ```
 *
 * @example Payout not found
 * ```javascript
 * // Stedi returns `NotFoundException` when no payout has this identifier.
 * const input = {
 *   payoutId: "pyt_00000000-0000-4000-8000-000000000000"
 * };
 * const command = new GetPayoutCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export declare class GetPayoutCommand extends GetPayoutCommand_base {
    /** @internal type navigation helper, not in runtime. */
    protected static __types: {
        api: {
            input: GetPayoutInput;
            output: GetPayoutOutput;
        };
        sdk: {
            input: GetPayoutCommandInput;
            output: GetPayoutCommandOutput;
        };
    };
}
