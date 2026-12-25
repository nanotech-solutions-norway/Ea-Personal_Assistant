# Ea Quotation Generation Workflow — 11:11, 05.08.2026

**Status:** APPROVED / CANONICAL  
**Authority:** Current explicit operator instruction  
**Subsystem:** Documents / Quotations / Google Drive / Gmail  
**Scope:** QUOTATIONS ONLY

## 1. Mandatory separation from invoices

Quotation generation and invoice generation are separate workflows.

When drafting or correcting a quotation:

- use only the quotation workbook, quotation PDFs and quotation records;
- use only the `Quote` sheet from the current quotation workbook;
- do not use invoice templates, invoice workbooks, invoice numbering, invoice status fields, due-date blocks, invoice VAT layouts or invoice filing rules;
- do not convert a quotation task into an invoice task;
- do not create, update or attach an invoice unless the operator separately instructs and approves the invoice action;
- ignore non-quotation sheets such as packing-list, product-maintenance, customer-import and other administrative sheets except when they are required to populate the quotation workbook itself.

## 2. Controlling source hierarchy

Use the following sources in order:

1. Current explicit operator instruction.
2. This canonical quotation-generation workflow.
3. The current `Quote - v5.31.xlsm` quotation workbook and its `Quote` sheet.
4. Recent `RAW - [quotation reference].xlsx` quotation workbooks.
5. Recent approved quotation PDFs, prioritizing files created or modified within the previous three months.
6. Older quotation files only as supporting evidence when recent sources are insufficient.

Do not reconstruct a quotation from a generic document, invoice template, email body or plain-text table when the quotation workbook or recent quotation PDF is available. Prefer editing a copy of one of the operator-designated guideline quotations or the current quotation workbook so that the original layout remains intact.

## 3. Primary quotation guidelines and recent evidence

The operator-designated primary visual guidelines are:

- `Quotation - ITYCS-20260729-01` — Hirec PFS10 quotation
- `Quotation - ITYCS-20260701-01` — Hirec PFW9 quotation

Use these two quotations as the first visual comparison for every new or corrected quotation. Preserve their page geometry, section order, label spelling, line positions, grey item header, note box, signature/stamp area and footer. The source labels `Costumer`, `Qnt.` and `Sub total` are template labels and must remain unchanged unless the operator explicitly approves a template revision.

Additional quotation evidence within the three-month review window includes:

- `MH-20260728-03` — 28.07.2026
- `ES-20260608-01` — 08.06.2026
- `MH-20260522-01` — 22.05.2026

The associated recent RAW quotation workbooks confirm that the controlling output is the `Quote` sheet. These sources are quotation evidence only and must not be treated as invoice templates.

## 4. Mandatory quotation layout

Preserve the approved 2026 NanoTech Solutions Norway AS quotation design:

- one-page A4 portrait format when content reasonably fits;
- Libre Baskerville typography and source font hierarchy;
- `Quote` heading at the upper left;
- quotation date at the upper right;
- NanoTech Solutions Norway AS logo in the upper-right header area;
- customer and vendor columns beneath the header;
- ruled `Terms and conditions` section;
- grey item-table header with the columns `Description`, `Unit`, `Qnt.`, `Price` and `Sub total`;
- ruled item rows;
- `Total order value` block at the lower right;
- bordered note box at the lower left;
- source stamp/signature block at the lower right;
- `Main Office` footer at the lower left;
- original margins, spacing, line weights, table geometry and section positions;
- the exact source labels and capitalization, including `Quote`, `Costumer`, `Vendor`, `Terms and conditions`, `Items`, `Qnt.`, `Sub total`, `Total order value`, `Note:` and `Main Office`.

Do not substitute:

- a plain-text or word-processing quotation layout;
- a generic corporate quotation layout;
- a large `QUOTATION` banner layout;
- an invoice-style summary table;
- the separate legacy 2023 blue-header quotation design unless explicitly instructed.

## 5. Variable fields permitted for editing

Change only the fields required for the specific quotation:

- quotation date;
- customer company, contact and delivery/billing address;
- verified EORI or tax identifiers, otherwise leave the field blank;
- vendor contact when required;
- quotation reference;
- payment terms;
- currency;
- discount;
- lead time;
- quote-approval status;
- transportation terms;
- carrier;
- application method;
- quotation validity;
- item descriptions;
- units;
- quantities;
- unit prices;
- subtotals;
- total order value;
- quotation-specific notes;
- signature block only when the selected approved template or operator instruction requires a different authorized signatory.

Do not add unverified commercial, tax, customs, dangerous-goods, warranty, delivery or product-performance commitments.

## 6. Draft and approval status

- Commercial content remains `PENDING_REVIEW` until explicitly approved by the operator.
- Record status in the existing `Quote approval` row.
- Do not redesign the header to add a new status banner.
- Layout approval does not approve prices, quantities, terms, recipient data or external issue.
- Do not send or externally share the quotation without explicit approval.

## 7. Naming and reference control

- Customer-facing PDF filename: exact quotation reference only, for example `ST-20260731-01.pdf`.
- Editable quotation source base name: exact quotation reference only.
- Gmail attachment and Drive quotation filename must match the exact quotation reference.
- Do not add `Quotation -`, customer names, `FINAL`, `APPROVED`, `REVISED`, `_v2` or other suffixes.
- A new commercial issue receives the next sequential reference.
- A non-commercial correction may overwrite the same quotation only when the operator treats it as the same quotation.

## 8. Item and total controls

Before export:

1. Confirm each line description, unit and quantity.
2. Confirm unit price and subtotal independently.
3. Confirm discount treatment.
4. Recalculate the total order value.
5. Confirm currency formatting and decimal separators.
6. Confirm that transport, handling and product lines are not duplicated.
7. Confirm that quotation values were not imported from an invoice.

## 9. Note-box controls

Keep notes concise enough to remain inside the source note box. Use only quotation-relevant conditions, such as:

- special sample or MOQ handling;
- appearance after application;
- carrier or dangerous-goods dependency;
- excluded destination charges;
- other operator-approved quotation conditions.

Do not place invoice payment instructions, invoice due dates, bank-remittance blocks or invoice legal wording in the quotation note box.

## 10. Border and geometry preservation

When changing any value:

- preserve every original grey horizontal rule;
- restore the complete rule if an edit covers or removes any part of it;
- preserve the note-box border, item-table rules and total-block rules;
- do not leave white gaps beneath replaced values;
- do not change page margins or move source graphics unless explicitly instructed.

## 11. Validation gate

Before reporting a quotation as complete:

- compare it visually against both operator-designated guideline quotations when available, and at minimum against one recent quotation PDF from the previous three months;
- validate the controlling source is a quotation source and not an invoice source;
- render the PDF and inspect it at high zoom;
- confirm one-page A4 output when expected;
- confirm no clipped text, overlaps, missing glyphs or substituted fonts;
- confirm the logo, customer/vendor columns, terms table, item table, total block, note box, signature and footer are present;
- confirm all modified ruled rows have continuous borders;
- confirm reference, date, recipient, terms, line values and total;
- confirm filename and Drive parent by readback;
- confirm no invoice was created, modified or attached as part of the quotation task.

## 12. Drive and Gmail boundaries

- Draft quotation files may remain in the quotation working area until approved.
- Create or use the customer quotation folder only according to the approved quotation filing workflow.
- Do not file quotation drafts in the invoice archive.
- Do not attach invoice files to quotation emails.
- Do not send the quotation email without explicit operator approval.

## 13. Confidentiality

Public GitHub instructions and learning records must not contain customer addresses, personal email addresses, confidential correspondence or private commercial attachments. Customer-specific quotation files belong in controlled Google Drive storage.

## 14. Operator-approved visual-template adoption — 07.11.2026

The operator's latest instruction adopts the attached NTSN quotation examples as the required visual references for PDFs generated by the NTSN Quote & Commercial Workspace. This dated amendment supersedes conflicting earlier layout/source descriptions in this workflow for workspace-generated quotation PDFs; all other controls in this workflow remain in force.

Use the attached examples as visual references only. Do not reuse their customer, contact, address, product, price, quantity, reference, date or transaction data. Do not transfer invoice content into a quotation.

Required output structure:

- A4 portrait, one page where content fits; Quote heading at upper left, date and NTSN mark at upper right;
- customer and vendor columns below the heading;
- ruled Terms and conditions section;
- shaded item header and ruled rows with Description, Unit, Qnt., Price and Sub total columns;
- Total order value at lower right, bordered Note: box at lower left, authorized signature/stamp block, and Main Office footer;
- preserve the sample's spacing, line rules, typography hierarchy and restrained grayscale presentation. The template labels Costumer, Qnt. and Sub total are retained because they appear in the approved reference; revise only after a separate operator instruction.

Quotation tax display: do not show a VAT/tax line or mention VAT in the quote, including an explanatory “excluded” statement. Preserve the approved total order value and currency presentation.

Packing lists remain separate logistics documents and must use their own approved sample/layout. They must not be folded into the quotation or inherit quote totals as delivered quantities or weights. Use operator-entered or verified shipping details; leave unknown fields blank and do not infer actual delivery.

Before delivery, render and visually compare the generated PDF with the supplied quotation examples, check page size/count, logo, table geometry, note/signature/footer placement, arithmetic, clipping and text overflow. A visual-template approval does not approve commercial content, recipient data, prices, issue or sending.

## 15. Mandatory quote fidelity and arithmetic gate — 16.11.2026

Apply this gate to every quotation created or corrected from the approved workbook and visual references. Follow the canonical workflow and the selected reference layout exactly; do not use an improvised PDF recreation or export path that drops template assets, changes scaling, or alters typography. If the workbook export cannot preserve the approved layout, stop and correct the source/template or use a verified export route before providing the quotation.

### Source and visual fidelity

- Start from the current approved quotation workbook/template and edit only the `Quote` sheet for quotation content. Preserve macros, formulas, styles, images, row heights, page setup and print area.
- Match the selected recent reference quote’s one-page A4 portrait proportions: customer/vendor columns, vertical spacing, line positions, item table, total block, note box, signature area and footer. Check at actual page size and high zoom after export.
- Confirm the NTSN logo is visible in the upper-right header. A logo asset merely existing in the workbook package is not sufficient; confirm it appears in the exported PDF.
- Preserve the exact customer legal name and contact placement, with the same company-to-contact spacing and address line rhythm as the selected reference.
- Use the correct authorized signer’s approved combined stamp/signature asset once. Align its image and handwritten signature to the signature line as in the reference. Do not duplicate a stamp embedded in a combined signature asset, substitute another signer, or report success if either mark is missing or misaligned.
- Use Libre Baskerville with the reference’s regular, bold and italic hierarchy. Confirm the email and web links use the reference blue and underline treatment; verify both links remain correct and active.
- Keep every line in the note box flush left with no first-line indent. Preserve the note font and line spacing from the selected reference, fit all note text inside the box, and do not let any line touch or cross the border.
- Use the approved product name and net quantity/weight in the item description. Exclude internal article/SKU numbers unless the operator explicitly requests them.

### Price and discount calculation

- The `Price` column shows the unit price before discount.
- The `Sub total` column equals quantity × pre-discount unit price, less the applicable discount under the approved product discount rules. The order total equals the sum of discounted subtotals.
- Preserve the underlying formulas and number formats. Do not replace formulas with pasted display values. Ensure the exported PDF displays the pre-discount unit price and discounted subtotal/total consistently.
- Show the discount percentage visibly with a percent sign and in regular weight unless the approved template specifies otherwise. Use a numeric percent format or a single literal percent sign; never omit the sign, duplicate it, or bold the value unintentionally.
- The note must describe the price/subtotal basis accurately and must not contradict the displayed arithmetic.

### Stop-before-export checklist

Before export, verify all of the following against both the workbook and rendered PDF:

1. Product name and weight are exact, with no unrequested article number.
2. Unit price is pre-discount; discounted subtotal and total recalculate correctly; displayed discount includes exactly one `%` character.
3. Customer company/contact spacing, page proportions, logo, email/web colors and working links match the approved reference.
4. Note font, box fit and flush-left alignment are correct on every line.
5. The correct single stamp/signature asset aligns with the signature line.
6. The PDF has the expected page size/count and contains no missing glyphs, clipping, overlap, accidental bolding, displaced elements or absent artwork.
7. The workbook’s formulas/macros and source styles remain intact; provider readback confirms the saved files are the versions just inspected.

If any check fails, do not provide the export as complete. Correct the source and re-render/review it first. Keep the quotation `PENDING_REVIEW` and unsent until the operator approves its commercial content and issue.

## Transportation terms — operator instruction 25.12.2026

- Default for future customer quotations: **DAP (named place of destination), Incoterms® 2020**. Replace any inherited FCA/EXW/default transport wording in the working quotation; preserve the approved row layout.
- Verify the actual agreed destination before export; specify the named place in the transportation terms row, or in the note box if the row cannot accommodate it. If unknown, keep the quotation PENDING_REVIEW until confirmed rather than inventing a location.
- Confirm seller-arranged delivery and the cost/risk allocation under DAP, including packing and transport to the named destination. Buyer generally handles import clearance, applicable import duties/taxes and unloading unless separately agreed; do not imply DDP or tax-inclusive delivery. Confirm any special cargo, customs and delivery responsibilities before commercial approval.
- Reconcile the supplier's delivery terms, actual freight/handling cost, customer freight charge, requested delivery date and customer PO against the proposed DAP terms. Do not duplicate freight or silently treat FCA/EXW and DAP as equivalent. Record discrepancies for operator review and obtain agreement where needed.
- A verified transaction-specific alternative explicitly authorized by the operator overrides this default. Earlier issued quotations and orders remain unchanged unless separately instructed. This amendment does not approve commercial terms, issue, sending, payment or external commitments.
- Validate the DAP text, named destination, freight arithmetic and consistency against both the source workbook and rendered PDF before delivery. Reference: ICC Incoterms® 2020 DAP explanatory guidance (https://academy.iccwbo.org/incoterms/article/incoterms-2020-dap-or-ddp/).
