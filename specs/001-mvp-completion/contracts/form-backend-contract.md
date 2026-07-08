# Contract: Get Matched form-backend POST

**Branch**: `001-mvp-completion` | **Date**: 2026-07-04

The Get Matched form submits to a third-party form-backend service (Formspree/Getform/Netlify Forms). This is the only external integration in the feature. The site stays static — the POST is client-side from the browser.

## Endpoint

- **URL**: env var `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (e.g. `https://formspree.io/f/{id}`).
- **Method**: `POST`
- **Content-Type**: `application/x-www-form-urlencoded` (Formspree) or `multipart/form-data` — use `FormData`.
- **Accept**: `application/json` (Formspree returns JSON when this header is set).

## Request body (FormData fields)

| Field | Source | Required |
| --- | --- | --- |
| `name` | About You step | yes |
| `email` | About You step | yes |
| `goal` | Goal step (card-select value or label) | yes |
| `preference` | Preference step (city + class type) | yes |
| `details` | Details step (free text, min 10 chars) | yes |
| `_subject` | Static: "New Get Matched submission — Red Panda Guide" | optional |
| `_captcha` | `"false"` (Formspree — disable built-in captcha for inline flow) | optional |

## Response contract

| Outcome | HTTP | Client behavior |
| --- | --- | --- |
| Success | 2xx (200/202) | Route to `/get-matched/thank-you/`; persist the submitted JSON to `sessionStorage` under `rpm_get_matched_submission`; show success/celebration state. |
| Validation/rejection | 4xx | Show friendly retry error inline; preserve all entered data; do NOT advance to thank-you. |
| Network/timeout | fetch throws | Same as 4xx — retry error, data preserved. |

**Invariant**: never show a success state on a non-2xx response (FR-011a — no silent success).

## Spam handling

- Formspree provides server-side spam filtering.
- Optionally add a honeypot field (e.g. `_gotcha` hidden input, visually hidden, labeled "leave blank") — Formspree drops submissions where it is filled.

## Privacy

- No cookies set by this flow.
- A one-line privacy note appears near the submit button (FR-012a): "We use your answers only to suggest schools. We never sell your data."
- No PII is sent to analytics (analytics is cookieless and does not read form fields).

## Failure UX

- Retry error message is friendly, non-judgmental, and identifies that submission failed (not which field is wrong — validation already happened client-side).
- The submit button re-enables so the visitor can retry without re-entering data.
- The team is alerted to outages via the form backend's own failure-notification mechanism (Formspree emails on repeated failures by default).