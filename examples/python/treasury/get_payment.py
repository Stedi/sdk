# /// script
# requires-python = ">=3.12"
# dependencies = ["stedi==1.2.0"]
# ///

"""Retrieve a payment: its status, amount, how it arrived, and how many payouts it's part of.

    STEDI_API_KEY=<api-key> uv run --script get_payment.py
"""

import asyncio
import os

from stedi import Config, Stedi
from stedi.models import (
    GetPaymentInput,
    ListPaymentsInput,
    Payment,
    PaymentTransaction,
    PaymentTransactionAch,
    PaymentTransactionCheck,
)


async def newest_payment(client: Stedi) -> Payment | None:
    """The newest payment on your account, if it has one; Stedi lists payments newest first."""
    payments = await client.list_payments(ListPaymentsInput(page_size=1))
    return payments.items[0] if payments.items else None


def arrived_by(transaction: PaymentTransaction) -> str:
    """How the payment reached Stedi: an ACH transfer or a mailed check."""
    match transaction:
        case PaymentTransactionAch():
            return "ACH"
        case PaymentTransactionCheck():
            return "check"
        case _:
            return "(unrecognized transaction)"


async def main(api_key: str) -> None:
    async with Stedi(Config(api_key=api_key)) as client:
        newest = await newest_payment(client)
        if newest is None:
            print("no payments found, nothing to retrieve")
            return

        payment = await client.get_payment(GetPaymentInput(payment_id=newest.id))

    print(f"payment {payment.id}")
    print(f"  status:         {payment.status}")
    print(f"  amount:         {payment.amount}")
    print(f"  arrived by:     {arrived_by(payment.transaction)}")
    print(f"  sender:         {payment.company_name or 'unknown'}")
    print(f"  billing entity: {payment.billing_entity_id}")
    print(f"  payouts:        {payment.payout_count}")
    print(f"  created at:     {payment.created_at:%Y-%m-%d %H:%M:%S}")


api_key = os.environ.get("STEDI_API_KEY")
if not api_key:
    raise SystemExit("STEDI_API_KEY is not set")

asyncio.run(main(api_key))
