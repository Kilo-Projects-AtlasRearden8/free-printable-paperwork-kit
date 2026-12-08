# STATUS

## What was built

Free Printable Paperwork Kit — fillable, printable worksheets for adults drowning in paper, credited to Asdale Dynamics, LLC. No account, no app, nothing stored online; print and fill in by hand.

Four worksheets, each in Markdown source (`worksheets/`) and print-ready HTML (`html/`) with `@media print` styles:

- `bill-tracker` — recurring and occasional bills, due dates, amounts, payment status, confirmation numbers
- `medication-list` — daily and as-needed medicines, doses, doctors, pharmacies, refill dates, allergies (education only, not medical advice)
- `emergency-contacts` — family, medical and service contacts, local emergency services, ICE contact
- `document-locator` — where IDs, insurance, property, tax, and legal papers are stored, plus review dates

Also included: `README.md` (Usage section with copy-paste commands, warm beginner-friendly tone, credit), `LICENSE` (MIT, exact copyright line), `package.json` (`npm test` / `node --test`), `tests/kit.test.js` (25 automated offline tests), `.gitignore`, `idea.md`, `STATUS.md`.

## How to run it

Open and print any worksheet:

```bash
open html/bill-tracker.html
open html/medication-list.html
open html/emergency-contacts.html
open html/document-locator.html
```

(Windows: `start`; Linux: `xdg-open` instead of `open`.) Then press Ctrl+P / Cmd+P and print at 100% scale.

Run the test suite:

```bash
npm install
npm test
```

Or without installing anything:

```bash
node --test
```

## Verification results

- `npm test` (Node 20.19.2, `node --test`): **25/25 pass, 0 fail**
  - All 4 HTML worksheets and 4 Markdown sources exist and are substantive (>2000 chars)
  - All HTML has valid structure (DOCTYPE, html/head/body, h1, tables, balanced tags), print CSS, and Asdale Dynamics, LLC credit
  - All Markdown credits Asdale Dynamics, LLC, is labeled fillable/printable, and has fillable blank cells
  - All files contain no incomplete/placeholder content
  - `README.md` has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC
  - `LICENSE` has the exact line `Copyright (c) 2026 Asdale Dynamics, LLC` and is MIT
- Repository: git initialized, two commits on `main`. Nothing pushed, no remote created.

## Known gaps

- HTML files are hand-written from the Markdown sources; there is no build script to regenerate HTML from Markdown. Keep the two in sync by hand.
- Print output was validated via `@media print` CSS and markup structure, not by visual rendering of a printed page.
- Worksheets are US-centric (poison control number, state ID terminology); adapt locally as needed.
