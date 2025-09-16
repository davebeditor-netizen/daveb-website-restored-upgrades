# DJ Dave B – Site (Direct Send + YouTube)

This build wires the Contact form to send email (no mailto pop-up), embeds your YouTube video, and tweaks the mobile hero so the big logo appears **above** the headline on phones.

## What changed
- **Media:** First tile now embeds your YouTube video: `https://youtu.be/e-OG0EyJyV8`.
- **Contact form:** Posts JSON to a serverless function and shows success/error status.
- **Email backends included:**
  - **Vercel** → `/api/send-email` (Node + Nodemailer)
  - **Netlify** → `/.netlify/functions/send-email` (Node + Nodemailer)
  The client tries Vercel first, then Netlify as a fallback.
- **Mobile hero:** Logo shows above the “LET’S GET THIS PARTY STARTED” line on small screens.
- **Tailwind/PostCSS configs:** Included.

## Quick start

```bash
npm i
npm run dev
```

## Deploy + Email setup

### Option A: Vercel
1. Push or import this repo into Vercel.
2. In **Project → Settings → Environment Variables**, set:
   - `SMTP_HOST` – your SMTP host (e.g. smtp.gmail.com, smtp.sendgrid.net, smtp.mailgun.org)
   - `SMTP_PORT` – usually `587`
   - `SMTP_USER` / `SMTP_PASS`
   - `FROM_EMAIL` – e.g. `DJ Dave B <you@domain.com>` (optional; defaults to SMTP user)
   - `TO_EMAIL` – where inquiries should be delivered (optional; defaults to FROM/SMTP user)
3. Deploy. The form will POST to `/api/send-email`.

### Option B: Netlify
1. Connect the repo to Netlify.
2. In **Site settings → Environment variables**, set the same vars as above.
3. Deploy. The form will POST to `/.netlify/functions/send-email`.

> Tip: If you prefer a no‑code provider (Formspree, Basin, Tally), tell me which and I’ll swap the client to their endpoint.

## Where to edit
- **YouTube link:** `src/App.jsx` → find the `<iframe>` inside the **Media** section.
- **Form fields:** `src/App.jsx` → **Contact** section (look for `formData` and `submitInquiry`).
- **Email template:** `/api/send-email.js` and `netlify/functions/send-email.mjs`.

## Build
```bash
npm run build
```
Output goes to `dist/`.

---

Need it hooked to Airtable or a booking CRM next? I can add a backend route for that too.
