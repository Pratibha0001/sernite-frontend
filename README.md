# Sernite frontend

A React/Vite technology-services website. Includes service pages, portfolio, blog, career application, quote and contact forms, account dashboard and admin content demo.

## Run locally

Node.js 20+ recommended.

```sh
npm ci
npm run dev
```

Production checks: `npm test`, `npm run build`, and `npm run preview`. Vercel SPA routing is configured in vercel.json. Keep the existing Git repository when copying this revision.

## Demo account recovery

Register with fictional data; open My account / My dashboard, enter the current password in Account recovery and save the generated code privately. Sign out, select Forgot password? below the login password, enter the email, recovery code and new password twice. After a successful reset the code cannot be reused; sign in and generate another code.

## Data and deployment boundary

This is a frontend-only demo. Records persist in localStorage for the same browser and origin, including existing records from the previous version on that origin. Clearing browser storage or changing browsers/origins removes access to those records. Local storage has limited space; large resume uploads may fail, and errors are surfaced. No real personal data or real passwords should be entered.

Admin functionality is deliberately a publicly accessible demo; no secure server-side authorization, database, real email delivery, server-side password hashing or account recovery is present. Production needs these, server-side validation, privacy controls and an approved content/contact review. Sample portfolio projects, testimonials and jobs are demonstration content, not verified client claims.

SEO metadata is client-managed; production pre-rendering/SSR and accessibility testing with assistive technology remain recommended. See TESTING.md for verified checks.
