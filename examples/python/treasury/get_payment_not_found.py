# /// script
# requires-python = ">=3.12"
# dependencies = ["stedi==1.2.0"]
# ///

"""Handle a payment ID that doesn't exist.

    STEDI_API_KEY=<api-key> uv run --script get_payment_not_found.py

Asks for an ID that was never created, and fails if the 404 never arrives.
"""

import asyncio
import os
from uuid import uuid4

from stedi import Config, Stedi
from stedi.models import GetPaymentInput, NotFoundException

MISSING_PAYMENT_ID = f"pay_{uuid4()}"


async def main(api_key: str) -> None:
    async with Stedi(Config(api_key=api_key)) as client:
        try:
            await client.get_payment(GetPaymentInput(payment_id=MISSING_PAYMENT_ID))
        except NotFoundException as not_found:
            print(f"{MISSING_PAYMENT_ID} is not a payment in this account:")
            print(f"  {type(not_found).__name__}: {not_found.message}")
        else:
            raise SystemExit(f"expected {MISSING_PAYMENT_ID} not to exist")


api_key = os.environ.get("STEDI_API_KEY")
if not api_key:
    raise SystemExit("STEDI_API_KEY is not set")

asyncio.run(main(api_key))
