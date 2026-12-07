# Free Printable Paperwork Kit

Free fillable, printable worksheets for adults drowning in paper: **bill tracker**, **medication list**, **emergency contacts**, and **document locator**. Print them, fill them in by hand, keep them where you need them. No account, no app, nothing is stored online.

Credit: **Asdale Dynamics, LLC**.

## What's inside

| Worksheet | What it tracks |
|-----------|----------------|
| Bill Tracker | Recurring and occasional bills, due dates, amounts, payment status |
| Medication List | Daily and as-needed medicines, doses, doctors, pharmacies, refill due dates, allergies |
| Emergency Contacts | Family, doctors, schools, utilities, nearest hospital, poison control, ICE contact |
| Document Locator | Where IDs, insurance, property, tax, and legal papers are stored, plus review dates |

Each worksheet is available as Markdown source (`worksheets/`) and as print-ready HTML (`html/`) with `@media print` styles so it prints cleanly at 100% scale.

## Usage

Open any worksheet directly in your browser and print it:

```
# Bill tracker
open html/bill-tracker.html

# Medication list
open html/medication-list.html

# Emergency contacts
open html/emergency-contacts.html

# Document locator
open html/document-locator.html
```

On Windows, replace `open` with `start`; on Linux, replace `open` with `xdg-open`:

```
start html/bill-tracker.html
xdg-open html/bill-tracker.html
```

Then press **Ctrl+P** (or **Cmd+P**) and print at 100% scale. Fill in by hand with a pen. Keep one copy where you open your mail, and keep the emergency contacts sheet on the fridge.

Run the automated tests:

```
npm install
npm test
```

Or with plain Node (no install needed):

```
node --test
```

## Who this is for

Adults managing household paperwork — especially seniors, caregivers, and adults with ADHD or low energy who find paper overwhelming. Stuffing bills and medication lists in drawers leads to missed due dates and missed refills. This kit gives you one place for it all, on paper, under your control.

## Credit

Created and published by **Asdale Dynamics, LLC** (Dylan Asdale, founder — Indiana, formed October 2026). Plain-English, step-by-step tools for beginner-friendly AI education, life-admin helpers, and small-business guides. See also *The Massive AI Manual* and dylanasdale.github.io.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
