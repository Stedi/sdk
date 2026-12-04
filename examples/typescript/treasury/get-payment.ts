/**
 * Retrieve a payment: its status, amount, how it arrived, and how many payouts it's part of.
 *
 *   STEDI_API_KEY=<api-key> tsx get-payment.ts
 */

import { Stedi, type Payment, type PaymentTransaction } from "@stedi/sdk";

/** The newest payment on your account, if it has one; Stedi lists payments newest first. */
async function newestPayment(client: Stedi): Promise<Payment | undefined> {
  const { items = [] } = await client.listPayments({ pageSize: 1 });
  return items[0];
}

/** How the payment reached Stedi: an ACH transfer or a mailed check. */
function arrivedBy(transaction: PaymentTransaction | undefined): string {
  if (transaction?.ach) {
    return "ACH";
  }
  if (transaction?.check) {
    return "check";
  }
  return "(unrecognized transaction)";
}

const apiKey = process.env["STEDI_API_KEY"];
if (!apiKey) {
  throw new Error("STEDI_API_KEY is not set");
}

const client = new Stedi({ apiKey: { apiKey } });
const newest = await newestPayment(client);

if (!newest) {
  console.log("no payments found, nothing to retrieve");
  process.exit(0);
}

const payment = await client.getPayment({ paymentId: newest.id });

console.log(`payment ${payment.id}`);
console.log(`  status:         ${payment.status}`);
console.log(`  amount:         ${payment.amount}`);
console.log(`  arrived by:     ${arrivedBy(payment.transaction)}`);
console.log(`  sender:         ${payment.companyName ?? "unknown"}`);
console.log(`  billing entity: ${payment.billingEntityId}`);
console.log(`  payouts:        ${payment.payoutCount}`);
console.log(`  created at:     ${payment.createdAt?.toISOString()}`);
