# KaliNova AI — Agency Billing Pro V3

A team-operated agency billing application based on the supplied Muse.ai reference screenshots. It uses GitHub, Vercel and Neon PostgreSQL. **Supabase is not used.** Default currency is INR. The app includes an internal team workspace and a separate client portal using email OTP.

## Application areas
- Dashboard and financial summary (existing V2 foundation)
- Client records and service catalogue
- Invoice creation and invoice list
- Quotation records
- Payment records and payment allocations API
- Expense records
- Recurring retainer records and MRR summary
- Payment reminder template records
- Reports and team access
- Company settings
- Architecture and audit model
- Client portal OTP request and verification, client-only invoice/quotation/payment views

## Technology
- Next.js 15, React 19, TypeScript
- Prisma 6 and Neon PostgreSQL
- Vercel deployment, GitHub source repository
- Resend for email OTP delivery
- Server-side data access

## Client portal OTP
The client enters the email address stored on their active client record. The application sends a six-digit code using Resend. Codes expire after 10 minutes, have a five-attempt limit, are stored as SHA-256 hashes, and are consumed after successful verification. A random portal session token is stored as a hash in the database and sent to the browser in an HTTP-only cookie.

Configure `RESEND_API_KEY` and `PORTAL_FROM_EMAIL` with a verified sender domain. Do not use a personal/unverified sender address. The OTP flow cannot deliver email until this configuration is completed. The portal currently shows invoice, quotation and payment data; downloadable client documents and client-side payment initiation are separate enhancements.

## Important scope and production caveats
This is an expanded implementation package, not a certified accounting product or a claim of production readiness. It has not been connected to your GitHub, Vercel or Neon accounts, and no live deployment has been performed.

The following areas still require implementation/verification before live business use:
- Full create/edit/delete screens and server-side permission enforcement for all records (the current app has complete foundation and selected working workflows, but not every UI workflow shown in the reference).
- Scheduled recurring invoice generation and scheduled reminder execution. A Vercel Cron/worker and idempotency controls must be configured; database records alone do not run schedules.
- Full PDF invoice/quotation generation, email delivery of documents, CSV/Excel/PDF report exports and attachment storage.
- Complete GST statutory logic: CGST/SGST/IGST split, place-of-supply validation, reverse charge/export rules, HSN/SAC handling and rounding. Have an Indian practising CA validate calculations and invoice format before statutory use.
- Client portal logout/revocation, rate limiting, resend throttling and broader abuse monitoring.
- Strong role-based access enforcement across every API route, CSRF/origin controls, audit coverage, security testing and automated tests.
- Backup/restore testing, monitoring, retention policies and operational runbooks.

Do not use the sample/demo values for real billing. Configure the correct legal entity name, GSTIN, PAN, address, bank details and invoice numbering before use. Amounts are INR by default; this V3 configuration is INR-only.

## Prerequisites
- Node.js 20.9 or later
- GitHub account
- Vercel account
- Neon PostgreSQL project
- Resend account and verified sender domain for client OTP

## Local setup
1. Extract the ZIP.
2. Copy `.env.example` to `.env`.
3. Create a Neon PostgreSQL database. Put the pooled connection string in `DATABASE_URL` and direct connection string in `DIRECT_URL`.
4. Generate a unique random `SESSION_SECRET` of at least 32 characters.
5. Set `APP_URL=http://localhost:3000`.
6. Configure `RESEND_API_KEY` and `PORTAL_FROM_EMAIL` after verifying the sender domain.
7. Run:
   ```bash
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   npm run db:seed
   npm run dev
   ```
8. Open `http://localhost:3000/setup` and create the first admin account.

## Vercel deployment
1. Create a private GitHub repository and upload the extracted project files (not the ZIP file itself).
2. Import that repository into Vercel.
3. Add `DATABASE_URL`, `DIRECT_URL`, `SESSION_SECRET`, `APP_URL`, `RESEND_API_KEY` and `PORTAL_FROM_EMAIL` to Vercel environment variables.
4. Commit the Prisma migration created locally. Apply production migrations using `npx prisma migrate deploy` from a trusted terminal/CI workflow.
5. Deploy and visit `/setup` once to create the first admin.

Never commit `.env`, database credentials, email API keys or session secrets. Never paste secrets into chat.

## Suggested validation before launch
- Create a test organisation, team user, client, service, quotation and invoice.
- Test partial payments and outstanding balances.
- Test OTP expiry, incorrect attempts, resend behaviour and portal data isolation.
- Verify invoice numbering across financial-year boundaries.
- Have a CA verify GST and invoice presentation.
- Perform access-control tests for each role and client.
- Test database backup and restore.
