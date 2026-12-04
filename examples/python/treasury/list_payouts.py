# /// script
# requires-python = ">=3.12"
# dependencies = ["stedi==1.2.0"]
# ///

"""List the account's most recent payouts, newest first.

    STEDI_API_KEY=<api-key> uv run --script list_payouts.py

Reads one page. Pass `next_page_token` back as `page_token` for the next one.
"""

import asyncio
import os

from stedi import Config, Stedi
from stedi.models import ListPayoutsInput


async def main(api_key: str) -> None:
    async with Stedi(Config(api_key=api_key)) as client:
        payouts = await client.list_payouts(ListPayoutsInput(page_size=10))

    if not payouts.items:
        print("no payouts found")

    for payout in payouts.items:
        print(f"{payout.id}  {payout.status}  {payout.amount}  ({payout.payment_count} payments)")


api_key = os.environ.get("STEDI_API_KEY")
if not api_key:
    raise SystemExit("STEDI_API_KEY is not set")

asyncio.run(main(api_key))
