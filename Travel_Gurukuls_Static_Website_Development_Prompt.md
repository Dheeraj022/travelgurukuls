# Travel Gurukuls --- Static Website Development Prompt

## Project overview

Build a premium, modern, visually impressive **static travel website**
for Travel Gurukuls using the existing website as the content and brand
reference:

https://travelgurukuls.com/

The main business goal is **lead generation**. Visitors should be
inspired by destinations and holiday ideas, then contact Travel Gurukuls
through a simple enquiry form, WhatsApp or phone.

### Important scope restrictions

This is a frontend-only static website.

-   No backend.
-   No database.
-   No Supabase.
-   No admin dashboard.
-   No CRM.
-   No login or registration portal.
-   No employee or customer portal.
-   No server-side lead management.
-   No authentication.
-   No API-dependent functionality.
-   Do not build any of the above, even as placeholder screens.

Use static content and reusable frontend components. The enquiry form
can use a frontend-compatible form service such as Formspree, Getform or
a configured email form endpoint, but do not build a custom backend. If
no form service credentials are provided, create the complete form UI
and validation, and clearly document where the form endpoint must be
configured. Do not falsely show a successful submission if no submission
service is connected.

------------------------------------------------------------------------

## 1. Technology stack

Use:

-   Next.js with App Router
-   React
-   TypeScript
-   Tailwind CSS
-   Framer Motion for subtle animations
-   Lucide React for icons
-   React Hook Form and Zod for client-side form validation
-   Next.js Image for optimized images

Use the latest stable versions available at project setup.

The website should be statically renderable wherever possible. Use
static data files (TypeScript or JSON) for destinations, package
examples, FAQs and other repeated content.

Deploy-ready for Vercel.

------------------------------------------------------------------------

## 2. Brand identity and visual direction

**Brand:** Travel Gurukuls\
**Positioning:** Premium international travel planning company.

The website must look like a professional, established travel
brand---not a basic travel template.

### Colour palette

  Usage                Colour       Hex
  -------------------- ------------ -----------
  Primary accent       Orange       `#F07828`
  Deep brand colour    Navy         `#172B3D`
  Main background      Warm cream   `#FAF8F4`
  Cards and surfaces   White        `#FFFFFF`
  Main text            Charcoal     `#252525`
  Secondary text       Muted grey   `#70757A`
  Borders              Soft grey    `#E8E6E2`

Use orange strategically for main CTA buttons, enquiry actions, active
states, highlights and small design details. Use navy for contrast. Keep
the overall look balanced, elegant and premium.

### Typography

-   Headings: Playfair Display
-   Body and UI: Manrope

Use large editorial-style headings, comfortable line heights and clear
mobile typography.

### Design references and principles

-   Premium travel and hospitality websites.
-   Cinematic destination photography.
-   Editorial layouts and asymmetric image compositions.
-   Large hero sections.
-   Sophisticated destination cards.
-   Generous whitespace.
-   Subtle image zoom and hover effects.
-   Smooth section transitions.
-   Carefully selected motion---not animation on every element.
-   Strong visual hierarchy and consistent spacing.

Avoid clutter, excessive gradients, generic illustrations, dated layouts
and repetitive card grids.

------------------------------------------------------------------------

## 3. Business information

Use the following details where appropriate:

-   **Brand:** Travel Gurukuls
-   **Phone:** +91 99530 26003
-   **Email:** info@travelgurukuls.org
-   **Address:** 1/38, 1st Floor, Baghat Singh Chowk, Roop Nagar, Delhi
    -- 110007
-   **Reference website:** https://travelgurukuls.com/

Keep contact details in one reusable configuration file so they can be
updated easily.

Do not invent social media profile URLs, reviews, awards, company
statistics or package availability. Use only verified information
supplied by the business.

------------------------------------------------------------------------

## 4. Website navigation

Create a premium sticky header.

Navigation:

1.  Home
2.  Destinations
    -   Asia
    -   Europe
    -   Middle East
    -   Africa
    -   Americas
    -   Oceania
3.  Holiday Packages
4.  Experiences
    -   Honeymoon
    -   Family Holidays
    -   Luxury Holidays
    -   Adventure
    -   Group Tours
5.  About Us
6.  Contact Us

Header CTA: **Plan Your Trip**

Show phone/call action on desktop. On mobile, use an accessible
hamburger menu and a compact sticky bottom action bar with Call,
WhatsApp and Get Quote.

------------------------------------------------------------------------

## 5. Homepage sections

Create a visually rich homepage with the following sections.

### 5.1 Cinematic hero

Use a premium, high-resolution travel image or a short optimized video.

Headline:

**Your Journey Begins With Us.**

Supporting copy:

"Discover the world with thoughtfully planned holidays, unforgettable
experiences and personalized travel assistance."

Buttons:

-   Explore Destinations
-   Plan My Trip

Include a compact trip enquiry/search panel:

-   Where do you want to go?
-   Travel month
-   Number of travellers
-   Holiday type

CTA: **Find My Perfect Holiday**

Ensure text contrast and image cropping work beautifully on mobile and
desktop.

### 5.2 Quick enquiry strip

Headline: **Let's Plan Your Next Escape**

Fields:

-   Destination
-   Departure month
-   Number of travellers
-   Mobile number

CTA: **Get My Free Quote**

Keep it short and inviting. The form should lead to the main enquiry
flow or enquiry section.

### 5.3 Popular destinations

Show premium destination cards for:

-   Maldives
-   Bali
-   Dubai
-   Thailand
-   Singapore
-   Japan
-   Switzerland
-   France
-   Greece
-   Turkey

Each card should have a relevant image, destination name, short
description and Explore action.

### 5.4 Explore destinations by region

Create an attractive visual region selector for:

-   South Asia
-   Southeast Asia
-   East Asia
-   Middle East and Caucasus
-   Europe
-   Africa and Indian Ocean
-   Americas
-   Oceania

Include destination search and region filters using client-side state.
Provide a View All Destinations link.

### 5.5 Holiday experiences

Create visually varied sections for:

-   Honeymoon Holidays
-   Family Holidays
-   Luxury Escapes
-   Adventure Holidays
-   Group Tours

Each should have a strong image, a concise description and an enquiry
CTA.

### 5.6 Featured holiday packages

Use reusable package cards populated from static data.

Suggested sample package concepts:

-   Maldives Luxury Escape --- 4 Nights / 5 Days
-   Bali Couple Special --- 5 Nights / 6 Days
-   Dubai Premium Tour --- 4 Nights / 5 Days
-   Thailand Explorer --- 5 Nights / 6 Days
-   Paris Romantic Escape --- 6 Nights / 7 Days
-   Egypt Discovery Tour --- 5 Nights / 6 Days

Do not publish unverified prices. If sample prices are used during
development, label them clearly as indicative and ensure the business
confirms them before launch.

Each card should include:

-   Destination image
-   Package title
-   Destination
-   Duration
-   Starting price only if verified
-   Short description
-   View Details
-   Get Free Quote

### 5.7 Why choose Travel Gurukuls

Headline: **Travel Better. Explore More. Worry Less.**

Potential service benefits, subject to business confirmation:

-   Customized holiday packages
-   Personalized travel planning
-   Visa assistance
-   Flight and hotel booking assistance
-   Accommodation recommendations
-   Travel support

Use tasteful icons and a polished layout.

### 5.8 How it works

Show four steps:

1.  Share Your Travel Plans
2.  Get Your Customized Itinerary
3.  Confirm Your Booking
4.  Enjoy Your Journey

Use a connected timeline or editorial process layout.

### 5.9 Testimonials

Display only genuine, verified customer reviews supplied or approved by
the business. Do not fabricate names, quotations or star ratings. If
approved reviews are not available, omit this section until content is
supplied.

### 5.10 Travel inspiration gallery

Create a curated image grid with destination photography, resorts,
beaches, city experiences and travel moments. Add an Instagram CTA only
after the correct profile URL is supplied.

### 5.11 Final lead-generation banner

Use a striking destination image.

Headline:

**Your Dream Holiday Is Just One Conversation Away.**

Supporting copy:

"Tell us where you want to go. Our travel experts will help you plan
your next trip."

CTA: **Plan My Holiday**

### 5.12 Footer

Include:

-   Brand logo and short description
-   Quick links
-   Popular destinations
-   Holiday categories
-   Phone, email and address
-   Verified social media links
-   Privacy Policy
-   Terms & Conditions
-   Copyright

------------------------------------------------------------------------

## 6. Complete destination coverage

Build a static destination catalogue using a reusable data structure.
Every destination card should link to a dynamic destination route using
a slug. Do not manually design every destination page separately.

### South Asia

-   Sri Lanka
-   Maldives
-   Nepal
-   Bhutan

### Southeast Asia

-   Bali
-   Indonesia
-   Thailand
-   Bangkok
-   Phuket
-   Krabi
-   Pattaya
-   Singapore
-   Malaysia
-   Kuala Lumpur
-   Langkawi
-   Vietnam
-   Hanoi
-   Ho Chi Minh City
-   Da Nang
-   Cambodia

### Middle East

-   Dubai
-   Abu Dhabi
-   United Arab Emirates
-   Qatar
-   Oman
-   Saudi Arabia
-   Egypt

### Caucasus

-   Azerbaijan
-   Baku
-   Georgia
-   Tbilisi
-   Turkey
-   Istanbul
-   Cappadocia

### Europe

-   France
-   Paris
-   Switzerland
-   Italy
-   Rome
-   Venice
-   Greece
-   Santorini
-   Spain
-   Barcelona
-   Netherlands
-   Amsterdam
-   Germany
-   Austria
-   United Kingdom
-   London
-   Iceland

### East Asia

-   Japan
-   Tokyo
-   Kyoto
-   Osaka
-   South Korea
-   Seoul
-   Hong Kong
-   Taiwan

### Africa and Indian Ocean

-   Mauritius
-   Seychelles
-   South Africa
-   Kenya
-   Tanzania
-   Zanzibar

### Americas

-   United States
-   New York
-   California
-   Canada
-   Toronto
-   Vancouver

### Oceania

-   Australia
-   Sydney
-   Melbourne
-   New Zealand

This is the requested destination catalogue, not confirmation that
packages are available for every location. Keep content and visibility
controlled by static data. Do not publish empty or duplicate pages. For
locations without complete content, show them in the destination
directory but do not generate thin SEO pages.

### Destination routes

Examples:

-   `/destinations/sri-lanka`
-   `/destinations/dubai`
-   `/destinations/bali`
-   `/destinations/switzerland`
-   `/destinations/japan`

Use a shared dynamic route such as `app/destinations/[slug]/page.tsx`
and static generation from the destination data.

------------------------------------------------------------------------

## 7. Destination detail page template

Create one reusable, polished destination page.

Required sections:

1.  Full-width destination hero image
2.  Destination name and short introduction
3.  Overview
4.  Why visit this destination?
5.  Top attractions
6.  Experiences and activities
7.  Suggested itinerary
8.  Best time to visit
9.  Recommended trip duration
10. Related holiday packages
11. FAQs
12. Related destinations
13. Prominent enquiry CTA

Example Bali attractions:

-   Uluwatu Temple
-   Tanah Lot
-   Kuta Beach
-   Seminyak
-   Nusa Penida
-   Tegallalang Rice Terraces
-   Mount Batur

Make destination content genuinely relevant. Do not duplicate the same
paragraph for every country. Add clear enquiry actions after the hero,
around package recommendations and near the bottom.

------------------------------------------------------------------------

## 8. Holiday package pages

Create:

-   `/packages`
-   `/packages/[slug]`

The listing page should have client-side filters for destination,
region, holiday type and duration. Only offer budget filtering if
verified package prices are available.

Each package detail page should support:

-   Hero image gallery
-   Package title
-   Destination
-   Duration
-   Verified starting price, if available
-   Introduction
-   Highlights
-   Day-wise itinerary
-   Hotel details, if confirmed
-   Inclusions
-   Exclusions
-   Optional activities
-   Important information
-   FAQs
-   Related packages
-   Enquiry CTA

Use static package data. Do not add a booking engine, payment gateway or
reservation backend.

On desktop, show a clear enquiry card beside package information. On
mobile, show a sticky Get Quote action that does not obstruct content.

------------------------------------------------------------------------

## 9. Lead-generation forms

Lead generation is the most important website feature.

Build a premium multi-step enquiry form using client-side state, React
Hook Form and Zod.

### Step 1 --- Destination

-   Search and select a destination
-   Popular destinations
-   Not decided yet

### Step 2 --- Holiday type

-   Honeymoon
-   Family vacation
-   Friends trip
-   Luxury holiday
-   Adventure
-   Corporate
-   Other

### Step 3 --- Travel dates

-   Preferred month
-   Exact departure date, if known
-   Flexible dates option

### Step 4 --- Travellers

-   Adults
-   Children
-   Infants

### Step 5 --- Approximate budget per person

-   Below ₹30,000
-   ₹30,000--₹50,000
-   ₹50,000--₹75,000
-   ₹75,000--₹1,00,000
-   ₹1,00,000--₹1,50,000
-   Above ₹1,50,000
-   Not decided

### Step 6 --- Contact information

-   Full name
-   Mobile number
-   Email address
-   Additional message
-   Consent checkbox linking to Privacy Policy

Final CTA: **GET MY FREE TRAVEL QUOTE**

### Form UX

-   Display progress clearly.
-   Validate each step.
-   Include back and next actions.
-   Preserve entered values between steps.
-   Show useful validation messages.
-   Show loading, success and error states.
-   Prevent accidental repeated clicks.
-   Make all fields keyboard accessible.
-   Keep the form easy to complete on mobile.

### Static-site submission approach

There is no custom backend. Implement the form using a third-party form
service such as Formspree or Getform, configured through a public form
endpoint stored in an environment variable where supported.

If no endpoint or credentials have been supplied:

-   Build the complete form UI and client-side validation.
-   Add a clearly documented configuration variable for the form
    endpoint.
-   Show a helpful configuration/error state if the endpoint is missing.
-   Never pretend a lead was submitted successfully.
-   Do not store personal enquiry details in localStorage or expose them
    in public source files.

After a real successful form-service response, show a thank-you state
with a clear next step and optional WhatsApp contact.

Capture campaign attribution fields where feasible and appropriate:

-   Landing page
-   Referrer
-   UTM source
-   UTM medium
-   UTM campaign
-   UTM term
-   UTM content
-   GCLID
-   FBCLID

Include these as hidden form fields only if the configured form service
supports them. Do not claim that attribution is stored if it is not
being submitted.

------------------------------------------------------------------------

## 10. WhatsApp and phone actions

Business WhatsApp/call number: **+91 99530 26003**

Add:

-   Floating WhatsApp button
-   Call Now button
-   Contextual WhatsApp links on destination pages
-   Contextual WhatsApp links on package pages

Example Bali message:

"Hi Travel Gurukuls, I am interested in planning a Bali trip. Please
share the available packages."

Example Maldives message:

"Hi Travel Gurukuls, I would like to know more about Maldives holiday
packages."

General message:

"Hi Travel Gurukuls, I am planning an international holiday. Please help
me with the available packages."

Use a correctly formatted WhatsApp click-to-chat URL with URL-encoded
message text. Use a `tel:` link for calling.

WhatsApp is an additional contact option, not a substitute for the
enquiry form.

------------------------------------------------------------------------

## 11. Static pages and content

Build these pages:

1.  Home
2.  About Us
3.  All Destinations
4.  Destination Details (dynamic static-data pages)
5.  All Holiday Packages
6.  Package Details (dynamic static-data pages)
7.  Honeymoon Holidays
8.  Family Holidays
9.  Luxury Holidays
10. Adventure Holidays
11. Group Tours
12. Visa Assistance
13. Contact Us
14. Travel Stories / Gallery
15. Privacy Policy
16. Terms & Conditions

No admin login page, customer login page, employee portal, dashboard or
CRM.

------------------------------------------------------------------------

## 12. SEO requirements

Build an SEO-friendly static website.

-   Unique page title and meta description for every published page.
-   Semantic HTML and a clear heading hierarchy.
-   One clear H1 per page.
-   Descriptive image alt text.
-   Internal links between destinations and relevant packages.
-   Breadcrumbs on destination and package pages.
-   XML sitemap.
-   Robots.txt.
-   Canonical URLs.
-   Open Graph and social sharing metadata.
-   Organization and TravelAgency structured data using verified
    business information.
-   TouristDestination structured data where appropriate.
-   Avoid duplicate and thin destination content.
-   Use descriptive, readable URLs.
-   Generate static pages for destinations with sufficient content.

Suggested search themes:

-   International Tour Packages from India
-   Bali Tour Packages
-   Maldives Honeymoon Packages
-   Dubai Tour Packages
-   Sri Lanka Tour Packages
-   Switzerland Tour Packages
-   International Holiday Packages from Delhi

Use natural language and avoid keyword stuffing. Do not make unsupported
claims such as "cheapest", "number one" or "best in India".

------------------------------------------------------------------------

## 13. Analytics and conversion tracking

Prepare the frontend for:

-   Google Tag Manager
-   Google Analytics 4
-   Google Ads conversion tracking
-   Meta Pixel
-   Microsoft Clarity

Use environment variables for tracking IDs. Do not hardcode invented
IDs.

Track meaningful events where integrations are configured:

-   `view_destination`
-   `view_package`
-   `click_call`
-   `click_whatsapp`
-   `begin_enquiry`
-   `submit_enquiry`
-   `generate_lead`

Only fire a successful lead event after the configured form service
confirms successful submission. Avoid duplicate conversion events.
Respect applicable consent and privacy requirements.

------------------------------------------------------------------------

## 14. Performance, accessibility and responsive behaviour

### Performance

-   Use Next.js Image.
-   Prefer properly licensed WebP/AVIF imagery.
-   Set image dimensions and aspect ratios to prevent layout shift.
-   Lazy-load below-the-fold images.
-   Avoid unnecessary client components.
-   Keep animation and JavaScript lightweight.
-   Optimize fonts.
-   Aim for strong Core Web Vitals.
-   Avoid autoplay video on mobile unless carefully optimized and
    user-friendly.

### Responsive design

Desktop: - Wide editorial layouts. - Large hero photography. - Balanced
multi-column sections. - Clear enquiry cards.

Tablet: - Adaptive grids. - Properly scaled typography and images. -
Responsive navigation.

Mobile: - Fast-loading layouts. - Easy-to-use navigation. -
Single-column enquiry forms. - Accessible sticky actions. - Properly
sized tap targets. - No horizontal overflow. - No sticky controls
covering form fields.

### Accessibility

-   Semantic HTML.
-   Keyboard-accessible navigation and forms.
-   Visible focus states.
-   Sufficient colour contrast.
-   Accessible labels and error messages.
-   Reduced-motion support.
-   Meaningful alt text.

------------------------------------------------------------------------

## 15. Suggested project structure

``` text
travel-gurukuls/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about/
│   ├── destinations/
│   │   ├── page.tsx
│   │   └── [slug]/
│   ├── packages/
│   │   ├── page.tsx
│   │   └── [slug]/
│   ├── honeymoon/
│   ├── family-holidays/
│   ├── luxury-holidays/
│   ├── adventure-holidays/
│   ├── group-tours/
│   ├── visa-assistance/
│   ├── contact/
│   ├── privacy-policy/
│   └── terms-and-conditions/
├── components/
│   ├── layout/
│   ├── home/
│   ├── destinations/
│   ├── packages/
│   ├── enquiry/
│   ├── shared/
│   └── ui/
├── data/
│   ├── destinations.ts
│   ├── packages.ts
│   ├── faqs.ts
│   └── site-config.ts
├── lib/
│   ├── analytics.ts
│   ├── form-config.ts
│   └── validations/
├── public/
│   ├── images/
│   └── icons/
├── types/
└── README.md
```

Adapt the structure if needed, but keep data, components and page
layouts organized and reusable.

------------------------------------------------------------------------

## 16. Development phases

### Phase 1 --- Foundation

-   Inspect the project directory before making changes.
-   Set up Next.js, TypeScript and Tailwind CSS.
-   Configure fonts and design tokens.
-   Create header, footer and reusable UI components.
-   Establish responsive layout foundations.

### Phase 2 --- Main website

-   Build homepage.
-   Build destination directory.
-   Build dynamic destination template.
-   Build package listing.
-   Build dynamic package template.
-   Build experience/category pages.
-   Build About and Contact pages.

### Phase 3 --- Lead generation

-   Build multi-step enquiry form.
-   Add client-side validation.
-   Configure third-party form endpoint.
-   Add WhatsApp and call links.
-   Add success and error states.
-   Document form configuration.

### Phase 4 --- SEO and analytics

-   Add metadata and structured data.
-   Add sitemap and robots file.
-   Add analytics integration points.
-   Add conversion events.
-   Verify canonical URLs and internal links.

### Phase 5 --- Quality assurance

-   Test all routes.
-   Test all destination links.
-   Test forms with a configured endpoint.
-   Test WhatsApp and phone actions.
-   Test desktop, tablet and mobile.
-   Check broken images and console errors.
-   Check accessibility and performance.
-   Confirm there are no backend, database, login or admin features.

------------------------------------------------------------------------

## 17. Final acceptance criteria

The finished website must:

1.  Look like a premium international travel brand.
2.  Use the orange, navy, cream and white visual system consistently.
3.  Have a visually impressive homepage.
4.  Include the complete requested destination catalogue.
5.  Use reusable dynamic destination and package templates powered by
    static data.
6.  Have relevant, non-duplicated destination content.
7.  Have a working client-side multi-step enquiry experience.
8.  Submit enquiries through a configured third-party form service,
    without a custom backend.
9.  Have working WhatsApp and call links.
10. Be responsive and mobile-first.
11. Be SEO-friendly and statically renderable.
12. Load quickly and use optimized images.
13. Have no broken links, dead buttons or misleading success states.
14. Have no admin panel, backend, database, authentication, login
    portal, CRM or customer portal.

**Final instruction:** Build the complete static frontend website---not
merely a homepage concept. Prioritize visual quality, destination
discovery, mobile usability and enquiry conversion. Use realistic,
verified content and licensed imagery. If any business information or
integration credential is missing, make the relevant
content/configuration easy to replace and clearly document it rather
than inventing details.
