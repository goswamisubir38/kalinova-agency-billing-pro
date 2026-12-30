# KaliNova AI Agency Billing Pro — V3 implementation scope

## Decisions locked
- Internal agency workspace plus client-facing portal
- Client authentication by email one-time password (OTP)
- INR-only currency configuration
- GitHub source control, Vercel hosting, Neon PostgreSQL
- No Supabase
- KaliNova AI black / white / red visual identity

## Reference-derived navigation
Dashboard · Invoices · Quotations · Clients · Services · Recurring retainers · Payments · Expenses · Reminders · Reports · Client portal · Architecture · Settings.

## Reference-derived reporting
Outstanding to collect, revenue excluding GST, collections, expenses, net income, MRR, average invoice, invoice counts/status, billed-versus-collected trend, monthly collections versus expenses, top clients and recent invoices.

## Important distinction
This package contains the extended database schema, new recurring-retainer and reminder views, a client OTP login flow, a client portal view, and the reference-aligned navigation. It is not a finished replica of every control in the reference: some modules still have read-only screens or existing API foundations. Complete CRUD workflows, document rendering, scheduled jobs, statutory GST verification and security hardening remain launch tasks, as detailed in README.md.
