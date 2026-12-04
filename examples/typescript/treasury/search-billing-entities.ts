/**
 * Search the billing entities in the account, newest first. Set TAX_ID to find the one with
 * that EIN or full SSN; without it, the search returns every billing entity.
 *
 *   STEDI_API_KEY=<api-key> [TAX_ID=<9 digits>] tsx search-billing-entities.ts
 *
 * Pages until the token runs out.
 */

import { Stedi, type BillingEntitySummary, type EntityStructure } from "@stedi/sdk";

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
const taxId = process.env["TAX_ID"] || undefined;

const client = new Stedi({ apiKey: { apiKey } });

const billingEntities: BillingEntitySummary[] = [];
let pageToken: string | undefined;

do {
  const page = await client.searchBillingEntities({ taxId, pageSize: 25, pageToken });
  billingEntities.push(...(page.items ?? []));
  pageToken = page.nextPageToken;
} while (pageToken);

console.log(
  `${billingEntities.length} billing entit${billingEntities.length === 1 ? "y" : "ies"}:`,
);
for (const { id, structure, capabilities = [] } of billingEntities) {
  console.log(`  ${id}  ${legalName(structure)}  [${capabilities.join(", ")}]`);
}
