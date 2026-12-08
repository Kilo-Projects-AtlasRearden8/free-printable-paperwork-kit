# Free Printable Paperwork Kit

A free, fillable, printable kit for adults drowning in paper: **bill tracker**, **medication list**, **emergency contacts**, and **document locator**.

No account, no app, nothing stored online. Just print a sheet, fill it in by hand, and keep it where you need it.

Credit: **Asdale Dynamics, LLC**.

## What's inside

| Worksheet | What it helps you track |
|-----------|-------------------------|
| Bill Tracker | Recurring and occasional bills, due dates, amounts, payment status |
| Medication List | Daily and as-needed medicines, doses, doctors, pharmacies, refill due dates, allergies |
| Emergency Contacts | Family, doctors, schools, utilities, nearest hospital, poison control, ICE contact |
| Document Locator | Where IDs, insurance, property, tax, and legal papers are stored, plus review dates |

Each worksheet is written in Markdown (`worksheets/`) and also provided as print-ready HTML (`html/`) with `@media print` styles so it prints cleanly at 100% scale.

## Who this is for

Adults managing household paperwork — especially seniors, caregivers, and adults with ADHD or low energy who find paper overwhelming. When bills, medication lists, and emergency numbers live in a junk drawer, due dates get missed and refills get forgotten. This kit gives you one calm, paper-first place for it all, under your control.

## Usage

Open any worksheet in your browser and print it:

```bash
# Bill tracker
open html/bill-tracker.html

# Medication list
open html/medication-list.html

# Emergency contacts
open html/emergency-contacts.html

# Document locator
open html/document-locator.html
```

On Windows, replace `open` with `start`. On Linux, replace `open` with `xdg-open`:

```bash
start html/bill-tracker.html
xdg-open html/bill-tracker.html
```

Then press **Ctrl+P** (or **Cmd+P**) and print at 100% scale. Fill in by hand with a pen. Keep one copy where you open your mail, and keep the emergency contacts sheet on the fridge.

Run the automated tests:

```bash
npm install
npm test
```

Or with plain Node (nothing to install):

```bash
node --test
```

## Credit

Created and published by **Asdale Dynamics, LLC** (Dylan Asdale, founder — Indiana, formed October 2026). Plain-English, step-by-step tools for beginner-friendly AI education, life-admin helpers, and small-business guides. See also *The Massive AI Manual* and dylanasdale.github.io.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
