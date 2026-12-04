/**
 * Retrieve a payout: its status, amount, the bank account it went to, and how many payments
 * it pays out.
 *
 *   STEDI_API_KEY=<api-key> tsx get-payout.ts
 */

import { Stedi, type Payout } from "@stedi/sdk";

/** The newest payout on your account, if it has one; Stedi lists payouts newest first. */
async function newestPayout(client: Stedi): Promise<Payout | undefined> {
  const { items = [] } = await client.listPayouts({ pageSize: 1 });
  return items[0];
}

const apiKey = process.env["STEDI_API_KEY"];
if (!apiKey) {
  throw new Error("STEDI_API_KEY is not set");
}

const client = new Stedi({ apiKey: { apiKey } });
const newest = await newestPayout(client);

if (!newest) {
  console.log("no payouts found, nothing to retrieve");
  process.exit(0);
}

const payout = await client.getPayout({ payoutId: newest.id });

console.log(`payout ${payout.id}`);
console.log(`  status:         ${payout.status}`);
console.log(`  amount:         ${payout.amount}`);
console.log(`  sent to:        ${payout.externalBankAccountId}`);
console.log(`  billing entity: ${payout.billingEntityId}`);
console.log(`  payments:       ${payout.paymentCount}`);
console.log(`  created at:     ${payout.createdAt?.toISOString()}`);
