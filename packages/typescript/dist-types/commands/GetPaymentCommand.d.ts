import type { MetadataBearer as __MetadataBearer } from "@smithy/types";
import type { GetPaymentInput, GetPaymentOutput } from "../models/models_0";
/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPaymentCommand}.
 */
export interface GetPaymentCommandInput extends GetPaymentInput {
}
/**
 * @public
 *
 * The output of {@link GetPaymentCommand}.
 */
export interface GetPaymentCommandOutput extends GetPaymentOutput, __MetadataBearer {
}
declare const GetPaymentCommand_base: {
    new (input: GetPaymentCommandInput): import("@smithy/core/client").CommandImpl<GetPaymentCommandInput, GetPaymentCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    new (input: GetPaymentCommandInput): import("@smithy/core/client").CommandImpl<GetPaymentCommandInput, GetPaymentCommandOutput, import("..").StediClientResolvedConfig, import("..").ServiceInputTypes, import("..").ServiceOutputTypes>;
    getEndpointParameterInstructions(): import("@smithy/types").EndpointParameterInstructions;
};
/**
 * Retrieves a payment, including its status, amount, and transaction details
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { StediClient, GetPaymentCommand } from "@stedi/sdk"; // ES Modules import
 * // const { StediClient, GetPaymentCommand } = require("@stedi/sdk"); // CommonJS import
 * // import type { StediClientConfig } from "@stedi/sdk";
 * const config = {}; // type is StediClientConfig
 * const client = new StediClient(config);
 * const input = { // GetPaymentInput
 *   paymentId: "STRING_VALUE", // required
 * };
 * const command = new GetPaymentCommand(input);
 * const response = await client.send(command);
 * // { // GetPaymentOutput
 * //   id: "STRING_VALUE", // required
 * //   amount: "STRING_VALUE", // required
 * //   billingEntityId: "STRING_VALUE", // required
 * //   transaction: { // PaymentTransaction Union: only one key present
 * //     ach: { // PaymentAchTransaction
 * //       acceptance: { // PaymentAchAcceptance
 * //         acceptedAt: new Date("TIMESTAMP"), // required
 * //       },
 * //       automaticallyResolvesAt: new Date("TIMESTAMP"), // required
 * //       effectiveDate: "STRING_VALUE", // required
 * //       settlement: { // PaymentAchSettlement
 * //         expectedFundsSettlementAt: new Date("TIMESTAMP"), // required
 * //         schedule: "FUTURE_DATED" || "SAME_DAY", // required
 * //       },
 * //       traceNumber: "STRING_VALUE", // required
 * //     },
 * //     check: { // PaymentCheckTransaction
 * //       checkDepositId: "STRING_VALUE", // required
 * //       checkNumber: "STRING_VALUE",
 * //     },
 * //   },
 * //   companyName: "STRING_VALUE",
 * //   description: "STRING_VALUE",
 * //   status: "FAILED" || "PENDING" || "SETTLED", // required
 * //   transactionPurpose: "PAYMENT" || "VERIFICATION", // required
 * //   reassociationTraceNumber: "STRING_VALUE",
 * //   reassociationTraceSegment: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   audit: { // PaymentAudit
 * //     failedAt: new Date("TIMESTAMP"),
 * //     pendingAt: new Date("TIMESTAMP"), // required
 * //     settledAt: new Date("TIMESTAMP"),
 * //   },
 * //   payoutCount: Number("int"), // required
 * //   payer: { // PaymentPayerSummary
 * //     name: "STRING_VALUE", // required
 * //     stediPayerId: "STRING_VALUE", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetPaymentCommandInput - {@link GetPaymentCommandInput}
 * @returns {@link GetPaymentCommandOutput}
 * @see {@link GetPaymentCommandInput} for command's `input` shape.
 * @see {@link GetPaymentCommandOutput} for command's `response` shape.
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
 * @example Get a settled ACH payment
 * ```javascript
 * //
 * const input = {
 *   paymentId: "pay_9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f"
 * };
 * const command = new GetPaymentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   amount: "1250.00",
 *   audit: {
 *     pendingAt: "2026-04-04T12:00:00Z",
 *     settledAt: "2026-04-04T12:05:00Z"
 *   },
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   companyName: "AETNA HEALTH INC",
 *   createdAt: "2026-04-04T12:00:00Z",
 *   description: "HCCLAIMPMT",
 *   id: "pay_9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
 *   payer: {
 *     name: "Aetna",
 *     stediPayerId: "HPQRS"
 *   },
 *   payoutCount: 1,
 *   reassociationTraceNumber: "REASSO456",
 *   reassociationTraceSegment: "TRN*1*REASSO456*1234567890~",
 *   status: "SETTLED",
 *   transaction: {
 *     ach: {
 *       acceptance: {
 *         acceptedAt: "2026-04-04T12:05:00Z"
 *       },
 *       automaticallyResolvesAt: "2026-04-04T14:30:00Z",
 *       effectiveDate: "2026-04-04",
 *       settlement: {
 *         expectedFundsSettlementAt: "2026-04-04T14:30:00Z",
 *         schedule: "SAME_DAY"
 *       },
 *       traceNumber: "021000021234567"
 *     }
 *   },
 *   transactionPurpose: "PAYMENT",
 *   updatedAt: "2026-04-04T12:06:00Z"
 * }
 * *\/
 * ```
 *
 * @example Get a pending ACH payment
 * ```javascript
 * // This transfer is scheduled to settle on a future date, so `settlement.schedule` is `FUTURE_DATED` and `settlement.expectedFundsSettlementAt` is in the future. `audit` only contains `pendingAt` until the funds arrive.
 * const input = {
 *   paymentId: "pay_3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d"
 * };
 * const command = new GetPaymentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   amount: "2400.00",
 *   audit: {
 *     pendingAt: "2026-04-08T08:00:00Z"
 *   },
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   companyName: "AETNA HEALTH INC",
 *   createdAt: "2026-04-08T08:00:00Z",
 *   description: "HCCLAIMPMT",
 *   id: "pay_3a4b5c6d-7e8f-4a9b-8c0d-1e2f3a4b5c6d",
 *   payer: {
 *     name: "Aetna",
 *     stediPayerId: "HPQRS"
 *   },
 *   payoutCount: 0,
 *   reassociationTraceNumber: "REASSO789",
 *   reassociationTraceSegment: "TRN*1*REASSO789*1234567890~",
 *   status: "PENDING",
 *   transaction: {
 *     ach: {
 *       automaticallyResolvesAt: "2026-04-10T14:30:00Z",
 *       effectiveDate: "2026-04-10",
 *       settlement: {
 *         expectedFundsSettlementAt: "2026-04-10T14:30:00Z",
 *         schedule: "FUTURE_DATED"
 *       },
 *       traceNumber: "021000021234570"
 *     }
 *   },
 *   transactionPurpose: "PAYMENT",
 *   updatedAt: "2026-04-08T08:00:00Z"
 * }
 * *\/
 * ```
 *
 * @example Get a failed ACH payment
 * ```javascript
 * // A payment moves to `FAILED` when the bank returns, rejects, or cancels the transfer. This can happen at any point in the lifecycle, so `audit` can contain `failedAt` alongside earlier timestamps.
 * const input = {
 *   paymentId: "pay_6d5c4b3a-2f1e-4d0c-8b9a-7e6f5d4c3b2a"
 * };
 * const command = new GetPaymentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   amount: "450.00",
 *   audit: {
 *     failedAt: "2026-04-02T08:05:00Z",
 *     pendingAt: "2026-04-02T08:00:00Z"
 *   },
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   companyName: "AETNA HEALTH INC",
 *   createdAt: "2026-04-02T08:00:00Z",
 *   description: "HCCLAIMPMT",
 *   id: "pay_6d5c4b3a-2f1e-4d0c-8b9a-7e6f5d4c3b2a",
 *   payer: {
 *     name: "Aetna",
 *     stediPayerId: "HPQRS"
 *   },
 *   payoutCount: 0,
 *   status: "FAILED",
 *   transaction: {
 *     ach: {
 *       automaticallyResolvesAt: "2026-04-02T14:30:00Z",
 *       effectiveDate: "2026-04-02",
 *       settlement: {
 *         expectedFundsSettlementAt: "2026-04-02T14:30:00Z",
 *         schedule: "SAME_DAY"
 *       },
 *       traceNumber: "021000021234571"
 *     }
 *   },
 *   transactionPurpose: "PAYMENT",
 *   updatedAt: "2026-04-02T08:05:00Z"
 * }
 * *\/
 * ```
 *
 * @example Get a pending check payment
 * ```javascript
 * // Payments from a check deposit contain `transaction.check` instead of `transaction.ach`, and have no ACH trace number or settlement schedule. The `reassociationTraceNumber` is the check number.
 * const input = {
 *   paymentId: "pay_1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f"
 * };
 * const command = new GetPaymentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   amount: "875.25",
 *   audit: {
 *     pendingAt: "2026-04-05T09:15:00Z"
 *   },
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   createdAt: "2026-04-05T09:15:00Z",
 *   id: "pay_1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
 *   payoutCount: 0,
 *   reassociationTraceNumber: "10482",
 *   status: "PENDING",
 *   transaction: {
 *     check: {
 *       checkDepositId: "chk_7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d",
 *       checkNumber: "10482"
 *     }
 *   },
 *   transactionPurpose: "PAYMENT",
 *   updatedAt: "2026-04-05T09:15:00Z"
 * }
 * *\/
 * ```
 *
 * @example Get a settled check payment
 * ```javascript
 * // Once the check's deposit hold releases and the funds settle, Stedi sets `audit.settledAt` and initiates a payout for the payment.
 * const input = {
 *   paymentId: "pay_8b9c0d1e-2f3a-4b5c-8d6e-7f8a9b0c1d2e"
 * };
 * const command = new GetPaymentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   amount: "1500.00",
 *   audit: {
 *     pendingAt: "2026-04-03T09:20:00Z",
 *     settledAt: "2026-04-08T15:00:00Z"
 *   },
 *   billingEntityId: "bil_c2b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c53",
 *   createdAt: "2026-04-03T09:20:00Z",
 *   id: "pay_8b9c0d1e-2f3a-4b5c-8d6e-7f8a9b0c1d2e",
 *   payoutCount: 1,
 *   reassociationTraceNumber: "10483",
 *   status: "SETTLED",
 *   transaction: {
 *     check: {
 *       checkDepositId: "chk_8c9d0e1f-2a3b-4c4d-8e5f-6a7b8c9d0e1f",
 *       checkNumber: "10483"
 *     }
 *   },
 *   transactionPurpose: "PAYMENT",
 *   updatedAt: "2026-04-08T15:00:00Z"
 * }
 * *\/
 * ```
 *
 * @example Payment not found
 * ```javascript
 * // Stedi returns `NotFoundException` when no payment has this identifier.
 * const input = {
 *   paymentId: "pay_00000000-0000-4000-8000-000000000000"
 * };
 * const command = new GetPaymentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export declare class GetPaymentCommand extends GetPaymentCommand_base {
    /** @internal type navigation helper, not in runtime. */
    protected static __types: {
        api: {
            input: GetPaymentInput;
            output: GetPaymentOutput;
        };
        sdk: {
            input: GetPaymentCommandInput;
            output: GetPaymentCommandOutput;
        };
    };
}
