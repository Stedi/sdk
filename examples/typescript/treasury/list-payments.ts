/**
 * List the account's most recent payments, newest first.
 *
 *   STEDI_API_KEY=<api-key> tsx list-payments.ts
 *
 * Reads one page. Pass `nextPageToken` back as `pageToken` for the next one.
 */

import { Stedi } from "@stedi/sdk";

const apiKey = process.env["STEDI_API_KEY"];
if (!apiKey) {
  throw new Error("STEDI_API_KEY is not set");
}

const client = new Stedi({ apiKey: { apiKey } });
const { items = [] } = await client.listPayments({ pageSize: 10 });

if (items.length === 0) {
  console.log("no payments found");
}

for (const payment of items) {
  console.log(
    `${payment.id}  ${payment.status}  ${payment.amount}  ${payment.companyName ?? "(unknown sender)"}`,
  );
}
