/**
 * Retrieve a billing entity: its legal structure and name, and whether it can receive
 * payments and receive payouts yet.
 *
 *   STEDI_API_KEY=<api-key> tsx get-billing-entity.ts
 */

import { Stedi, type BillingEntitySummary, type EntityStructure } from "@stedi/sdk";

/** The newest billing entity on your account, if it has one; Stedi returns them newest first. */
async function newestBillingEntity(client: Stedi): Promise<BillingEntitySummary | undefined> {
  const { items = [] } = await client.searchBillingEntities({ pageSize: 1 });
  return items[0];
}

/** The legal name: an organization's name, or a sole proprietor's first and last name. */
function legalName(structure: EntityStructure | undefined): string {
  if (structure?.organization) {
    return `${structure.organization.name}`;
  }
  if (structure?.soleProprietor) {
    return `${structure.soleProprietor.firstName} ${structure.soleProprietor.lastName}`;
  }
  return "(unrecognized structure)";
}

const apiKey = process.env["STEDI_API_KEY"];
if (!apiKey) {
  throw new Error("STEDI_API_KEY is not set");
}

const client = new Stedi({ apiKey: { apiKey } });
const newest = await newestBillingEntity(client);

if (!newest) {
  console.log("no billing entities found, nothing to retrieve");
  process.exit(0);
}

const entity = await client.getBillingEntity({ billingEntityId: newest.id });

console.log(`billing entity ${entity.id}`);
console.log(`  legal name:   ${legalName(entity.structure)}`);
console.log(`  DBA name:     ${entity.dbaName ?? "none"}`);
console.log(`  capabilities: ${entity.capabilities?.join(", ") || "none yet"}`);
console.log(`  created at:   ${entity.createdAt?.toISOString()}`);
