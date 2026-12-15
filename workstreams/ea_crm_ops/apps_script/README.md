# EA CRM writer — Apps Script deployment candidate

**Work ID:** EA-CRM-OPS  
**Classification:** SOURCE CANDIDATE / NOT DEPLOYED / NOT LIVE-QUALIFIED.  
**Scope:** 11 approved controlled text fields in existing Leads, Opportunities, Follow_Ups, Pipeline_6M and Historical_5Y rows. No identity initialization, append-only business Activity writes, financial effects, permission changes, external sending or Level 2B/C activation. Field map pinned to blob 08baa5de62ba9d60a50551d1156d41d4aa7ba81a. The other approved fields remain outside this candidate.

## Boundary and recovery

`Code.js` is a real Google Apps Script provider adapter (not an installed script). It uses the Advanced Sheets service for raw grid reads and native batch updates. The private configuration is absent by default; source merge cannot enable it. Script configuration, deployment identity and acceptance receipts are trusted administrative inputs; their existence is NOT independently sufficient evidence of qualification. Verify actual active/effective identity and all deployment, scope, revision and target rights separately.

The writer holds one ScriptLock for preflight, private Audit_Log PREPARED append/readback, exact before-state recheck, and one atomic Sheets batch containing business cell updates and a COMMITTED receipt. A fresh provider read checks the receipt and exact after-values. A transport exception is not retried. Replays compare the same digest, and unresolved PREPARED transactions prevent further business writes pending controlled reconciliation. The original before/after text is confined to the authorized private CRM Audit_Log; do not put it in GitHub or execution logs. The existing redacted EA-CRM-OPS GitHub ledger remains the canonical work-ID ledger. The existing private Audit_Log is the transactional write-ahead and receipt store, not a new governance ledger.

**Critical limitation:** Google Sheets batchUpdate is atomic within a request, not a required-revision conditional write against independent collaborators. ScriptLock serializes calls to the SAME script project, not direct Sheets edits or unrelated scripts. The code only provides conditional behavior at its own boundary if exclusive write-path control is actually established. Do not activate if any interactive connector, scheduled workflow, script or direct owner edit can race this writer. Do not treat administrative receipt strings, a successful test against mocks, or a read-then-write recheck as provider CAS. Existing direct owner editing rights mean exclusivity has not yet been proved. A different architecture or an explicitly approved controlled maintenance window with equivalent enforceable guarantees may be required.

## Deployment prerequisites — all outstanding until independently verified

1. Identify an existing approved private Apps Script project and standard Google Cloud project, or obtain approval for an exact new deployment target. Verify owner/deployer identity, permissions, approved OAuth scope, provider API availability, budget, revocation and deadline. Do not create credentials in chat.
2. Install only reviewed Code.js and appsscript.json; **do not deploy writer.test.js**. Enable the Advanced Sheets service only in the qualified project. API executable access must be MYSELF; scripts.run requires the same standard Google Cloud project and scoped OAuth. No public web app.
3. Prove actual exclusive write path and denial of competing writers, including native task/interactive connector and direct editing; do not change sharing/permissions or cancel managed HOLD without explicit scope. Qualify how authorized manual edits are serialized. Verify protected script configuration and no bypass, target identity, exact current field map, pinned deployment/version, existing Audit_Log headers and reserved deterministic Audit ID allocation (EA-AUD-WR-{sha256(operationId)}-P/-C). No existing ID is changed.
4. Only in a separately authorized target: configure private ScriptProperties EA_CRM_WRITER_CONFIG (enabled:false initially) with targetId, ownerEmail, sourceSha (reviewed exact runtime source revision), mappingBlob, authorityRef, deploymentReceipt, exclusiveWriterReceipt, auditAllocationReceipt. Receipts are 64-character lowercase SHA-256 integrity pointers to independently verified acceptance evidence; they do not grant rights. Do not set enabled:true merely to test real data.
5. On an authorized isolated fixture qualify the actual script/advanced service, two competing callers, stale/moved/duplicate IDs, formula/validation rejection, prepare and commit timeout recovery, duplicate replay, restart durability, private audit contents, unauthorized identity rejection, direct-writer denial, rollback and independent post-write readback. Confirm native scheduler can invoke scripts.run under the correct identity; do not infer this from Drive connector access. Only then bind an exact real CRM change and enable within current approved scope.
6. If PREPARED exists without COMMITTED, stop further business transactions. Inspect private exact before/after values and provider receipt independently. Resolve the incident through a separately reviewed recovery operation; no deletion, blind retry, or automatic rollback. Disable by setting enabled:false through approved administrative path if needed; retain all receipts.

## Request contract

Single function eaCrmWrite(request). Private request fields: operationId (opaque unique key), sourceSha, mappingBlob, authorityRef, sourceEvidenceDigest, expectedBeforeDigest and changes (1–12; one target spreadsheet). Each change contains numeric sheetId, 1-based row and column, stable rowId, exact nonempty literal string before and after. No formulas, validated cells, duplicate targets, identity columns, dates/numbers or arbitrary range writes. Sort changes by sheetId, row, column. expectedBeforeDigest is SHA-256 UTF-8 of compact JSON array of [sheetId,row,column,rowId,before], in sorted order. The server independently checks exact row identity uniqueness, header and current raw cell values. Receipts store request digest and exact before/after arrays inside private Audit_Log. Results return only status, code, receipt pointer and changed count. Do not supply raw source correspondence.

Regression: `node --test workstreams/ea_crm_ops/apps_script/writer.test.js`. Mocked tests exercise provider request shapes and transaction branches, not real provider or scheduler qualification. Existing Python controls remain unchanged.

References:
- https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/batchUpdate
- https://developers.google.com/apps-script/reference/lock/lock-service
- https://developers.google.com/apps-script/api/how-tos/execute
- https://developers.google.com/apps-script/manifest/web-app-api-executable

## Fixture and field expansion

The existing write-once marker sheet is evidence for its bounded test only. A fixture for this adapter must have synthetic rows, the numeric sheet IDs, header rows and stable row IDs expected by `TARGETS`, and the `Audit_Log` layout expected by the receipt parser. Bind the exact fixture ID, authorized principals, test window, zero incremental spend and disable/recovery procedure to the approved deployment record before execution. Confirm the runtime principal holds the only ordinary write path and verify denied edits from other paths. Keep any privileged recovery path out of concurrent operation.

The approved map includes 29 further controlled updates and 27 append-only nonidentity fields. Before expanding the controlled-update allowlist, use bounded raw-grid reads to confirm type, validation, formula and blank-cell behavior. Implement updates by verified field contract and exercise stale before-state, malformed values and preservation of formatting and validation. Handle append-only business actions through a distinct transaction path within the same writer, with a stable record key, schema validation and duplicate replay tests. The approved mapping regression checks that every allowed cell is pinned to a controlled-update field and that its row key is immutable.

## Review-ready isolated fixture envelope (proposal, not approved)

Use one **blank, synthetic-only** private spreadsheet; do not copy the CRM or reuse the write-once marker sheet. Propose 20 rows × 26 columns on each of the six tabs. Set numeric sheet IDs at creation; paste text headers and fixtures as literal strings. No formulas or validation except in the explicit negative-test cases. Before any write, independently verify all expected IDs, dimensions, headers, literal target cells, empty audit data rows, sharing and absence of business data.

| Tab | Numeric ID | Header row | Identity in column A | Writable fixture headers |
| --- | ---: | ---: | --- | --- |
| Leads | 1001 | 3 | Lead ID | N Next action; R Source reference |
| Opportunities | 1004 | 3 | Opportunity ID | Q Next action; T Source reference |
| Follow_Ups | 1006 | 3 | Follow-up ID | J Latest confirmed status; K Required action; O Dependency/risk; P Source/thread |
| Pipeline_6M | 2001 | 2 | Lead ID | K Recommended next action |
| Historical_5Y | 2002 | 2 | History ID | H Next review action; I Evidence thread / message ID |
| Audit_Log | 1010 | 3 | Audit ID | A3:M3 exactly as AUDIT_HEADERS; no business field writes |

Use the first two data rows on each business tab, with stable unique synthetic row IDs within each tab and nonempty fixture text in all writable cells. The 11 implemented fields are a subset of the 67 approved nonidentity fields; the 14 immutable identity fields remain protected and are not targets. The fixture tests current behavior only; it grants no right to enable other fields.

**Owner/administrator decisions needed:** approve the exact private fixture, Apps Script project and linked standard Cloud project, existing authorized deployer/test principal, exact reviewed source revision and version, two manifest OAuth scopes and required APIs, test clock window, zero incremental spend, and shutdown owner. Record exact restricted IDs, scope evidence and rollback in the existing private qualification record, not this repository. Reuse approved resources only if available; do not enable billing, add grants, create credentials, or create/deploy resources before approval and provider verification. A Cloud Console 403 or an unverified project means stop before deployment. The Sheets OAuth scope is not restricted to the fixture by ID: verify the test principal's effective access or keep execution blocked. The executable stays MYSELF; no public web endpoint or schedule.

**Test order:** independently capture initial fixture snapshot; verify default-disabled denies operations without mutation; in the approved isolated window only, verify authorized identity and independent competing-path denial before enabling fixture writes; verify stale, moved and duplicate row identity, wrong headers, formulas and validation reject with unchanged baseline; run a synthetic write with independent before/after grid and PREPARED/COMMITTED receipt readback; check same-operation replay, changed-payload rejection and concurrent calls; test recovery with controlled fixture fault simulation, never by disrupting a live provider; disable and verify closure and retained receipts. Allocate a fresh approved empty fixture or sufficient unused audit rows before exhaustion, never delete receipts to reset. Document distinct results for same-script serialization, competing-path denial and scheduler identity. No acceptance credit for a proof that the available principal or host cannot actually exercise. Production, live schedules and AUD-019 remain unchanged.
