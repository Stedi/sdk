# Changelog

All notable changes to the Stedi SDK are documented here.

## [1.3.0](https://github.com/Stedi/sdk/compare/v1.2.0...v1.3.0) — 2026-12-18

### Added

#### Claims

- Adds the `TemporarilyUnavailableException` error type to `CreateProfessionalClaimSubmission`, `GetProfessionalClaimSubmission`, `ValidateProfessionalClaimSubmission`, `GetClaim`, `GetClaimTimeline`, and `ListClaims`.
  - `TemporarilyUnavailableException` (HTTP `503`): Stedi returns this error when the service is temporarily unable to handle the request. The SDK automatically retries it with backoff. When Stedi can estimate the wait, `retry_after_seconds` gives the number of seconds to wait before you retry.
- Adds `claim_filing_indicator` to `ProfessionalClaimSubmissionInsured` in `CreateProfessionalClaimSubmission`, `ValidateProfessionalClaimSubmission`, and `GetProfessionalClaimSubmission`. When `insurance_type` is `OTHER`, use it to send the plan's exact type, such as `COMMERCIAL_INSURANCE`. Without it, Stedi sends `ZZ` (Mutually Defined), which some payers reject. With any other `insurance_type`, omit it or set the value that matches `insurance_type`, or Stedi rejects the request.
- Adds `references` to the `CreateProfessionalClaimSubmission` response. It lists the identifiers Stedi sent to the payer for each service line and attachment, including the attachment control numbers Stedi generates for files you uploaded through Stedi. Use an attachment control number to find the attachment in the payer's portal. Stedi returns `references` only when it sends the claim to the payer.

#### Core

- Adds `close()` to `Stedi`. It does the same as `aclose()`: it closes the HTTP session the SDK opened and leaves a transport you passed in open. After either one, or after `async with` exits, calls on that client raise `RuntimeError`. To send more requests, create a new `Stedi` with a new `Config`.
- Adds `response_metadata` to every operation's output and to `CallError`. It holds the response's HTTP status code and the request ID.

### Changed

#### Claims

- Changes when a claim's `status` moves from `SUBMITTED` to `RECEIVED` in `GetClaim`, `GetClaimTimeline`, and `ListClaims`. Only a receipt acknowledgment from the payer moves it. A receipt acknowledgment from Stedi or an intermediary clearinghouse leaves the claim `SUBMITTED`.
- Improves documentation for the following properties:
  - `attachment_id` on each attachment: For [paper claims](https://www.stedi.com/docs/healthcare/submit-paper-claims), the attachment must be a PDF, or Stedi rejects the claim with an HTTP `400` error.
  - `id` on the payer: Stedi routes a request that uses a [payer ID alias](https://www.stedi.com/docs/healthcare/supported-payers#payer-id-aliases) to the correct payer, so you don't need to maintain your own mapping of payer IDs.
- Relaxes the format of amounts and unit counts in professional claim submissions to match the X12 decimal syntax. They can now be negative and have any number of decimal places, and Stedi rejects a value longer than 17 characters.

#### Core

- Types enum properties as `str`, so you can pass a plain string where a property takes an enum value. Responses still return enum members, but your type checker now sees them as `str`.

## [1.2.0](https://github.com/Stedi/sdk/compare/v1.1.0...v1.2.0) — 2026-12-04

### Added

#### Treasury

- Adds the Treasury read operations, so you can look up your account's billing entities, payments, and payouts from the SDK. The search and list operations are paginated and return the newest records first.
  - [`search_billing_entities`](https://www.stedi.com/docs/healthcare/api-reference/post-treasury-search-billing-entities) and [`get_billing_entity`](https://www.stedi.com/docs/healthcare/api-reference/get-treasury-billing-entity): Retrieve billing entities, each with its legal structure and name and what it can do so far. `tax_id` contains an EIN, or a sole proprietor's SSN with all but the last 4 digits masked. To find a billing entity by its full tax ID, send `tax_id` in the `search_billing_entities` request body.
  - [`list_payments`](https://www.stedi.com/docs/healthcare/api-reference/get-treasury-list-payments) and [`get_payment`](https://www.stedi.com/docs/healthcare/api-reference/get-treasury-payment): Retrieve payments, each with its status, amount, and audit timestamps. `list_payments` excludes `VERIFICATION` transactions unless you set the `transaction_purpose` filter.
  - [`list_payouts`](https://www.stedi.com/docs/healthcare/api-reference/get-treasury-list-payouts) and [`get_payout`](https://www.stedi.com/docs/healthcare/api-reference/get-treasury-payout): Retrieve payouts, each with its status, amount, and audit timestamps.

## 1.1.0 — 2026-11-18

### Added

#### Eligibility

- Adds three error types for `create_eligibility_check`. Each one subclasses the unmodeled error the operation used to return in these cases (`CallError`), so existing handlers still match. Each one also has the same properties as a successful response.
  - `EligibilityCheckThrottledException` (HTTP `429`): Stedi returns this error when your account goes over its [concurrency limit](https://www.stedi.com/docs/healthcare/api-reference#concurrency-limits) and doesn't send the request to the payer. The SDK automatically retries throttled requests with backoff and returns this error only if every attempt is throttled.
  - `EligibilityCheckInvalidParticipantException` (HTTP `400`): Stedi returns this error when the check results in an AAA `79` (Invalid Participant Identification) error. Don't automatically retry it, unless `errors` also contains an AAA `42` (Unable to Respond at Current Time). In that case, follow the [payer connectivity issues](https://www.stedi.com/docs/healthcare/eligibility-troubleshooting#payer-connectivity-issues) guidance. Visit [Other common error cases](https://www.stedi.com/docs/healthcare/eligibility-troubleshooting#other-common-error-cases) for causes and resolutions.
  - `EligibilityCheckNonUsOriginException` (HTTP `451`): Stedi returns this error when you send a check to the Centers for Medicare & Medicaid Services (CMS) and the originating IP address or an `X-Forwarded-For` IP address is outside the United States. Visit [CMS traceability requirements](https://www.stedi.com/docs/healthcare/send-eligibility-checks#cms-traceability-requirements) for details.
- Adds `birth_sequence_number` to `EligibilityCheckRequestSubscriber` and `EligibilityCheckRequestDependent`. Use it to set the birth order for twins and other multiple births. On the dependent, you must also include `relation_to_subscriber`, or Stedi rejects the request.
- Adds the place of service codes `02`, `09`, `10`, `16`, `17`, `18`, `19`, `27`, `58`, and `66` to `EligibilityCheckPlaceOfServiceCode`. Stedi used to reject requests that sent these codes in `encounter.place_of_service`. Visit the Centers for Medicare & Medicaid Services (CMS) [Place of Service Code Set](https://www.cms.gov/medicare/coding-billing/place-of-service-codes/code-sets) for each code's name.

### Changed

#### Eligibility

- Makes `name` optional on `EligibilityCheckRequestProvider`, and `last_name` optional on `EligibilityCheckRequestProviderPersonName`. When you omit the provider's name, Stedi uses the name on the provider's National Plan and Provider Enumeration System (NPPES) record for its `npi`. If you send `first_name` without `last_name`, Stedi treats the name as missing and uses the NPPES name in its place. We recommend omitting it unless you believe the payer has a different name on file for the provider. Visit [Provider name](https://www.stedi.com/docs/healthcare/send-eligibility-checks#provider-name) for details.
- Raises the maximum length of `payer_name` in `create_eligibility_check` requests from 60 to 120 characters. Stedi used to reject requests with a longer `payer_name`.
- Improves documentation for the following properties and enum values:
  - `personal_identification_number` in the provider's `additional_information`: Required for Medicaid California, AltaMed, and Kern Family Health Care, where it's the password the provider uses to log in to the payer's portal. Visit [Portal credentials](https://www.stedi.com/docs/healthcare/eligibility-troubleshooting#portal-credentials) for details.
  - `plan_coverage_description` on each benefit in the response: Stedi omits it when it matches the plan's `name`. When a plan has no `name`, check this property for the payer's plan information.
  - `subscriber` and `dependent` in the response: Some payers truncate names to fit their own limits, so the name in the response isn't always the full legal name.
  - `EligibilityCheckPlaceOfServiceCode.OUTPATIENT_HOSPITAL` (`22`): Now described as On Campus-Outpatient Hospital, the current Centers for Medicare & Medicaid Services (CMS) name for the code.
