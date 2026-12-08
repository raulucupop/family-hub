# Product

<!-- impeccable:product-schema 1 -->

<!-- Written from the repository and the project's history, not from an interview: the owner
     asked for the redesign and was away. Lines marked (inferred) are hypotheses to confirm. -->

## Platform

web

## Users

One Romanian family (the Pop family) sharing one account at lafamiliapop.ro. Adults log expenses,
pay bills and keep papers in order; a child role can only look. Most visits are short and on a
phone: add an expense at the till, mark a bill paid, check what is due. Longer sessions happen on
a desktop when reviewing a month, importing a bank statement or sorting documents. (inferred from
the phone tab bar, the quick-expense sheet and the bank-import flow)

## Product Purpose

Keep a household's money, deadlines and papers in one place so nothing lapses: expenses and income
against monthly budgets, utility bills with due dates and invoices, credits, savings and debts,
vehicles (RCA, Casco, Rovinietă, ITP, impozit), properties (PAD, impozit, rent, tenants), documents
and warranties, chores, shared lists, watched web pages, and Home Assistant controls for the house.
Success is that the family opens it, sees what is overdue or due soon, and acts in seconds.

## Positioning

Built for Romanian household paperwork specifically (RCA, ITP, Rovinietă, PAD, E.ON / Hidroelectrica
invoices, ING / BT / BCR statements) and self-hosted for one family, with no third-party services.

## Operating Context

- Interface language is Romanian (English available). Amounts in RON with Romanian number format
  (17.156,50 RON) and dates as DD/MM/YYYY.
- Installed as a PWA on phones; bottom tab bar (Panou, Bani, Facturi, Alerte, Mai mult) and a
  floating + for a quick expense. Desktop has a left sidebar grouped Bani / Casă / Mașini / Acte /
  Familie.
- Light and dark themes, user-selectable.
- Invoices arrive by email and are parsed; bank statements arrive as CSV.

## Capabilities and Constraints

- Vanilla JS single-page app (public/app.js, built into public/dist by `npm run build`) with one
  stylesheet (public/styles.css). No framework. Fonts are self-hosted; nothing loads from a CDN.
- Every page must render without horizontal overflow at 390px and 1366px (`npm run ui-check`).
- All existing features, labels and copy are product truth: a visual change must not rename,
  remove or reorder functionality.

## Brand Commitments

- Name: "Family Hub". Romanian copy as written in the app.
- Overdue = red, due soon (≤ 14 days) = amber is a learned convention in the family; keep the
  meaning even if the colours change. (inferred)

## Evidence on Hand

Real family data lives only on the server. Screenshots of earlier UI passes are in the project
files (upgrade-ui-2026-11, rafinare-ui-2026-11). No logo beyond the house icon.

## Product Principles

1. What needs attention comes first: overdue and due-soon items outrank totals and charts.
2. A phone action takes one hand and a few seconds.
3. Numbers are the content: amounts and dates must be the easiest things on the screen to read.
4. Calm by default; colour is spent on status, not decoration.

## Accessibility & Inclusion

Used by all ages in the family, including a grandparent-age reader on a phone (inferred): body
text no smaller than 14px on phone, WCAG AA contrast in both themes, status never by colour alone.
