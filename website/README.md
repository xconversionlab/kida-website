# KIDA CABS — Official Corporate Website

Standalone Next.js App Router corporate and operational web portal for **KIDA CABS** (`https://kidacabs.com`), built inside `/website` for independent Vercel deployment alongside the connected mobility application in this repository.

## Business & Ecosystem Configuration

- **Brand**: KIDA CABS
- **Target Market**: Maharashtra, India
- **Target Launch**: January 26, 2027
- **Languages**: English, Marathi (`मराठी`), Hindi (`हिन्दी`)
- **Official Helpline & WhatsApp**: `+91 7030700322`
- **Vehicle Categories**: Auto Rickshaw, Mini Cabs, Sedan Cabs, 7-Seater Vehicles

## Local Development

```bash
cd website
npm install
npm run dev
```

The development server binds to `0.0.0.0:3001`. When developing from the repository root (`npm run dev`), the root preview proxy serves the website at `/` while keeping the connected customer and operator prototype accessible at `/prototype`.

## Production Build

```bash
cd website
npm run build
npm run start
```

## Independent Vercel Deployment

1. Import this GitHub repository into a second Vercel project.
2. Set **Root Directory** to `website`.
3. Leave **Framework Preset** as **Next.js** (`website/vercel.json` is included).
4. Configure environment variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL=https://kidacabs.com`
   - `NEXT_PUBLIC_APP_URL` (URL of the deployed customer/operator web app)
   - `NEXT_PUBLIC_CONTACT_PHONE=+917030700322`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=917030700322`
5. Deploy. No destructive database migrations or external secrets are required for the corporate portal.

## Legal & Pre-Launch Notice

The four legal policy pages (`/legal/privacy-policy`, `/legal/terms-and-conditions`, `/legal/cancellation-refund`, `/legal/account-data-deletion`) are marked internally as pre-launch drafts requiring business and legal sign-off prior to January 26, 2027 production publication.

## Connected portals

Captain onboarding and status use the existing authenticated `/captain` route, with document storage and Operations review in the existing Kida database. Set `NEXT_PUBLIC_CAPTAIN_URL` and `NEXT_PUBLIC_APP_URL` to the verified official deployment. Public enquiries and launch-update requests use explicit WhatsApp handoff, not simulated tickets. Customer account support is accessed through the existing customer portal. No database credentials are needed in the corporate frontend.
