# /// script
# requires-python = ">=3.12"
# dependencies = ["stedi==1.2.0"]
# ///

"""Retrieve a billing entity: its legal structure and name, and whether it can receive
payments and receive payouts yet.

    STEDI_API_KEY=<api-key> uv run --script get_billing_entity.py
"""

import asyncio
import os

from stedi import Config, Stedi
from stedi.models import (
    BillingEntitySummary,
    EntityStructure,
    EntityStructureOrganization,
    EntityStructureSoleProprietor,
    GetBillingEntityInput,
    SearchBillingEntitiesInput,
)


async def newest_billing_entity(client: Stedi) -> BillingEntitySummary | None:
    """The newest billing entity on your account, if it has one; Stedi returns them newest first."""
    billing_entities = await client.search_billing_entities(SearchBillingEntitiesInput(page_size=1))
    return billing_entities.items[0] if billing_entities.items else None


def legal_name(structure: EntityStructure) -> str:
    """The legal name: an organization's name, or a sole proprietor's first and last name."""
    match structure:
        case EntityStructureOrganization(value=organization):
            return organization.name
        case EntityStructureSoleProprietor(value=person):
            return f"{person.first_name} {person.last_name}"
        case _:
            return "(unrecognized structure)"


async def main(api_key: str) -> None:
    async with Stedi(Config(api_key=api_key)) as client:
        newest = await newest_billing_entity(client)
        if newest is None:
            print("no billing entities found, nothing to retrieve")
            return

        entity = await client.get_billing_entity(GetBillingEntityInput(billing_entity_id=newest.id))

    print(f"billing entity {entity.id}")
    print(f"  legal name:   {legal_name(entity.structure)}")
    print(f"  DBA name:     {entity.dba_name or 'none'}")
    print(f"  capabilities: {', '.join(entity.capabilities) or 'none yet'}")
    print(f"  created at:   {entity.created_at:%Y-%m-%d %H:%M:%S}")


api_key = os.environ.get("STEDI_API_KEY")
if not api_key:
    raise SystemExit("STEDI_API_KEY is not set")

asyncio.run(main(api_key))
