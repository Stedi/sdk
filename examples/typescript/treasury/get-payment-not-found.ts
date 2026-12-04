/**
 * Handle a payment ID that doesn't exist.
 *
 *   STEDI_API_KEY=<api-key> tsx get-payment-not-found.ts
 *
 * Asks for an ID that was never created, and fails if the 404 never arrives.
 */

import { randomUUID } from "node:crypto";

import { NotFoundException, Stedi } from "@stedi/sdk";

const MISSING_PAYMENT_ID = `pay_${randomUUID()}`;

/** Fetches the missing payment and returns the 404; anything else is a real failure. */
async function getExpectingNotFound(client: Stedi): Promise<NotFoundException> {
  try {
    await client.getPayment({ paymentId: MISSING_PAYMENT_ID });
  } catch (err) {
    if (err instanceof NotFoundException) {
      return err;
    }
    throw err;
  }
  throw new Error(`expected ${MISSING_PAYMENT_ID} not to exist`);
}

const apiKey = process.env["STEDI_API_KEY"];
if (!apiKey) {
  throw new Error("STEDI_API_KEY is not set");
}

const client = new Stedi({ apiKey: { apiKey } });
const notFound = await getExpectingNotFound(client);

console.log(`${MISSING_PAYMENT_ID} is not a payment in this account:`);
console.log(`  ${notFound.name}: ${notFound.message}`);
