/**
 * List the account's most recent payouts, newest first.
 *
 *   STEDI_API_KEY=<api-key> tsx list-payouts.ts
 *
 * Reads one page. Pass `nextPageToken` back as `pageToken` for the next one.
 */

import { Stedi } from "@stedi/sdk";

const apiKey = process.env["STEDI_API_KEY"];
if (!apiKey) {
  throw new Error("STEDI_API_KEY is not set");
}

const client = new Stedi({ apiKey: { apiKey } });
const { items = [] } = await client.listPayouts({ pageSize: 10 });

if (items.length === 0) {
  console.log("no payouts found");
}

for (const payout of items) {
  console.log(
    `${payout.id}  ${payout.status}  ${payout.amount}  (${payout.paymentCount} payments)`,
  );
}
