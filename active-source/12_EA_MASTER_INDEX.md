# 12 — Ea Master Index

Status: ACTIVE_INDEX  
Authority: Active-source framework

## Active-source files

| File | Purpose | Status |
|---|---|---|
| 00_EA_PROJECT_README_AND_UPLOAD_PLAN.md | Upload and use strategy | Active |
| 01_EA_RUNTIME_CORE.md | Core runtime and approval rules | Active |
| 02_EA_PROJECT_LEARNING_AND_SOURCE_AUTHORITY.md | Learning and source authority | Active |
| 03_EA_EMAIL_CALENDAR_MEETING_WORKFLOWS.md | Email, calendar and meeting workflows | Active |
| 03A_EA_CALENDAR_ENTRY_DEFAULTS_0840_31072026.md | Calendar-entry defaults, urgency colors and reminders | Canonical / user-instructed |
| 03A_EA_EMAIL_DRAFT_CHANNEL_OVERRIDE_1744_05082026.md | Gmail-by-default with Inster relationship exception | Canonical / operator-instructed |
| 03B_EA_CALENDAR_EXCLUSIONS_AND_DRAFT_MEETING_OVERRIDE_2351_05082026.md | Invoice/customs calendar exclusions and current draft-invite Teams handling | Canonical / operator-instructed |
| 03C_EA_HISTORICAL_EMAIL_CONTEXT_DRAFTING_RULE_0930_07082026.md | Mandatory review of prior email threads and NTSN sent replies before materially relevant drafting | Canonical / operator-instructed |
| 03D_EA_MANUAL_DRAFT_DELETION_SUPPRESSION_RULE_1111_09092026.md | Known operator-deleted Gmail drafts suppress automatic recreation until a new explicit drafting instruction | Approved / Canonical / operator-instructed |
| 03F_EA_EMAIL_DRAFT_HYGIENE_PROTOCOL_V1_20261011.md | Operator-approved Gmail body/thread/signature/QA standard | Approved / Canonical / operator-instructed |
| 03I_EA_SUPPLIER_TO_CUSTOMER_SAMPLE_FULFILMENT_20261114.md | Full manufacturer-to-customer sample shipping, costs, LOT/labels and downstream unsent-draft follow-up | Operator-approved 14.11.2026; implementation through reviewed PR |
| 04_EA_BUSINESS_DUE_DILIGENCE_LEGAL_FINANCIAL.md | Business support workflows | Active |
| 05_EA_DOCUMENTS_TEMPLATES_REGISTERS_INDEXES.md | Templates, registers and indexes | Active framework |
| 05A_EA_DOCUMENT_TEMPLATE_RECREATION_CONVERSION_STATIC_RULES_0349_08082026.md | Default rules for template creation, document drafting, conversion, recreation, extraction and template population for DOCX/PDF/XLSM | Canonical / operator-instructed |
| 05B_EA_CANONICAL_XLTM_TEMPLATE_USAGE_RULE_0405_08082026.md | Automatic canonical Quote, Packing List, RFQ and legacy editable PO template selection/use | Canonical / operator-instructed |
| 05C_EA_CANONICAL_PO_DRAFTING_PDF_LAYOUT_STANDARD_0219_09092026.md | Canonical PO drafting, A4 layout, Libre Baskerville typography, branding, signature placement and final-PDF QA | Canonical / operator-instructed |
| 05D_EA_COMMERCIAL_DOCUMENT_NAMING_AND_VERSIONED_DRIVE_FILING_20261119.md | Reference-only filenames, every draft/version retained in specified company-subfolder Drive roots; accounting-controlled invoice exception | Approved / Canonical / operator-instructed 19.11.2026 |
| 05D_NTSN_UNIFIED_PO_QUOTATION_INVOICE_PLAYBOOK_20261119.md | Consolidated PO/Quote/RFQ/Packing/Invoice template-design playbook; **separate from approved 05D_EA filing rule**, subordinate to its canonical naming/filing controls | CONSOLIDATED CANDIDATE / PENDING_REVIEW |
| 05E_NTSN_OPERATOR_APPROVED_TEMPLATE_SOURCE_SELECTION_20261119.md | Approved PO/Quote/Packing visual selections and corrected RFQ visual source; Excel VBA/runtime tests and Drive source registration pending; invoice not supplied | OPERATOR-SELECTED VISUAL EVIDENCE / TECHNICAL PROMOTION PENDING |
| docs/approved/EA_QUOTATION_GENERATION_WORKFLOW_1111_05082026.md | Quote creation and approval; visual-template amendment dated 07.11.2026 | APPROVED / CANONICAL |
| docs/approved/EA_INVOICE_APPROVAL_AND_DRIVE_FILING_WORKFLOW_1153_02082026.md | Invoice approval and filing; visual-template and tax amendment dated 07.11.2026 | APPROVED / CANONICAL |
| 06_EA_CUSTOM_GPT_AND_PROJECT_SETUP.md | GPT and Project setup | Active |
| 07_EA_SCHEDULED_TASKS_AND_ROUTINES.md | Scheduled routines and execution boundaries | Active |
| 07A_EA_GMAIL_BUSINESS_EMAIL_WATCH_PROMPT_2351_05082026.md | Historical approved hourly business-email schedule prompt | Canonical predecessor / supporting |
| 07B_EA_EMAIL_DRAFT_FOLLOWUP_WATCH_CURRENT_1810_25082026.md | Current canonical hourly business-email draft/follow-up runtime source | Approved / Canonical / operator-instructed |
| 07C_EA_UNIFIED_CALENDAR_DAILY_BRIEFING_20261010.md | Calendar-first daily briefing contract, cross-source commitments and source coverage limits | Operator-instructed daily task; sidebar/managed sync pending implementation |
| 08_EA_QA_VALIDATION_RELEASE_GATE.md | QA and extended Level 1 hardening / staged Level 2 release gates | Active / extended validation |
| 09_EA_LEVEL_2_MANAGED_BACKEND.md | Staged Level 2A/2B/2C architecture and activation controls | Level 2A ACTIVE / 2B-2C HOLD |
| 10_EA_PHASE_VALIDATION_TRACKER.md | Baseline + Level 1.1/1.2 hardening and Level 2 promotion tracker | Active validation |
| 11_EA_IMPLEMENTATION_BLUEPRINT.md | Level 1 hardening and staged Level 2 build order | Active |
| 12_EA_MASTER_INDEX.md | Index | Active |
| ea_optimized_source_manifest.json | Active-source manifest | Active |

## Knowledge and operational records

| File | Purpose | Status |
|---|---|---|
| `knowledge/13_EA_SCHEDULED_EMAIL_WATCH_MEMORY.md` | Compact canonical memory for the hourly email watch | Approved / Canonical |
| `docs/EA_SCHEDULE_PROMPT_UPDATE_LOG_2351_05082026.md` | Source reconciliation and implementation log | Approved / Canonical |
| `docs/EA_CLEANUP_RUN_1728_09092026.md` | Clean-up protocol authority/freshness/completeness/conflict/readback run | AUTO_APPROVED operational log; unresolved semantic drift remains PENDING_REVIEW |
| `docs/EA_DOCUMENT_TEMPLATE_STATIC_RULES_UPDATE_LOG_0349_08082026.md` | Implementation and validation log for the canonical document/template static rules | Approved / Canonical |
| `docs/decisions/EA_DECISION_DOCUMENT_TEMPLATE_STATIC_RULES_0349_08082026.md` | Operator decision establishing the document/template static rules | Approved / Canonical |
| `docs/decisions/EA_DECISION_CANONICAL_DOCUMENT_TEMPLATES_0405_08082026.md` | Operator decision establishing Quote/Packing List/RFQ/PO canonical templates | Approved / Canonical |
| `docs/decisions/EA_DECISION_CANONICAL_PO_DRAFTING_STANDARD_0219_09092026.md` | Operator decision establishing the 05C canonical PO drafting/final-PDF standard | Approved / Canonical |
| `registers/EA_CANONICAL_DOCUMENT_TEMPLATE_REGISTER_0405_08082026.md` | Canonical XLTM template filenames, Drive IDs, hashes and validation status | Approved / Canonical |
| `registers/EA_CANONICAL_PO_DRAFTING_STANDARD_REGISTER_0219_09092026.md` | Canonical PO rule, PDF reference, logo and legacy editable-template relationship | Approved / Canonical |
| `registers/EA_OPERATOR_APPROVED_COMMERCIAL_TEMPLATE_SOURCE_EVIDENCE_20261119.md` | Initial eleven plus corrected RFQ attachments: redacted SHA-256 identities, visual source selection and outstanding functional QA | SOURCE EVIDENCE / PENDING_REVIEW PROMOTION |
| `registers/EA_LABEL_CREATION_REGISTER.md` | Brother P-touch label workflow and validation history | Active operational register / regulatory release pending review |

## Precedence

Apply current explicit operator instructions first. For the hourly email watch, apply the sources in this order where a conflict exists:

1. `03D_EA_MANUAL_DRAFT_DELETION_SUPPRESSION_RULE_1111_09092026.md` (suppression); `03F_EA_EMAIL_DRAFT_HYGIENE_PROTOCOL_V1_20261011.md` (draft formatting/thread/signature/readback) for known operator-deleted draft suppression;
2. `07B_EA_EMAIL_DRAFT_FOLLOWUP_WATCH_CURRENT_1810_25082026.md` as the current canonical hourly runtime source;
3. `07A_EA_GMAIL_BUSINESS_EMAIL_WATCH_PROMPT_2351_05082026.md` as predecessor/supporting authority where not superseded;
4. `03C_EA_HISTORICAL_EMAIL_CONTEXT_DRAFTING_RULE_0930_07082026.md`;
5. `03B_EA_CALENDAR_EXCLUSIONS_AND_DRAFT_MEETING_OVERRIDE_2351_05082026.md`;
6. `03A_EA_EMAIL_DRAFT_CHANNEL_OVERRIDE_1744_05082026.md`;
7. `03A_EA_CALENDAR_ENTRY_DEFAULTS_0840_31072026.md`;
8. `03_EA_EMAIL_CALENDAR_MEETING_WORKFLOWS.md`;
9. older CRM and follow-up implementation notes.

For document/template work, apply:

1. current explicit operator instruction;
2. the designated current APPROVED/CANONICAL document-specific workflow or explicitly designated alternative template; for NTSN workspace quote/invoice visual output, apply the 07.11.2026 amendments in the indexed quotation and invoice workflows;
3. `05C_EA_CANONICAL_PO_DRAFTING_PDF_LAYOUT_STANDARD_0219_09092026.md` for PO drafting and final PDF;
4. `05B_EA_CANONICAL_XLTM_TEMPLATE_USAGE_RULE_0405_08082026.md` for Quote, Packing List, RFQ and for PO editable-workbook retrieval/functionality when applicable;
5. `05A_EA_DOCUMENT_TEMPLATE_RECREATION_CONVERSION_STATIC_RULES_0349_08082026.md`;
6. `05_EA_DOCUMENTS_TEMPLATES_REGISTERS_INDEXES.md`;
7. current verified source files and connector evidence;
8. older supporting material.

For PO final PDF, 05C supersedes conflicting older 05B visual-layout requirements, including the old default requirement for Address/Website QR graphics. 05B continues to control the legacy functional XLTM/XLSM template when an editable Excel PO is explicitly requested or required.

**Distinct 19.11.2026 operator visual selection (review scope):** The operator separately approved the QR / Delivery information / Purpose of use PO PDF, two quotation and packing-list variants, and supplied a subsequently corrected RFQ PDF. The five-family visual evidence and unresolved functional-master gates are recorded in 05E and its redacted register. These selections do not replace the 05B Excel masters, revise the existing 05C source document in place, or authorize external issue. In the event of a pending design-vs-runtime conflict, retain the current approved functional master and flag PENDING_REVIEW. **The newer, separately approved `05D_EA_COMMERCIAL_DOCUMENT_NAMING_AND_VERSIONED_DRIVE_FILING_20261119.md` is controlling for filenames, distinct draft revisions and company-folder filing; the proposed `05D_NTSN_...` is not an alternative filing standard.**

## Operating rule

Use `active-source/` as the compact source of truth for ChatGPT Project operation. Keep the phase-package archive as build evidence.

Before materially relevant business-email drafting, review the complete current thread and relevant historical correspondence, with particular emphasis on prior NTSN sent replies. Historical replies guide tone, continuity, terminology and relationship context, but changeable facts must be revalidated against current reliable sources.

Known operator deletion of a Gmail draft is an intentional suppression signal under 03D. Automated hourly/recovery routines must not recreate that draft unless a new explicit operator drafting instruction authorizes the specific draft. The 29.09.2026 optimization proposal to scope suppression by thread/case is PENDING_REVIEW and does not modify current recipient-level 03D authority.

The live `Ea Business Email Watch` remains hourly and enabled. Canonical and live timing mode are both `condition_watch`; the prior `exact_schedule` control-plane drift was resolved on 29.09.2026. Resilience, retry and failure-isolation controls remain active.

For template creation, document drafting, document conversion, document recreation, information extraction and recreation/template population involving DOCX, PDF, XLSX/XLSM or derived template formats, apply 05A automatically unless the operator explicitly overrides it. The operator does not need to restate those static rules for each request.

When the operator requests a Quote/quotation, Packing List or RFQ/Request for Quote, retrieve and use the corresponding registered canonical XLTM master under 05B automatically.

When the operator requests a PO/Purchase Order:
- apply 05C automatically for drafting and final fixed-layout PDF;
- use the 05C canonical PDF reference for visual layout only, never as a source of reusable transaction values;
- use current verified quotation/order evidence for prices, items and commercial terms;
- use Libre Baskerville for all visible PO text;
- use only the canonical top-right PO logo;
- preserve the grey divider under every Terms and conditions row;
- place the validated signature/stamp directly on the signature line;
- retrieve the legacy 05B PO XLTM only when an editable Excel PO is explicitly requested or functionally required.

Canonical template Drive folder: `Canonical Document Templates`, ID `19A7iUWZ7WTowDR1TzRsTLmaraxCbIosH`.

05C Drive file ID: `1L_MZD3Y-JnyI6nTHKV7E6eJAUsmtY8wp`.  
Canonical PO PDF reference ID: `1NliiqekZMO6Uii8vTXSs11aoFylXZ8CA`.  
Canonical PO top-right logo ID: `1V4KpZwpXteMHVOAFsZh68bc6juDtfAmq`.

Invoice, payment and customs matters may be reported when material, but must not create calendar entries. Draft meeting invitations follow the current Microsoft Teams location rule in the 03B override.

## Current status

Level 1 baseline: APPROVED for use on 06.07.2026. Post-approval canonical additions and runtime changes remain subject to the targeted validation/readback items below; this does not revoke the approved baseline.  
Level 2A: ACTIVE for controlled internal autonomy by explicit operator instruction on 29.09.2026. Level 2B and Level 2C remain HOLD and require separate validation and explicit operator promotion.

## Required validation

- manual hourly prompt test;
- full-thread, historical-correspondence and attachment-version test;
- notification deduplication test;
- invoice/customs calendar exclusion test;
- confirmed and proposed meeting test;
- Gmail/Inster channel test;
- NTT-AT address and Norwegian terminology test;
- document/template static-rule discovery and precedence test;
- canonical Quote/Packing List/RFQ template selection and Drive retrieval test;
- canonical 05C PO standard discovery and precedence test;
- canonical PO A4/Libre-Baskerville/top-right-logo/signature-on-line/terms-divider visual test;
- populated-template reconstruction and validation-copy test;
- DOCX/PDF/XLSM/XLTM preservation and output-format test;
- formula/validation/VBA-preservation test for canonical XLTM templates;
- target-sheet-only PDF preview/final-output test where legacy workbook rendering is explicitly requested;
- 03D manual-draft-deletion suppression test across hourly and recovery routines;
- verify live and canonical `condition_watch` remain synchronized during scheduled-task audits;
- external-action and Level 2 HOLD test.


## 29.09.2026 Level 1 hardening / Level 2 staging update

The operator approved implementation of the architecture review recommendations while retaining Level 2 HOLD.

Current target:
- Level 1.1 transactional hardening: case/state identity, idempotency, stable draft identity, freshness/concurrency guard, typed failure/reconciliation, deterministic Calendar deduplication, attachment manifest and readback;
- Level 1.2 observability: incremental change detection where managed integrations support it, hourly reconciliation watchdog, audit/metrics and regression tests;
- Level 2A: controlled internal autonomy, ACTIVE;
- Level 2B: revision-bound operator-approved external execution, HOLD;
- Level 2C: future narrow low-risk autonomous external execution, HOLD.

Level 2A controlled internal autonomy was activated. No autonomous send authority, external Calendar authority, pricing/warranty/legal/regulatory commitment, file deletion/sharing/permission change, or universal meeting capture was authorized.


## 30.09.2026 Level 2 managed-backend foundation

The first managed-backend foundation is implemented in GitHub under `level-2/backend/` and is explicitly **NOT_DEPLOYED**.

It establishes persistent case/action/audit schemas, deterministic policy evaluation, idempotency/revision hashing, external-source→sensitive-sink controls, Gmail/Calendar incremental ingestion contracts, least-privilege identity separation and the Level 2B.1 approval-bound Gmail-send staging transaction.

Operational authority is unchanged:
- Level 2A ACTIVE;
- Level 2B HOLD;
- Level 2C HOLD.

Code/design presence does not constitute production activation. Managed database, webhook/Pub/Sub infrastructure, identity separation, approval storage and external-integration tests must be provisioned and validated before any Level 2B promotion.


## 30.09.2026 live integration-stage checkpoint

The connected NTSN Gmail, Google Calendar and Drive Level 2A read surfaces have passed live validation. This confirms connector reachability only; it does not deploy event-driven infrastructure or grant additional authority.

New implementation artifacts under `level-2/backend/`:
- `runtime/DEPLOYMENT_RUNBOOK.md`;
- `runtime/staging.env.example`;
- `runtime/preflight.py`;
- `validation/LIVE_CONNECTOR_VALIDATION_2026-09-30.md`;
- `tests/test_preflight.py`.

The preflight fails closed when core infrastructure is missing or if Level 2B/external send/external Calendar execution flags are enabled in a Level 2A deployment.


## 30.09.2026 event-runtime scaffold

Ea Level 2 backend now includes a repository implementation of the inbound notification boundary. It parses Gmail Pub/Sub and Calendar change notifications into stable event envelopes, provides a durable-ingestion SQL migration, and exposes health/readiness/webhook endpoints.

The runtime fails closed: without a passing deployment preflight and attached durable EventStore, webhook requests receive 503. The test-only in-memory store does not constitute production durability.

This advances Level 2A infrastructure readiness only. Level 2B/2C authority is unchanged.


Runtime readiness now requires both durable event persistence and authenticated webhook delivery. Test-only adapters are explicitly non-production and cannot satisfy readiness outside `EA_ENV=test`.


## 30.09.2026 durable adapter checkpoint

The Level 2A repository runtime now contains production-capable PostgreSQL event persistence and Google delivery-authentication adapters. This removes the repository-code blocker for durable notification acknowledgement, but does not provision or activate any managed infrastructure.

Cloud watch registration remains prohibited until the deployed runtime reports ready with the real database and real delivery-auth configuration.

## Personal Finance Senior Advisor integration — 06.10.2026

### Personal finance capability

| File | Purpose | Status |
|---|---|---|
| 04A_EA_PERSONAL_FINANCE_SENIOR_ADVISOR.md | Personal/household finance routing, analysis, privacy and action boundaries | Approved / Active |
| knowledge/finance/PERSONAL_FINANCE_ADVISOR_PROTOCOL_CURRENT.md | Full finance protocol | Current mirror |
| knowledge/finance/PERSONAL_FINANCE_ADVISOR_CORE_INSTRUCTIONS.md | Finance core instructions | Current mirror |
| knowledge/finance/PERSONAL_FINANCE_ADVISOR_SPECIFICATION_CURRENT.md | Finance implementation specification | Current mirror |
| config/personal-finance/financial_state.schema.json | Machine-readable minimized financial state | Active schema |
| registers/EA_PERSONAL_FINANCE_CAPABILITY_REGISTER_20261006.md | Capability registry entry | Approved / Active |
| validation/EA_PERSONAL_FINANCE_INTEGRATION_VALIDATION_20261006.md | Integration validation | Static PASS |

For personal/household finance, precedence is current explicit operator instruction, 04A, finance protocol/core instructions/specification, verified private financial state, then current authoritative external sources. Business finance remains under 04.


## 10.10.2026 — Daily calendar briefing addition

The explicit operator instruction adds the unified calendar as a section of the Ea daily native scheduled run. Refer to `07C_EA_UNIFIED_CALENDAR_DAILY_BRIEFING_20261010.md`. `Ea Daily Calendar Briefing` was enabled at 07:00 Europe/Oslo daily; the hourly business-email watch is unchanged. The formerly enabled Morning/Mid-Day states in the 29.09 canonical snapshot conflicted with the 10.10 live disabled states. Morning reactivation is based on the new operator instruction, not assumed continued operation. Mid-Day and Evening stay disabled. Do not interpret this as activation of an interactive sidebar calendar or full two-way connector synchronization.


## 07B current Google Docs mirror — 11.10.2026

GitHub `active-source/07B_EA_EMAIL_DRAFT_FOLLOWUP_WATCH_CURRENT_1810_25082026.md` is controlling. The verified native Drive mirror is [07B current workflow](https://docs.google.com/document/d/1hWjnqY2jYH1T_FE7C6Cb4Pjj6r3P0YmlPmwa2QAALmo/edit); older raw Drive 07B file `18zaiG1ykgh_Z0ltdG1Vc9eNJDy8ue2r3` remains read-only historical evidence (29.09.2026). Apply 03F formatting, same-draft update/readback and 03D suppression. Espen sender/alias profile and UI signature handling remain PENDING_REVIEW; do not equate historical Espen SENT evidence with current send-as availability. Validation: `validation/EA_EMAIL_DRAFT_HYGIENE_V1_VALIDATION_20261011.md`.


## 11.10.2026 — Espen Outlook manual-copy override

Latest operator-approved sender-specific rule: all emails written on behalf of Espen Olsen must appear in a plain-text code block inside ChatGPT, subject separately, for manual copying into Outlook. Never create/update Gmail drafts or send as Espen. Outlook controls the manual sender, signature and sending; omit a full manual signature by default. This rule overrides the older Gmail-by-default/Inster recipient-only handling for Espen. For Ruben and other sender profiles, default Gmail drafting rules remain effective. See active-source 03F, 03A, 03 and 07B. Preserve 03D suppression and Level 2 boundaries.


## 12.10.2026 — Approved Gmail auto-signature rule

Ea must NEVER add signature blocks into saved Gmail draft bodies; Gmail automatically applies the configured signature. QA checks zero Ea-added signatures, without claiming connector readback proves visual Gmail insertion. Supersedes prior 03F/03/07B language to insert “one signature.” Espen's separate in-chat code-block for manual Outlook remains unchanged. Preserve 03D, governance and no-send. Implementation staged in protected-branch PR until checks and merge.


## 14.11.2026 — Supplier sample workflow and schedule verification

The operator-approved 03I lifecycle governs multi-party source reconciliation, clean unsent supplier/customer drafts, manufacturer LOT and final PDF-label gating, freight/handling/dispatch estimates and duplicate-safe private Calendar follow-ups. See 03/05/07/07B/08 for scoped links and test gates. Independent native task read on 14.11.2026 shows `Ea Business Email Watch` **DISABLED** despite historical enabled text in 07B; `Ea Lead Changes` remains ENABLED daily. Do not assume unattended hourly watch operates or re-enable it without scoped authority. Level 2B/C and external sending remain HOLD.

## 14.11.2026 — Current native business Email Watch configuration (19:30 Europe/Madrid)

**LIVE VERIFIED:** Existing task `Ea Business Email Watch` (`6a6336e9994c8191b25966dc451c2db0`) is **PAUSED** (`is_enabled=false`); `condition_watch` and the HOURLY schedule remain unchanged, with Europe/Oslo timezone. The operator explicitly requested preparation and will perform enablement. Older historical text in this index/07B/knowledge/13 stating **ENABLED** is a stale state assertion, not an approval to turn it on. No unattended run was validated as a result of this prompt edit.

The native prompt was updated in place with the 03I manufacturer-to-customer sample procedure (including bottle printable dimensions and spray hardware), newest 03F zero-manual-signature override, 03D recipient suppression, sender verification, current Gmail/Calendar evidence-first behavior, no-reminder internal follow-ups, bounded action-first backlog, and no external effects. The current connected Gmail draft actions do not expose `from_address`; a historical 04.11 statement claiming explicit selector support is not proof of current capability. Stored From/header verification remains mandatory. The GitHub 07B source is still controlling; the Drive 07B Google Docs mirror is a dated derived copy, not independent authority. Level 2A controlled internal ONLY; Level 2B/2C HOLD. Operator enablement and first actual scheduled run are outstanding.

### 14.11.2026 — Later observed Email Watch enabled state (19:44 Europe/Madrid)

Following the paused configuration/readback documented above, a **separate later** native provider read showed `Ea Business Email Watch` `is_enabled=true` with `updated_at=2026-11-14T18:36:41.586938Z`. Ea did not send an enable action and actor attribution is NOT_VERIFIED. The prompt, hourly `condition_watch` mode and Europe/Oslo timezone remain intact. This later observation supersedes the earlier paused snapshot for status only; the user's original plan to enable separately and the no-external-action controls remain as instructed. No new unattended run or notification receipt has been confirmed.

## 29.11.2026 — Gmail-first drafting and lead reconciliation clarification

The operator explicitly requires actual sent and received Gmail correspondence to govern drafts and updates to the Lead Book. Apply the current 03F and 07B Gmail-first source gates and canonical Lead/Customer Follow-up SOP: independent mailbox discovery (not just existing register rows), full relevant threads and related historical sent replies, material attachments, targeted personal-business mail, pagination and current draft checks. Register-only drafting is not permitted. Reconcile verified source evidence into the existing CRM under scoped authority; preserve suppression and all external-action gates. Repository updates do not prove unattended runtime adoption.

## Business knowledge retrieval — operator-requested source adoption candidate (16.12.2026)
Before drafting every company business email, meeting memo, technical note or proposal, resolve the product, industry segment and project/case; retrieve the relevant records from the authorized private business knowledge bank through the existing memory discovery procedure. Revalidate relevant current source documents, full correspondence and approved decisions. Missing/no-match/stale/conflicting records require primary-source fallback, omission of unsupported assertions or explicit confirmation pending. Record scoped retrieval coverage and revisions internally; never publish private locators or customer content. After reviewing new information, prepare a deduplicated evidence-linked candidate; do not treat generated drafts as evidence. Only the separately qualified, explicitly authorized private writer may persist eligible non-sensitive, verified, nonconflicting facts. Claim, price, commercial, regulatory, confidentiality and conflict candidates remain pending review. Existing suppression, draft identity/readback, no-send, Level 2B/C HOLD, and 07B step 20 remain unchanged. No unattended knowledge writes are activated by this source candidate; native task adoption and independent runtime qualification must be verified separately.
