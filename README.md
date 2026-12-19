# BuduTech Academy

Learning management system for BuduTech Academy, part of BuduTech
Services Limited, Port Harcourt, Rivers State, Nigeria.

Site: https://academy.budutech.app

Built from BuduTech platform code, rebranded and reseeded for
BuduTech Academy. The seeded catalogue contains draft course shells
only: AI and Digital Skills, CAC Business Setup, and Coursera
Shortcut. Each shell is unpublished, has no price and no curriculum.
Curriculum, pricing and launch dates must be confirmed before any
course is published.

## Stack

- Next.js 15 App Router, React 19, TypeScript, Tailwind CSS
- Supabase: PostgreSQL with row level security, Auth, Storage
- Paystack: checkout and webhooks, Nigerian naira
- Resend: transactional email
- Lesson videos: YouTube (Unlisted), attached by video ID in admin
- Certificates: serial IDs in the format BT-CERT-YYYY-001-XXXXXXXX

## Roles

- `student`: enrolled courses, progress, assessments, certificates
- `instructor`: assigned courses and student work
- `admin` and `super_admin`: catalogue, users, payments, settings

## Setup

### 1. Create a new Supabase project

Create a brand new Supabase project for BuduTech Academy. Do not
reuse any other project's database, keys or storage.

In the new project, note the project URL, the anon key and the
service role key from Project Settings, API. Keep the service role
key server side only. Never commit it and never expose it in the
browser.

Set Auth site URL to `https://academy.budutech.app` and add the
preview and local redirect URLs you will use, for example
`http://localhost:3000/**` for local work.

### 2. Apply migrations in order

Apply every file in `supabase/migrations/` in filename order, with
no gaps and no reordering. Either use the Supabase CLI:

```bash
supabase link --project-ref <new-project-ref>
supabase db push
```

Or paste each file, in order, into the Supabase Dashboard SQL
Editor and run it, checking each one succeeds before the next.

The migrations create the schema, row level security policies, the
`course-images` and `site-assets` storage buckets, the draft course
shells, and the BT-CERT certificate serial sequence starting at 001.

After applying, verify in the dashboard:

- Tables exist and row level security is enabled.
- `courses` holds exactly the three draft shells, each with
  `status = 'draft'` and `price` null.
- `course_prices` is empty, so no course has a published price.
- `platform_settings` row 1 reads BuduTech Academy with support
  email academy@budutech.app.
- Both storage buckets exist and are public read only.

### 3. Create the first super admin

Sign up through the app register page with the founder account,
then run this once in the SQL Editor with that email:

```sql
UPDATE profiles
SET role = 'super_admin'
WHERE email = 'your-email@budutech.app';
```

Sign out and back in, then confirm the admin dashboard loads.
Enable MFA for admin accounts before inviting anyone else.

### 4. Environment variables

Copy `.env.example` to `.env.local` and fill in values from the new
Supabase project. The full list, with notes, is in `.env.example`.
Key points:

- `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_APP_URL`:
  `https://academy.budutech.app`
- `EMAIL_FROM`: `BuduTech Academy <academy@budutech.app>`, with
  `RESEND_FROM_EMAIL` and `RESEND_FROM_NAME` set to match.
- Paystack: test keys only until live payments are approved.
- `NEXT_PUBLIC_GTM_ID`: leave blank until analytics and the privacy
  and cookie copy are approved.
- Turnstile: leave `TURNSTILE_REQUIRED=false` until keys are set in
  both Vercel and Supabase Auth bot protection, then set it true.
- Never put real secrets in `.env.example` or in git.

Verify the sending domain in Resend before relying on email, and
send a test message to academy@budutech.app to prove arrival.

### 5. Paystack test mode

Use Paystack test keys in preview. Point the Paystack test webhook
at the preview deployment's payment webhook route, then run one
full test checkout on a priced test course and confirm all of:
the charge amount, the payment row, the enrolment row, and the
confirmation email arriving. Refund or void the test transaction
in Paystack afterwards. Do not switch to live keys until the
founder approves live payments in plain words.

### 6. Vercel preview

Import the repository into a new Vercel project for BuduTech
Academy. Add every variable from `.env.example` to the Preview
environment, using the new Supabase project and Paystack test keys.
Deploy a preview, then check at mobile size: home page, course
catalogue (draft shells must not be purchasable), register, login,
admin dashboard, and the contact form.

Attach `academy.budutech.app` only after the preview passes the
audit gates below and the founder approves going live.

## Audit gates

Before any merge, deploy or go live, every time:

1. Typecheck and build pass, with results reported.
2. Changed code reviewed for bugs, security issues and invented
   content: no fabricated prices, curriculum, testimonials or
   statistics.
3. Migrations applied in order on a fresh project, with the checks
   in step 2 above passing.
4. Row level security verified: students see only their own data
   and enrolled content, drafts are not public, and no service
   role key reaches the browser.
5. Test payment verified end to end: charge, payment row,
   enrolment and email arrival.
6. Secret scan of the repository shows no keys, tokens or
   passwords in committed files.
7. Mobile check of key pages, and no em dashes in user facing copy.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Contact

BuduTech Academy, BuduTech Services Limited, Port Harcourt, Rivers
State, Nigeria. Email: academy@budutech.app
