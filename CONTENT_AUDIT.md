# Content Audit & Verification Register

This register records every content decision, claim that needs owner verification, and unresolved
inconsistency identified while redesigning the Thoram Group customer website. Nothing in this
document should be read as confirming a marketing claim: figures and statements below were
carried over from the existing site and project data unless marked otherwise.

**Rule applied throughout:** no products, customers, testimonials, statistics, case studies,
prices, founding dates, team sizes, locations or live data were invented. Where existing
material was inconsistent or missing, the copy was either qualified, omitted, or recorded here.

---

## 1. Authoritative content sources (after redesign)

| Domain | Single source |
| --- | --- |
| Company details, contact channels, navigation, packages, stats, process, differentiators, general FAQ | `src/data/site.ts` |
| 11 products (10 original + Vibe Coding Codex), screenshots, benefits, capabilities, steps, product FAQ | `src/data/products.ts` |
| 6 homepage showcase items (the 5 established platforms feed the hero selector) | `src/data/showcase.ts` |
| 5 services, aliases, deliverables, technical notes, service visuals, service FAQ | `src/data/services.ts` |
| 5 case studies, categories, related-case-study rules | `src/data/caseStudies.ts` |
| 3 legacy insight articles | `src/data/articles.ts` (unchanged) |

---

## 2. Decisions taken to resolve conflicts

### 2.1 Two WhatsApp numbers

- **Decision:** standardised every public link, the floating button, footer, contact page and
  lead hand-off on **+234 906 791 4511** (`wa.me/2349067914511`), defined once in
  `site.ts` (`whatsappNumber`) and `src/lib/lead.ts` (`WHATSAPP_NUMBER`).
- **Conflict:** legacy material referenced a different number. That reference is no longer
  emitted by any customer-facing page or document.
- **Owner action required:** confirm +234 906 791 4511 is the monitored business WhatsApp line
  and confirm the retired number (if it was ever published) should redirect or be retired.
  Update any external directories that still show the old number.

### 2.2 Scale Wealth vs D-Wealth Global / DGNCrm

- **Decision:** treated as two distinct clients/platforms, based on the existing case-study and
  product data:
  - **Scale Wealth** (`proptech-crm` product `id`) — real-estate brokerage CRM for at least
    one estate agency; product route `/products/proptech-crm`; case study
    `/case-studies/scalewealth-crm`; listed in the product selector as “Scale Wealth”.
  - **D-Wealth Global / D-Wealth CRM (DGNCrm)** — admissions CRM and counsellor pipeline for
    international student recruitment; demo `https://dgncrm.com`; case study
    `/case-studies/dwealth-crm`; appears in the homepage showcase (`dwealth-crm`) but has no
    product-catalogue route because it is not one of the catalogue product records.
- **Ambiguity:** the underlying names (“Scale Wealth Estate”, “ScaleWealth”, “D-Wealth Global”,
  “DGNCrm”, “D-Wealth CRM”) overlap in earlier copy. The public site now uses “Scale Wealth” for
  the real-estate product and “D-Wealth CRM” for the admissions platform.
- **Owner action required:** confirm the two are separate businesses and approve the public
  naming. If D-Wealth Global should be a catalogue product, see
  [ASSET_REQUIREMENTS.md](./ASSET_REQUIREMENTS.md).

### 2.3 Products vs client platforms in the homepage showcase

- The showcase contains six entries: EduThoramOS, Manna Bible, Scale Wealth and Vibe Coding
  Codex (derived from `products.ts`), plus Nissie Shelters and D-Wealth CRM (client platforms
  derived from case-study content in `showcase.ts`). The homepage hero selector keeps the five
  established platforms (EduThoramOS, Manna Bible, Scale Wealth, Nissie Shelters, D-Wealth CRM)
  through `heroShowcaseItems`.
- Nissie Shelters and D-Wealth CRM intentionally have **no** `/products/[id]` detail route; their
  showcase panel links only to the live demo (D-Wealth CRM) and their case studies. No product
  page was fabricated for them.
- The Products listing shows 11 product records: 4 live products (EduThoramOS, Scale Wealth,
  Manna Bible, Vibe Coding Codex) and 7 productised solutions. The solution products use
  bespoke SVG illustrations instead of screenshots.

### 2.4 Packages

- Names, indicative delivery windows and deliverables are preserved exactly as supplied:
  - **Turnkey Business Engine** — 7–10 days
  - **Bespoke Web & Portal Build** — 10–14 days
  - **Mobile App & AI Automation** — 14–21 days
- No prices were added. No “Most Popular” badge is used (the labels are “Fastest launch”,
  “Custom build”, “Mobile + AI” as supplied).
- A shared note (`packageTermsNote`) qualifies timelines as indicative and defers final scope,
  milestones, timelines and fees to the written proposal.
- Enquiry CTAs carry the package into the form (`/contact?package=<id>`), where the project type
  is preselected and the package name/timeline is shown and included in the saved lead.

### 2.5 “100% Client ownership”

- Retained as a headline stat, but the description now reads “Source code and project IP are
  handed over on completion, **as set out in your agreement**,” and the bespoke-package
  deliverable says ownership is “as set out in your agreement.” This ties the claim to contract
  terms rather than stating an unconditional guarantee.
- **Owner action required:** confirm standard contracts actually assign source code and project
  IP on completion, and confirm the treatment of third-party licences, pre-existing Thoram IP
  and unpaid invoices.

### 2.6 Testimonials

- No standalone or invented testimonials were created. The homepage testimonial section renders
  **only** the five role-attributed quotes already present in `caseStudies.ts`:
  - EduThoram Schools Network — Director of Academic Operations
  - Scale Wealth Estate — Managing Director
  - D-Wealth Global — Managing Director
  - Manna Bible Project — Founder & Lead
  - Nissie Ideal Shelters — Head of Marketing
- No personal names or photographs were added.
- **Owner action required:** confirm written permission to publish each quote in full and that
  the role titles are accurate and current. Consider adding named attributions only with
  consent.

### 2.7 Legacy commercial content removed or excluded

- **“$2,500 loops” / portal billing figures:** legacy internal demo values (`BillingConsole.tsx`
  mock invoices, “Loop” project names) were not reused anywhere on the customer site; no prices
  are shown. Customer-facing FAQ and packages avoid dollar amounts.
- **Legacy “Most Popular” styling** was not carried over.
- **Hard-coded staff credentials** previously surfaced on the public login/signup screens
  (`admin@thoramgroup.com` / `thoram2026`) were removed from those pages; login and signup are
  restyled and marked `noindex, nofollow`.
- **Careers page:** previously unverifiable vacancy/perk copy was replaced with an honest
  statement that no specific vacancies are advertised on the site, plus a speculative
  application route. No roles, headcount, benefits or offices were invented.
- **Resources page:** rewritten as a signpost to the existing insights, design/engineering
  process and contact routes; no gated downloads, fake guides or invented email-gated assets.
- **Privacy Policy / Terms of Service:** rewritten in plain language around the actual static
  site and the enquiry/CRM pipeline. Both carry “Last updated: 7 July 2026” (the content
  revision date used for this release) and a note that the form routes through Supabase, stores
  a browser copy, and relies on Firebase for portal authentication.
  **Neither document is legal advice; both require review by a qualified adviser before
  publication.**
- **Portfolio redirect:** `/portfolio` is retained and redirects client-side to `/case-studies`
  (`router.replace`). This is not a server-side 301 under static export; configure a host-level
  redirect if permanent SEO consolidation is required.
- **`/style-guide`** remains an internal page, excluded from the sitemap.
- **Social links:** no verified company social profiles exist in the repository, so
  `siteConfig.socials` is empty and the footer shows no social icons.

### 2.8 Vibe Coding Codex (added 19 December 2026)

- **Source:** the public site `https://vibecodingcodex.com` (homepage, Codex library and pricing
  page), checked 19 December 2026. Added as an eleventh product (`vibe-coding-codex`, `kind:
  "live"`, demo `https://vibecodingcodex.com`) at the owner's direction, with a product page,
  Products listing card and homepage showcase entry. No case study was created because no
  challenge/results/testimonial evidence was supplied.
- **Screenshots:** three clean, chrome-free captures of the public site in `public/products/`
  (`vibecoding-home.png`, `vibecoding-grading.png`, `vibecoding-missions.png`).
- **Claims that belong to the product's own public site and still need owner verification:**
  14 graded build missions; 68 modules across 8 tracks; six grading dimensions; 8+ MCP
  blueprints; Codex reference library and Prompt Library; live AI grading engine; Verified AI
  Talent Network / Builder DNA scorecard; Mission 01 free. The live site's pricing (“from $5/mo
  or $49 lifetime”) is deliberately **not** republished on thoramgroup.com; the product page
  points visitors to vibecodingcodex.com for current plans.
- **EduThoramOS live site:** the public landing page at `https://eduthoramos.web.app` (captured
  19 December 2026) was added as the first screenshot for EduThoramOS and its case study. The
  landing page displays its own pricing tiers (Free trial, Standard ₦19,999/term, Pro
  ₦29,999/term, Branded app ₦600,000 setup); those figures are not republished on
  thoramgroup.com. Its WhatsApp link also uses +234 906 791 4511.

### 2.9 Service visuals (20 December 2026)

- The homepage service cards, the Services page sections and the service detail hero visuals
  now show real screenshots instead of generic vector illustrations wherever a truthful fit
  exists: EduThoramOS school operations dashboard (Business systems), Vibe Coding Codex
  homepage (Customer platforms & SaaS), Manna Bible app home (Mobile products) and Vibe Coding
  Codex AI grading engine (AI & automation). Each browser frame names the product and each
  figure caption says whether it is client work or a live product. No new image files or
  product claims were introduced.
- **Strategy & architecture** remains the one service represented by a code-drawn illustration
  with an “Illustrative workflow…” caption. No genuine architecture diagram, data model or
  roadmap deliverable was available to publish; the asset request is in `ASSET_REQUIREMENTS.md`.
- Because the live Vibe Coding Codex homepage screenshot is reused, its own pricing line
  (“Pro Pass from $5/mo or $49 lifetime”) is visible inside the image on service and product
  pages. Thoram Group page copy still states no prices.
- **Owner check:** confirm the product-to-service image pairings are acceptable, especially Vibe
  Coding Codex representing Customer platforms & SaaS and AI & automation.

---

## 3. Statistics and claims needing verification

These appear on the homepage (`StatsSection`, `statsNote`), product showcases, case studies and
insights. Each is an existing Thoram Group claim that has **not** been independently audited.

| Claim | Where used | Verification needed |
| --- | --- | --- |
| “100%” — Client ownership | Homepage stats | Legal/contract confirmation of IP assignment wording |
| “15,000+ Study sessions logged” (Manna Bible) | Stats, Manna product, showcase, case study | Definition of a “session”; date range; analytics source |
| “3.8x Inquiry conversion lift” / “within 60 days” | Stats, Nissie showcase, Nissie case study | Baseline period, measurement method, consent to publish |
| “48 hrs Proposal turnaround” | Stats, contact success copy (“target is a scoped written proposal within 48 hours of discovery”), Final CTA wording where present | Whether this is a target or a guaranteed SLA; whether it is achievable commercially |
| “12,000+ Student records managed” | Stats, EduThoramOS showcase/case study | Whether records are active, historical or cumulative |
| “30 sec Report card computation” (down from ~two weeks) | Stats, EduThoramOS showcase/case study | Benchmark conditions, class size, hardware |
| “Over ₦800M+ in real estate deal pipelines and sales revenue goals actively tracked” | Scale Wealth showcase | Whether pipeline value or closed revenue; permission to disclose |
| “500+ Application and visa pipelines tracked” | D-Wealth showcase/case study | Active vs historical; consent from D-Wealth Global |
| “<100ms On-device chapter rendering” | Manna showcase/case study | Device/test methodology |
| “<2 sec Lead-to-agent response time” | Nissie showcase/case study | Measurement definition |
| “99+ Google Lighthouse mobile performance score across estate pages” | Nissie case study impact list | Date of audit, test conditions |
| “12,000+ student records” and “Over 12,000+” in the EduThoramOS case study | Case study | Same as above; standardise wording |
| Case-study results in general | `caseStudies.ts` `impact[]` | Client sign-off on the exact figures and outcomes |
| “Scoped written proposal”, “Milestones agreed before work begins”, “No obligation” | Contact page checklist | Confirm these reflect standard commercial practice |
| Package delivery windows and deliverables (7–10 / 10–14 / 14–21 days; Paystack, Stripe, Flutter, WhatsApp Cloud API, SMS, Push etc.) | Homepage packages, Package FAQ | Confirm current capability and typical delivery range; timings are explicitly labelled indicative |
| “Senior partner will review it and reply” | Contact success panel (only shown after a confirmed submission) | Confirm who actually reviews and responds to enquiries |
| “We do not load advertising or analytics trackers on this website” | Privacy Policy | Confirm no analytics tag is added at deploy/host level |
| “Last updated: 7 July 2026” | Privacy, Terms | Replace with the actual legal sign-off date |
| Service technical notes (e.g., PostgreSQL, Docker, Dockerised deployment hints, declared tech stacks) | `services.ts` | Confirm each technology listed is genuinely used for that service |
| Vibe Coding Codex product facts: 14 graded missions, 68 modules across 8 tracks, 6 engineering dimensions, 8+ MCP blueprints, Verified AI Talent Network | `/products/vibe-coding-codex`, homepage showcase, `products.ts` / `showcase.ts` | Confirm these figures on vibecodingcodex.com are current and that Thoram Group owns/publishes the product |
| EduThoramOS live landing-page marketing cards (“₦85,000.00 payment received”, “96% today’s attendance”) | `eduthoram-website.png` in the EduThoramOS product gallery, case study and OG image | These are illustrative sample figures on the product's own public landing page, not audited metrics; confirm they are intended for marketing use |
| Service visuals reuse EduThoramOS, Manna Bible and Vibe Coding Codex screenshots under Business systems, Customer platforms & SaaS, Mobile products and AI & automation | Homepage service cards, `/services`, `/services/[id]` hero figures via `src/data/services.ts` (`image`) | Confirm the owner is happy for each product screenshot to represent that service; Strategy & architecture still needs a genuine sample diagram or sign-off on the illustration |

---

## 4. Legacy insight articles (carried over verbatim)

`src/data/articles.ts` and the article bodies were preserved untouched, with only the listing
and detail page shells restyled. The following headline/body claims remain unverified marketing
copy and should be reviewed, qualified or updated by the owner:

1. **“How We Engineered a 10x Inbound Flow Using LLMs”** (`/insights/engineering-outbound-leads`)
   — the “10x inbound” result claim and any implied performance guarantee.
2. **“A/B Testing Secrets: Double Your Conversion Without Ad Spend”** (`/insights/maximizing-landing-conversions`)
   — “double your conversion” claim; generic conversion advice.
3. **“The Hidden Cost of Manual Data Entry: Automation Guide”** (`/insights/automation-crm-syncing`)
   — check any “70% volume cut” or similar reduction claims in the body for source/evidence.

Articles carry no author byline, date, or sources. Adding author/date metadata is recommended
before promoting them as published research.

---

## 5. Missing content in case studies

The case-study detail template supports breadcrumbs, category/industry badges, overview,
challenge, constraints, solution, capabilities, design/engineering decisions, results, gallery,
technology, testimonial, live product link, related work and CTA. Sections without data are
omitted rather than filled with placeholders.

| Expected section | Data field | Current status |
| --- | --- | --- |
| Constraints | `constraints?: string[]` (optional) | **Not populated for any of the 5 case studies.** Section omitted. |
| Design / engineering decisions | No field exists in `CaseStudy` interface | **Not present in data for any case study.** Section omitted. |
| Client name / quote | `testimonial.quote`, `author` (role only), `role` | Present for all 5, role-attributed only; no personal names or photos. |
| Gallery | `gallery[]` | Present for 4; Nissie Shelters has no images. |
| Live URL | `liveUrl` | EduThoramOS (`https://eduthoramos.web.app`), D-Wealth CRM (`https://dgncrm.com`). Not available for Scale Wealth, Manna Bible or Nissie Shelters. |
| Technology stack | `tech[]` | Presumed present for all; review for accuracy. |

### Content required to complete the case-study template

For each of the five case studies, the owner should supply, where available:

1. 2–4 real constraints (budget, timeline, regulatory, legacy systems, device/bandwidth limits).
2. 2–4 specific design or engineering decisions with the trade-off each resolved.
3. Permission to publish client names/logos/quotes; named attribution if consented.
4. Live URLs or app-store links where products are publicly available (Scale Wealth, Manna
   Bible, Nissie Shelters).
5. Confirmed metrics (definition, period, baseline) and any screenshots for Nissie Shelters.

---

## 6. Asset and content gaps affecting customer pages

Full detail is in [ASSET_REQUIREMENTS.md](./ASSET_REQUIREMENTS.md). Summary:

- Seven `solution` products have no screenshots, live demos or linked case studies; they are
  presented as solution offerings with illustrations and are labelled honestly (“Solution”,
  not “Live product”). No demo links are shown for them.
- `proptech-crm` (Scale Wealth) is a `live` product with screenshots but **no `demoUrl`**; no
  demo button is shown. Confirm whether a public demo exists.
- Nissie Shelters (client platform) has no screenshots and no product page; it is represented by
  an illustrated lead-routing visual in the showcase.
- No client logo files exist in `public/`; the client strip uses typographic names only. No
  third-party marks were recreated.
- A branded 1200 × 630 social card now exists at `public/brand/og-card.png` and is the default
  Open Graph/Twitter image across indexable pages; product and case-study pages use their own
  screenshot where available.
- Four clean captures from public product sites were added to `public/products/`: the
  EduThoramOS landing hero and three Vibe Coding Codex screens (homepage, grading engine and
  mission showcase).
- Legacy unused files remain in `public/` (`logo-original.png`, `logo.png`, `logo-badge.png`,
  `logo-transparent.png`, Next.js starter SVGs). They were left untouched; confirm whether they
  are needed before pruning.

---

## 7. Security, configuration and repository flags (not marketing copy)

These pre-existing items were found during the audit and are flagged for the owner. Per scope
constraints, admin/portal/auth logic was not rewritten beyond removing credentials from the
public login/signup UI.

1. **Hard-coded Supabase URL and anon key fallback** in `src/lib/crm.ts` lines 2–6. Public
   `NEXT_PUBLIC_*` values are not secrets in the same sense as a service-role key, but a key
   should be injected from environment configuration rather than committed as a fallback.
   Confirm Row Level Security policies on `public.crm_leads` allow inserts only as intended.
2. **Same Supabase anon key and mock Firebase/Paystack values hard-coded** in
   `.github/workflows/deploy-firebase.yml` environment block. Move these to repository
   environment variables and rotate the Supabase key if the project requires it.
3. **Default staff login fallback remains in authentication code**
   (`src/context/AuthContext.tsx` lines 92–103 accept built-in staff email patterns and the
   error message still mentions `admin@thoramgroup.com / thoram2026`). `src/app/admin/leads/page.tsx`
   also pre-fills those credentials. This is a serious risk if the deployed auth flow uses the
   mock path. Remove demo credentials, disable the mock fallback in production, and review the
   portal/auth code separately.
4. **`src/lib/firebase.ts`** contains dummy fallback values (`AIzaSyDummyKeyForStaticBuild...`,
   `1234567890`) used to let static builds succeed when environment variables are absent. Set
   real `NEXT_PUBLIC_FIREBASE_*` variables in the deployment environment.
5. **`package.json.full`** exists beside `package.json`. It appears to be a pre-existing backup;
   confirm and remove if obsolete.
6. **Lead ID generation** in `crm.ts` formats IDs with a fixed `LD-2026-` prefix. Not
   customer-visible except as a reference; adjust if the pipeline is expected to span years.
7. **Client-side-only `/portfolio` redirect** is not equivalent to an HTTP 301; configure a
   host-level redirect if required.
8. **The contact form has no server-side spam protection** (no CAPTCHA, rate limit or honeypot
   verified in the current pipeline). Supabase insert policies and rate limiting should be
   reviewed before launch. No real submissions were made during QA.

---

## 8. Sign-off checklist for content owner

- [ ] Confirm both WhatsApp numbers and retire any published legacy number.
- [ ] Confirm Scale Wealth / D-Wealth Global naming and relationship.
- [ ] Provide written approval for all five testimonial quotes and role titles.
- [ ] Verify every statistic in §3 with evidence and date range; correct or remove unsupported ones.
- [ ] Confirm contract language supports the “100% Client ownership” claim.
- [ ] Supply constraints and design/engineering decisions for case studies (§5).
- [ ] Approve or revise the rewritten Privacy Policy and Terms; set the real “last updated” date.
- [ ] Review legacy insight articles and add author/date/sources or qualify claims.
- [ ] Confirm service tech stacks and package deliverables are current.
- [ ] Remove demo credentials and move secrets to environment configuration (§7).
