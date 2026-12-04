# /// script
# requires-python = ">=3.12"
# dependencies = ["stedi==1.2.0"]
# ///

"""List the account's most recent payments, newest first.

    STEDI_API_KEY=<api-key> uv run --script list_payments.py

Reads one page. Pass `next_page_token` back as `page_token` for the next one.
"""

import asyncio
import os

from stedi import Config, Stedi
from stedi.models import ListPaymentsInput


async def main(api_key: str) -> None:
    async with Stedi(Config(api_key=api_key)) as client:
        payments = await client.list_payments(ListPaymentsInput(page_size=10))

    if not payments.items:
        print("no payments found")

    for payment in payments.items:
        print(f"{payment.id}  {payment.status}  {payment.amount}  {payment.company_name or '(unknown sender)'}")


api_key = os.environ.get("STEDI_API_KEY")
if not api_key:
    raise SystemExit("STEDI_API_KEY is not set")

asyncio.run(main(api_key))
