# KIDA CABS corporate website
Next.js standalone deployment: Vercel root directory `website`, Node 22, npm install, npm run build. Target launch January 26, 2027. Vehicles: Auto, Mini, Sedan, 7-seater.
## Production environment
Server-only `DATABASE_URL` (restricted Kida website runtime role) and `BETTER_AUTH_SECRET` are required. No credentials in client bundles. `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_CAPTAIN_URL` are optional official app links.
## Integration
Website Better Auth sessions use the existing Kida identity tables, with a host-specific cookie and separate website secret. Accounts retain existing customer/captain/operations portal separation. Captain uploads, application review and authenticated support tickets use the existing production tables; no role grants or auto-approval. Public enquiries are stored in `kida_website.inquiries` and reviewed through `/staff/inquiries` by a verified Operations admin. Launch-alert contacts are collected, not automatically notified. Rate limits use `kida_website.request_limits`. Private docs are capped at 2.5 MB.
## Required verification before launch
Real browser signup/login, per-file upload, submit, Operations review, status refresh, support ticket, staff inbox, and account isolation. Legal and document-retention policy approval, malware scanning, and official app links must be confirmed by Kida before accepting live KYC. WhatsApp links are not a chatbot.
