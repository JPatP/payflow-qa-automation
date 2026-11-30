# AI-Assisted Test Design, Synthetic Data & Verification Gate

## 1. Constrained Prompt Used for Scenario & Test Data Generation
> **Role & Context:** Act as a Senior QA Engineer for PayFlow. Based *only* on the following spec, generate test scenarios and synthetic test data. Do not invent features outside the spec.
> **Spec:** Order/Transfer submission requires `amount` (`1.00` to `5000.00`, max 2 decimal places) and an active `destinationAccount`. Valid requests return `201` and persist a transaction record; invalid or unauthorized requests return `400`/`401`/`403` without mutating balances or creating records.
> **Constraints:** Cover Happy Path, Boundary Value Analysis (BVA), Equivalence Partitioning (EP), Negative/Auth, and Idempotency. Use synthetic data only (no real PII).

## 2. Generated Test Scenarios & Synthetic Test Data
| Case ID | Technique / Category | Input (`amount`, `destinationAccount`, `auth`) | Expected Result |
| :--- | :--- | :--- | :--- |
| `TC-01` | Happy Path (EP Valid) | `250.50`, `ACC-ACTIVE-001`, Valid Token | `201 Created`; transaction persisted; ledger updated once |
| `TC-02` | BVA — Lower Exact | `1.00`, `ACC-ACTIVE-001`, Valid Token | `201 Created`; accepted at lower boundary |
| `TC-03` | BVA — Just Below Min | `0.99`, `ACC-ACTIVE-001`, Valid Token | `400 Bad Request`; rejected; no DB record created |
| `TC-04` | BVA — Upper Exact | `5000.00`, `ACC-ACTIVE-001`, Valid Token | `201 Created`; accepted at upper boundary |
| `TC-05` | BVA — Just Above Max | `5000.01`, `ACC-ACTIVE-001`, Valid Token | `400 Bad Request`; rejected; no DB record created |
| `TC-06` | Precision Edge | `100.123` (3 decimals), `ACC-ACTIVE-001`, Valid Token | `400 Bad Request`; prevents silent float/rounding drift |
| `TC-07` | State / Negative | `100.00`, `ACC-FROZEN-999`, Valid Token | `422` / `403`; frozen account blocked |
| `TC-08` | Auth / Security | `100.00`, `ACC-ACTIVE-001`, Expired/Missing Token | `401 Unauthorized`; post-rejection GET confirms zero mutation |

## 3. Human Verification Checklist (Spec & Edge-Case Gate)
- **Spec Alignment:** Confirmed AI did not assume currency conversion or fee logic not present in the spec.
- **Edge-Case Hardening:** Added `100.123` (3-decimal precision) and post-rejection read-back checks (`TC-06`, `TC-08`) which initial AI drafts often miss.
- **LLM / RAG Output Evaluation (ISTQB CT-AI / DeepEval Mindset):** For AI-assisted support/summary features, validate **Faithfulness** (grounded in retrieved context, zero hallucinated balances/policies), **Contextual Precision/Recall**, and **Task Completion** using golden datasets + human-in-the-loop review.