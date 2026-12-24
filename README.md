# Travel Gurukuls — Static Travel Website

A premium, frontend-only static travel website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, **React Hook Form**, and **Zod**.

Deploy-ready for **Vercel**. Intentionally contains **no backend, no database, no Supabase, no authentication, no admin panel, and no CRM**.

---

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

### Build & Typecheck

```bash
npm run typecheck
npm run build
npm run start
```

---

## Configuring the Enquiry Form Endpoint

The 6-step enquiry form on `/contact#enquiry-form` uses a third-party static form service (such as **Formspree** or **Getform**). No custom backend is included.

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set your form service endpoint:
   ```env
   NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   ```
3. In Vercel, add the same environment variable in **Project Settings → Environment Variables**.

> **Honest fallback behavior:** When `NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT` is not configured, the form validates all 6 steps normally but clearly informs the visitor that the online form endpoint is not yet connected—offering instant WhatsApp and phone options instead of falsely claiming a successful submission. No personal enquiry details are stored in `localStorage`.

Campaign attribution fields (`landingPage`, `referrer`, `utmSource`, `utmMedium`, `utmCampaign`, `utmTerm`, `utmContent`, `gclid`, `fbclid`) are read client-side and included in the JSON payload submitted to your configured form service.

---

## Analytics & Conversion Tracking

All tracking scripts are optional and loaded only when configured via environment variables:

```env
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_GA4_ID=
NEXT_PUBLIC_GOOGLE_ADS_ID=
NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL=
NEXT_PUBLIC_META_PIXEL_ID=
NEXT_PUBLIC_CLARITY_ID=
```

Events dispatched safely through `lib/analytics.ts`:
- `view_destination`
- `view_package`
- `click_call`
- `click_whatsapp`
- `begin_enquiry`
- `submit_enquiry`
- `generate_lead` (fired **only** after a confirmed 2xx response from your form endpoint)

---

## Where to Update Business Info & Content

- **Phone, Email, Address, Social URLs & Navigation:** `data/site-config.ts`
  - Verified social media URLs are intentionally left blank until supplied by the business.
- **Destinations Catalogue:**
  - Full editorial guides (`published: true`): `data/destinations-published.ts`
  - Directory-only locations (`published: false`): `data/destinations.ts`
  - Only `published: true` destinations generate dedicated SEO pages under `/destinations/[slug]` and appear in `sitemap.xml`, avoiding thin or duplicate pages.
- **Holiday Packages:** `data/packages.ts`
  - Unverified prices are intentionally omitted (`startingPrice` undefined). Once verified rates are confirmed by Travel Gurukuls, add `startingPrice` (INR) to display them.
- **Experience Pages (Honeymoon, Family, Luxury, Adventure, Group):** `data/experiences.ts`
- **Gallery Images:** `data/gallery.ts`
- **FAQs:** `data/faqs.ts`

---

## Important Note on Reviews / Testimonials

No fabricated customer testimonials, names, or star ratings are included on the homepage. Once genuine, approved customer reviews are supplied by Travel Gurukuls, a testimonials section can be added cleanly.

---

## Deploying to Vercel

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the repository into Vercel.
3. Add `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT`, and any analytics IDs under Environment Variables.
4. Click **Deploy**.
