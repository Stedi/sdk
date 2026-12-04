# /// script
# requires-python = ">=3.12"
# dependencies = ["stedi==1.2.0"]
# ///

"""Retrieve a payout: its status, amount, the bank account it went to, and how many payments
it pays out.

    STEDI_API_KEY=<api-key> uv run --script get_payout.py
"""

import asyncio
import os

from stedi import Config, Stedi
from stedi.models import GetPayoutInput, ListPayoutsInput, Payout


async def newest_payout(client: Stedi) -> Payout | None:
    """The newest payout on your account, if it has one; Stedi lists payouts newest first."""
    payouts = await client.list_payouts(ListPayoutsInput(page_size=1))
    return payouts.items[0] if payouts.items else None


async def main(api_key: str) -> None:
    async with Stedi(Config(api_key=api_key)) as client:
        newest = await newest_payout(client)
        if newest is None:
            print("no payouts found, nothing to retrieve")
            return

        payout = await client.get_payout(GetPayoutInput(payout_id=newest.id))

    print(f"payout {payout.id}")
    print(f"  status:         {payout.status}")
    print(f"  amount:         {payout.amount}")
    print(f"  sent to:        {payout.external_bank_account_id}")
    print(f"  billing entity: {payout.billing_entity_id}")
    print(f"  payments:       {payout.payment_count}")
    print(f"  created at:     {payout.created_at:%Y-%m-%d %H:%M:%S}")


api_key = os.environ.get("STEDI_API_KEY")
if not api_key:
    raise SystemExit("STEDI_API_KEY is not set")

asyncio.run(main(api_key))
