# /// script
# requires-python = ">=3.12"
# dependencies = ["stedi==1.2.0"]
# ///

"""Search the billing entities in the account, newest first. Set TAX_ID to find the one with
that EIN or full SSN; without it, the search returns every billing entity.

    STEDI_API_KEY=<api-key> [TAX_ID=<9 digits>] uv run --script search_billing_entities.py

Pages until the token runs out.
"""

import asyncio
import os

from stedi import Config, Stedi
from stedi.models import (
    BillingEntitySummary,
    EntityStructure,
    EntityStructureOrganization,
    EntityStructureSoleProprietor,
    SearchBillingEntitiesInput,
)


def legal_name(structure: EntityStructure) -> str:
    """The legal name: an organization's name, or a sole proprietor's first and last name."""
    match structure:
        case EntityStructureOrganization(value=organization):
            return organization.name
        case EntityStructureSoleProprietor(value=person):
            return f"{person.first_name} {person.last_name}"
        case _:
            return "(unrecognized structure)"


async def main(api_key: str, tax_id: str | None) -> None:
    billing_entities: list[BillingEntitySummary] = []

    async with Stedi(Config(api_key=api_key)) as client:
        page_token: str | None = None
        while True:
            page = await client.search_billing_entities(
                SearchBillingEntitiesInput(tax_id=tax_id, page_size=25, page_token=page_token),
            )
            billing_entities.extend(page.items)
            page_token = page.next_page_token
            if not page_token:
                break

    print(f"{len(billing_entities)} billing entit{'y' if len(billing_entities) == 1 else 'ies'}:")
    for entity in billing_entities:
        print(f"  {entity.id}  {legal_name(entity.structure)}  [{', '.join(entity.capabilities)}]")


api_key = os.environ.get("STEDI_API_KEY")
if not api_key:
    raise SystemExit("STEDI_API_KEY is not set")

asyncio.run(main(api_key, os.environ.get("TAX_ID") or None))
