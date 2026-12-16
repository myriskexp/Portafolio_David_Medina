# An expense tracker with no server: your data never leaves the browser

## 1. Executive summary

This is an engineering project, not a risk-analysis one. It is a personal expense tracker (add, edit, delete, filters, totals by category and by month, CSV export) with an English and Spanish interface. What it shows is product judgment: deciding that data lives only in the person's browser, validating what is read back from that storage, and publishing the demo automatically. An AI (Claude) built it under my direction and review: I set the goal, reviewed the result and decided what to keep. It is a demo, not a product ready for heavy use.

**Demo:** https://myriskexp.github.io/expense-tracker-ai/ · **Code:** github.com/myriskexp/expense-tracker-ai

## 2. Evidence

- **Privacy by design.** There is no server, account or network request that sends expenses anywhere. Everything is stored in the browser's `localStorage`. Benefit: nobody else sees the data. Cost: clearing the browser or switching device starts an empty list, which is why CSV export exists.
- **Data validation.** The form requires a date, an amount above zero and a description. Records read from storage that do not have the expected shape are dropped, and the app says how many.
- **Review and fixes.** A read-only review of the first version found five defects: dates computed in UTC (in Bogotá, at night, they proposed tomorrow), unvalidated stored data, a misleading 'highest month' when there is no data, a chart that hid older expenses, and leftover template files. This version fixes them. The monthly chart shows only the last 6 months and the app says so.
- **Bilingual.** EN/ES selector remembered in the browser. Currency is always US dollars (USD): the language changes text and number formats, not the currency.
- **Deployment.** Static Next.js export published to GitHub Pages through an automated workflow that runs lint and build before publishing.

## 3. How we know, and limits

- **Source:** the repository's code and README; everything described can be checked there. There is no real user data and no usage figures.
- **Tests:** there are no automated tests. Checks are lint, type-checking and the production build. The behavior described is therefore reviewed, not automatically tested.
- **Scope:** meant for a few hundred records; no sync across devices, no backups beyond CSV, no multi-user support, a single currency with no conversion.
- **Size:** all logic sits in one 910-line component; fine for a demo, and the first thing to split for maintenance.
- **Authorship:** code written with AI under human direction and review, as stated above.
- Not financial advice and not an accounting tool.
