# Revision validation

## Verified
- Linux production build: Vite 5.4.21, 2,344 transformed modules, successful.
- Automated unit tests (`npm test`): 3 passing tests covering record append/unique IDs, corrupted storage preservation, current-password verification and one-time password recovery.
- Chromium route smoke checks: 37 URL visits at 1440px and 390px viewport widths (including detail URLs, anonymous dashboard redirect and unknown URL). Checked for exactly one H1, document horizontal overflow, immediately detectable broken images and uncaught page errors; no issues observed in the initial pass.
- Browser interactions: registration, generating a recovery code, signing out, password reset and logging back in with the new password; session persists on refresh. Contact/quote form submission and refresh persistence; admin inquiry status change and persistence; mobile menu opening, service dropdown and Escape handling.

## Remaining
- Full cross-browser/device testing, keyboard journey and NVDA/VoiceOver audit, contrast audit, performance measurements and production SEO crawl.
- Manual verification of every admin content action, career resume upload/download and storage quota failure in target browsers.
- Real backend authentication, authorization, password hashing, email recovery, form delivery and database persistence; do not use personal data in the demo.
- Client approval of imagery, sample text, project evidence, job listings and contact details.
- Live Vercel deployment is not included in this ZIP validation; build and check the same version after pushing to the existing GitHub repository.
