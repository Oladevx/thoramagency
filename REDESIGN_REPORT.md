# Redesign Report — Thoram Group Customer Website

**Date:** 19 December 2026
**Scope:** customer-facing website in `thoramagency/`
**Status:** implemented, built locally and pushed to `origin/master`; undeployed
**Companion documents:** [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) · [`CONTENT_AUDIT.md`](./CONTENT_AUDIT.md) · [`ASSET_REQUIREMENTS.md`](./ASSET_REQUIREMENTS.md) · [`asset-originals/README.md`](./asset-originals/README.md)

---

## 1. Summary

The customer-facing site was rebuilt inside the existing Next.js 14.2.29 App Router project. No framework migration, separate app or backend rewrite was introduced. The redesign delivers:

- a product-led homepage with a two-column hero, manual product selector, selected-client strip, open-layout impact figures, product showcase, illustrated services bento, featured case studies, dark process section, packages, differentiators, approved testimonials, FAQ and a dark closing CTA;
- redesigned Products, Services, Case Studies, Contact, About, Careers, Resources, Insights, Privacy, Terms, Login and Signup pages, plus a new Not Found page, error boundary, sitemap and robots file;
- ten preserved product routes plus a new eleventh route for Vibe Coding Codex, five canonical service routes with documented aliases, five case-study routes, three package definitions and URL-driven case-study filtering;
- a single authoritative data layer under `src/data/` and one place for contact details, packages, statistics, process and FAQ;
- an honest lead-submission flow that keeps the existing Supabase + WhatsApp mechanism, reports “submitted but unconfirmed” when sync cannot be verified, and never claims success it cannot prove;
- redacted, cropped product screenshots with originals preserved outside `public/`.

**Final local checks:** TypeScript passes, lint passes with 0 errors and 11 expected `no-img-element` warnings, and the production build succeeds with **55/55 static pages** and the same 11 warnings. The 142-combination headless-Chrome QA run (before the screenshot redaction pass) reported **0 flagged problems**. Follow-up checks cover the homepage (including the service cards), Products listing, product, service and case-study pages, mobile overflow, gallery dialog and metadata. The work has been committed and pushed to `origin/master` at the owner's request; nothing has been deployed by this session (see §12).

---

## 2. Constraints respected

| Constraint | How it was respected |
| --- | --- |
| No framework migration or separate app | Existing Next.js 14.2.29 App Router, React 18, TypeScript, Tailwind, Framer Motion, Recharts, Supabase and Firebase remain |
| No backend functionality removed | Auth, admin leads console, portal, Firebase helpers, Supabase CRM functions and existing auth context remain in place; untouched files are listed in §4.4 |
| No broken routes, links, forms or auth | All 10 original product routes plus the new Vibe Coding Codex route, five case-study URLs, service aliases, `/portfolio` redirect, login/signup and portal/admin routes remain; checks in §12 |
| No exposed secrets introduced | No secret was added; pre-existing hardcoded fallbacks and workflow values are flagged in `CONTENT_AUDIT.md` §7 for the owner to rotate/remove |
| Unrelated admin/portal software untouched | `admin/`, `portal/`, `context/`, `lib/firebase.ts`, `lib/tokens.ts`, `lib/utils.ts` and `data/articles.ts` were not rewritten |
| Committed/pushed only when asked | After local delivery the owner asked for a push; the redesign was pushed to `origin/master`, followed by a second commit for Vibe Coding Codex, live-site screenshots and the branded social card, and a third for real service-card visuals. Nothing has been deployed by this session |
| No invented products, customers, testimonials, statistics, prices or live data | All public content comes from the supplied project data or is explicitly qualified; legacy figures are flagged, not endorsed |
| Preserve existing logo | All existing logo files remain; no mark was redrawn |
| British English and restrained motion | Copy and interaction rules follow `DESIGN_SYSTEM.md`; motion honours `prefers-reduced-motion` |

---

## 3. What changed by area

### Homepage (`/`)

Order: sticky header → product-led two-column hero → selected clients and products → open-layout impact figures → “Explore our products” showcase → screenshot-led services bento → featured case studies → dark process → service packages → Why Thoram Group → testimonials (role-attributed, linked to case studies) → FAQ → final CTA → dark footer.

Hero copy: eyebrow “Product engineering & technology studio”, H1 “Software that moves your business forward.” with only “forward.” highlighted, primary “Start a Project ↗”, secondary “Explore Our Work →”. The product selector is manual, works without JavaScript (all five panels are rendered; CSS/JS tabs enhance it), and covers EduThoramOS, Manna Bible, Scale Wealth, Nissie Shelters and D-Wealth Global.

### Products

- `/products` lists live platforms first and productised solutions second, with a comparison note.
- `/products/[id]` preserves all ten original IDs (`eduthoram-os`, `proptech-crm` (Scale Wealth), `careflow-suite`, `directstay-engine`, `manna-mobile` (Manna Bible), `growth-os`, `ai-sales-engine`, `conversion-lab`, `brand-visibility`, `automation-studio`) and adds `vibe-coding-codex` (Vibe Coding Codex, live product, demo `https://vibecodingcodex.com`) at the owner's direction. The homepage hero selector keeps the five established platforms; the homepage showcase and Products listing include Vibe Coding Codex.
- Four live products now have real screenshots and demo links where verified; the seven productised solutions use code-drawn illustrations and are labelled as productised solutions.
- New live-site assets: EduThoramOS landing hero (`public/products/eduthoram-website.png`) leads the EduThoramOS gallery and case study; three Vibe Coding Codex captures (`public/products/vibecoding-*.png`) fill its gallery; branded 1200×630 social card `public/brand/og-card.png` backs metadata across pages.
- Detail pages include breadcrumbs, positioning, problem/outcome, benefits, gallery or illustration, verified metrics only where supplied, FAQ, related products and CTAs “Try the live demo ↗” (where a demo exists) and “View product details →”.

### Services

- `/services` has a hero, capability anchor navigation that accounts for the sticky header, alternating capability sections (problem, how, benefits, visual, deliverables, and expandable technical detail), relevant case studies, FAQ and final CTA.
- Canonical services: `business-systems`, `customer-platforms`, `mobile-products`, `automation-ai`, `strategy-architecture`. Legacy IDs are resolved through aliases: `web-engineering` and `web-development` → `customer-platforms`; `mobile-apps` → `mobile-products`; `ai-agents` and `ai-solutions` → `automation-ai`; `strategy-advisory` → `strategy-architecture`.
- Alias URLs render the canonical service with a canonical tag pointing to the canonical URL (verified for `/services/web-engineering`).
- Service visuals use real screenshots inside browser chrome wherever a truthful fit exists: EduThoramOS dashboard (Business systems), Vibe Coding Codex homepage (Customer platforms & SaaS), Manna Bible app (Mobile products) and Vibe Coding Codex AI grading engine (AI & automation). Strategy & architecture keeps the code-drawn illustration with an “Illustrative workflow…” caption, because no genuine diagram or roadmap artefact exists in the repository. `src/data/services.ts` holds the optional `image` field and `src/components/ui/ServiceVisual.tsx` renders either the screenshot frame or the illustration fallback.

### Case studies

- `/case-studies` is a visual portfolio with accessible category filters (`all`, `education`, `real-estate`, `web`, `mobile`) stored in `?category=`, supporting browser back/forward and an empty state for unknown categories.
- All five study URLs are preserved: `eduthoram-portal`, `scalewealth-crm`, `dwealth-crm`, `manna-bible`, `nissie-shelters`.
- The detail template covers breadcrumbs, industry, overview, challenge, constraints, solution, capabilities, design/engineering decisions, gallery, technology, results, testimonial, demo link, related studies and CTA “Build a similar system ↗”. Sections without verified content (constraints and design decisions for all five) are omitted rather than filled with invented copy.
- Existing hash anchors are preserved.

### Packages and contact

- Packages preserve names, timelines and deliverables: **Turnkey Business Engine** (7–10 days), **Bespoke Web & Portal Build** (10–14 days), **Mobile App & AI Automation** (14–21 days). No prices were invented and no “Most Popular” label is used.
- Package, product and service CTAs carry context to `/contact` via `?package=`, `?product=` or `?service=`. The form resolves package → product → service context, preselects the project type where applicable and prepends an “Enquiry context” line to the message.
- `/contact` uses one page with eight labelled fields, visible labels, autocomplete attributes, 16 px inputs, accessible validation, duplicate-submit prevention, content preservation on failure and a privacy note.
- Outcomes are honest: confirmed receipt only when the sync check succeeds; otherwise the visitor sees an “unconfirmed” message with WhatsApp and email fallbacks.

### Supporting pages

- **About:** credible story and principles; no invented founding date, team size, locations or biographies.
- **Careers:** rewritten without invented vacancies.
- **Resources:** rewritten without fake guides or email gates.
- **Insights:** legacy articles kept verbatim and restyled; legacy claims flagged in `CONTENT_AUDIT.md`.
- **Privacy and Terms:** rewritten in plain language with a legal-review caveat and “Last updated: 7 July 2026” (needs owner/legal confirmation).
- **Login / Signup:** restyled, auth behaviour preserved, hardcoded staff credentials removed from the public UI, `noindex` layouts added.
- **`/portfolio`:** preserved as a client-side redirect to `/case-studies`.
- **404 / error:** branded Not Found page with header/footer and `noindex`; global error boundary.
- **Sitemap / robots:** generated from the authoritative route lists.

### Global chrome and utilities

- Sticky header with 80 px → 68 px compact state on scroll, Products dropdown listing all eleven products, accessible mobile navigation drawer with focus trap, Escape and focus restoration.
- Skip-to-content link, dark footer with existing logo, product/service/case-study/company links, contact details, dynamic copyright year, privacy/terms links and back-to-top.
- Floating WhatsApp button (48–56 px, no pulse, safe-area insets) linking to `+234 906 791 4511` with an accessible label.

---

## 4. Files created, modified and removed

### 4.1 New or rewritten files

**Data layer**

- `src/data/site.ts` — company details, navigation, packages, statistics, process, differentiators, FAQ
- `src/data/products.ts` — eleven products, images/illustrations, benefits, FAQs, demo/case-study links
- `src/data/showcase.ts` — five homepage showcase entries
- `src/data/services.ts` — five services, aliases, deliverables, technical notes, FAQs
- `src/data/caseStudies.ts` — five case studies, categories, galleries, related-study rules

**UI primitives (`src/components/ui/`)**

- `AccessibleDialog.tsx`, `Accordion.tsx`, `Badge.tsx`, `BrowserFrame.tsx`, `Button.tsx`, `Container.tsx`, `DeviceFrame.tsx`, `Eyebrow.tsx`, `IconButton.tsx`, `Metric.tsx`, `ProductGallery.tsx`, `ProductPreview.tsx`, `ProductSelector.tsx`, `ScrollReveal.tsx`, `Section.tsx`, `SectionHeading.tsx`, `TextLink.tsx`, `WhatsAppIcon.tsx`

**Sections and feature components**

- `Hero.tsx`, `Header.tsx`, `MobileNavigation.tsx`, `ProductShowcase.tsx`, `ShowcaseParts.tsx`, `ProductCard.tsx`, `CaseStudiesExplorer.tsx`, `CaseStudyCard.tsx`, `ServiceCard.tsx`, `ProcessTimeline.tsx`, `PackageCard.tsx`, `Testimonial.tsx`, `FinalCTA.tsx`, `Footer.tsx`, `WhatsAppButton.tsx`, `ClientLogoStrip.tsx`
- `src/components/sections/`: `ServicesBento.tsx`, `FeaturedCaseStudies.tsx`, `ProcessSection.tsx`, `PackagesSection.tsx`, `StatsSection.tsx`, `TestimonialsSection.tsx`, `WhyThoram.tsx`, `FAQSection.tsx`
- `src/components/ui/` and `src/components/illustrations/`: `ServiceVisual.tsx`, `ServiceIllustration.tsx`, `SolutionIllustration.tsx`
- `src/components/contact/`: `ContactForm.tsx`, `ProjectEnquiryForm.tsx`

**Pages and route files**

- `src/app/page.tsx`, `layout.tsx`, `globals.css`, `not-found.tsx`, `error.tsx`, `sitemap.ts`, `robots.ts`
- `src/app/products/page.tsx`, `products/[id]/page.tsx`
- `src/app/services/page.tsx`, `services/[id]/page.tsx`
- `src/app/case-studies/page.tsx`, `case-studies/[slug]/page.tsx`
- `src/app/contact/page.tsx`, `about/page.tsx`, `careers/page.tsx`, `resources/page.tsx`, `privacy/page.tsx`, `terms/page.tsx`
- `src/app/insights/page.tsx`, `insights/[slug]/page.tsx`
- `src/app/login/page.tsx`, `login/layout.tsx`, `signup/page.tsx`, `signup/layout.tsx`

**Documentation and assets**

- `DESIGN_SYSTEM.md`, `CONTENT_AUDIT.md`, `ASSET_REQUIREMENTS.md`, `REDESIGN_REPORT.md`, `asset-originals/README.md`
- `asset-originals/case-studies/` — unredacted originals (not deployed)
- `public/case-studies/` — cropped/redacted production screenshots

### 4.2 Existing files modified

- `tailwind.config.ts` — semantic colour, font, spacing, radius and easing tokens added alongside legacy tokens
- `src/app/globals.css` — base typography, fluid type, section rhythm, focus styles, reveal utilities, reduced-motion handling; legacy admin/portal tokens retained
- `src/components/Header.tsx`, `Footer.tsx`, `WhatsAppButton.tsx` — rebuilt in place if they existed, otherwise created
- `src/lib/crm.ts` — added read-only sync check helper; lead storage and Supabase insert preserved
- `src/lib/lead.ts` — `submitLeadAndDispatch` wrapper returning structured outcomes while preserving WhatsApp/mailto fallbacks
- `src/data/site.ts` (if pre-existing) — consolidated contact/packages/stats/process/FAQ
- `src/app/about/page.tsx`, `careers/page.tsx`, `resources/page.tsx`, `privacy/page.tsx`, `terms/page.tsx`, `insights/page.tsx`, `insights/[slug]/page.tsx`, `contact/page.tsx`, `login/page.tsx`, `signup/page.tsx`, `products/page.tsx`, `case-studies/page.tsx`, `layout.tsx`
- `package.json` — added `geist@1.10.0`; lint script set to `next lint`
- `package-lock.json` — lockfile update for Geist
- `DESIGN_SYSTEM.md` / `CONTENT_AUDIT.md` — created in this redesign (replacing any earlier draft content)

### 4.3 Removed

- Legacy section components replaced by the new system: `Navbar.tsx`, `FloatingWhatsApp.tsx`, `SelectedWork.tsx`, `WhoWeWorkWith.tsx`, `ServicesSection.tsx`, `WhyUsSection.tsx`, `ContactSection.tsx`, `FAQAccordion.tsx`, `PackagesSection.tsx`, `ProcessSection.tsx` (top-level `src/components/` versions)
- `src/app/products/[id]/ProductClient.tsx`
- `src/app/services/[id]/ServiceClient.tsx`
- `eslint.config.mjs` — broken flat-config file that prevented linting; replaced by `.eslintrc.json` (`{"extends":"next/core-web-vitals"}`)
- `public/case-studies/scalewealth-pipeline.png` — moved to `asset-originals/case-studies/unused-scalewealth-pipeline.png` because it duplicated the sourcing screen

### 4.4 Untouched backend / legacy files

Not rewritten during the redesign: `src/app/admin/leads/page.tsx`, `src/app/portal/*`, `src/components/admin/*`, `src/components/portal/*`, `src/context/AuthContext.tsx`, `src/context/ThemeContext.tsx`, `src/lib/firebase.ts`, `src/lib/tokens.ts`, `src/lib/utils.ts`, `src/data/articles.ts`, `src/app/portfolio/page.tsx`, `src/app/style-guide/page.tsx`, icons and existing logo files.

---

## 5. Functionality preserved

| Function | Status |
| --- | --- |
| All 10 original product routes + new Vibe Coding Codex route | Preserved; build output lists all 11 |
| 5 case-study routes | Preserved |
| Service routes and legacy aliases | Preserved; canonical tags verified |
| `/portfolio` | Client-side redirect to `/case-studies` retained |
| Case-study category filters | URL state (`?category=`), back/forward, invalid-category fallback, empty state |
| Lead capture | `createCRMLead` still writes `localStorage` (`thoram_crm_leads_v2`) and attempts Supabase POST |
| WhatsApp hand-off from the form | Preserved via `submitLeadAndDispatch` fallback |
| Floating WhatsApp button | Present on all pages, correct number, accessible label |
| Auth (login/signup) | Behaviour and routes intact; public staff credentials removed; noindex added |
| Admin leads console and portal | Untouched and still build |
| Privacy / terms / careers / resources / insights | Present with legacy URLs |
| Header/footer navigation | All links resolve; no placeholder links |
| Analytics | No analytics provider exists in the codebase; none added. Privacy copy states no advertising/analytics scripts are loaded |

---

## 6. Design system summary

Full detail is in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md). Core decisions:

- **Palette:** near-black (`#111113`), white, soft grey surfaces, purple brand (`#5B32E6`, dark `#4321B8`, soft `#F4F1FF`, light `#B9A3FF`) and restrained orange accent (`#F45A0A`, text `#B83D00`, soft `#FFF5ED`, light `#FFB48A`), borders `#E5E7EB` / `#D1D5DB`, success `#087A55` / `#E8F5EF`.
- **Typography:** Geist Sans (`geist/font/sans`, self-hosted via the `geist` package) for UI/body; Geist Mono only for technical labels. Fluid `clamp()` scale, `text-wrap: balance` on headings, no decorative uppercase mono labels.
- **Layout:** 1200–1280 px container, 8 px spacing rhythm, section padding ~88–128 px desktop and ~56–80 px mobile, 44 px minimum targets.
- **Components:** the full requested set is present — Container, Section, SectionHeading, Eyebrow, Button, TextLink, IconButton, Badge, Header, MobileNavigation, ProductSelector, ProductPreview, BrowserFrame, DeviceFrame, ProductGallery, Metric, ClientLogoStrip, ServiceCard, ServiceIllustration, CaseStudyCard, PackageCard, ProcessTimeline, Accordion, Testimonial, ContactForm, ProjectEnquiryForm, FinalCTA, Footer, WhatsAppButton, AccessibleDialog, ScrollReveal.
- **Anti-template rules:** no glowing blobs, glassmorphism, nested card stacks, emoji icons, marquees, fake dashboards, pulsing badges, heavy shadows, scroll hijacking or custom cursors.
- **Motion:** `cubic-bezier(0.22, 1, 0.36, 1)`; arrows translate 3–4 px in 150–220 ms; card lift ≤4 px; reveals 12–20 px over 350–550 ms once; `prefers-reduced-motion` disables animation while keeping content visible.

---

## 7. Responsive summary

- Mobile-first layout; no fixed-height clipping; galleries and previews keep native aspect ratios with `h-auto`.
- Tested viewports: 320, 360, 375, 390, 412, 430, 768, 1024, 1280×720, 1366×768, 1440×900 and 1920×1080 (142 page/viewport combinations).
- Results: **zero horizontal overflow**, no clipped navigation, no overlapping floating WhatsApp button in tested states.
- Sticky-header anchor offsets account for the compact header height on the Services page.
- **Not verified:** real iOS/Android devices, landscape phone rotation, and 200% browser zoom (see §12 limitations).

---

## 8. Accessibility summary

Implemented and checked:

- One `<h1>` per page, ordered heading hierarchy, landmark regions (`header`, `nav`, `main`, `footer`), skip-to-content link, visible focus states.
- 44 px minimum interactive targets across primary navigation, CTAs, cards, carousels, breadcrumbs and footer links.
- Product selector uses tab roles with ArrowLeft/ArrowRight, Home/End support and selected-state announcements; verified by keyboard.
- Case-study filters are real links/buttons preserving URL state.
- Mobile drawer traps focus, closes on Escape and restores focus.
- Gallery dialog and `AccessibleDialog`: focus trap, Escape close, scroll lock, focus restoration, previous/next controls and labelled images.
- FAQ uses real buttons with `aria-expanded`.
- Forms: persistent visible labels, autocomplete, input types, 16 px inputs, `aria-invalid`/`aria-describedby`, error focus management, status announcements and no success claim on failure.
- Reduced-motion: QA confirmed 7 reveal elements visible with 0 animations running when reduced motion is enabled.
- Inline links within sentences rely on the WCAG 2.2 2.5.8 inline exception; standalone links meet 44 px.
- Contrast was designed against the token pairs in `DESIGN_SYSTEM.md`.

**Not verified:** a formal WCAG 2.2 AA audit, screen-reader testing (NVDA/JAWS/VoiceOver) and 200% zoom/reflow. These remain pre-launch manual checks.

---

## 9. Performance summary

- **Static export:** `output: 'export'`, `images.unoptimized: true`; build produces 55 static pages.
- **Fonts:** Geist is self-hosted through the `geist` package (no third-party Google Fonts request).
- **Server components by default:** client components are limited to interactive islands (header, mobile navigation, product selector, gallery/dialog, case-study filters, FAQ, scroll reveal, forms, WhatsApp/showcase pieces).
- **Images:** below-fold gallery and thumbnail images use `loading="lazy"` and `decoding="async"`; intrinsic `width`/`height` set to prevent layout shift; hero product visual uses priority loading where applicable.
- **Build first-load JS (from route table):** homepage 119 kB, products 110 kB, product detail 115 kB, services 112 kB, case studies 119 kB, case-study detail 114 kB, contact 131 kB, about 96 kB; admin/portal remain heavier (255/258 kB) and are not customer-facing entry points.
- **Images:** PNG screenshots total roughly 2.2 MB across `public/case-studies/` and `public/products/`, loaded lazily (the 1200×630 social card is about 225 KB and is not rendered on pages); converting screenshots to WebP/AVIF is recommended in `ASSET_REQUIREMENTS.md` §3.
- **Not measured:** real Lighthouse scores, real-device LCP/CLS/INP and bandwidth tests were not run in this environment. Eleven `no-img-element` lint warnings remain because static export disables Next image optimisation.

---

## 10. SEO summary

- Page-level metadata with unique titles and descriptions; homepage canonical `https://thoramgroup.com`; page-level canonicals elsewhere (root canonical removed to stop `/case-studies` inheriting the homepage canonical).
- Open Graph and Twitter metadata on indexable pages. A branded 1200×630 card (`/brand/og-card.png`) is the default image on pages without their own visual and is explicit in every page's metadata; product and case-study pages use their own screenshot where available. Twitter uses `summary_large_image` with the brand card.
- `sitemap.xml` lists 35 URLs; `robots.txt` generated; 404, login and signup are `noindex`.
- JSON-LD only where factual: `Organization` + `WebSite` on the homepage; `BreadcrumbList` on product, service, case-study and insight detail pages. No fabricated reviews, ratings, prices or FAQ schema.
- Legacy URLs preserved (10 original products, 5 case studies, legacy service aliases, `/portfolio` redirect, insights, privacy, terms, careers, resources) plus the new `/products/vibe-coding-codex`.
- Semantic HTML, descriptive link text, image alt text and heading hierarchy support crawlability.

---

## 11. Content governance, unresolved inconsistencies and claims

Full register: [`CONTENT_AUDIT.md`](./CONTENT_AUDIT.md). Key points:

### Resolved by decision (owner confirmation still needed)

- **Two WhatsApp numbers:** all public links now use **+234 906 791 4511**. The legacy number is no longer emitted anywhere in the site or documentation. Owner must confirm the line and retire/redirect the old number in external listings.
- **Scale Wealth vs D-Wealth:** treated as two separate platforms — Scale Wealth (`proptech-crm`) is the real-estate CRM; D-Wealth Global/DGNCrm is the admissions CRM with demo `https://dgncrm.com` and no product-catalogue route. Owner must approve the naming and decide whether D-Wealth becomes a catalogue product.
- **Nissie Shelters and D-Wealth in the showcase:** included as client platforms with case-study links; only catalogue product records have product routes. Vibe Coding Codex was added as an eleventh catalogue product with its own route, listing card and showcase entry (no case study, as none was supplied).
- **Testimonials:** only the five role-attributed quotes already embedded in case studies are shown, linked to their case studies. No standalone or invented testimonials.
- **Packages:** names, timelines and deliverables preserved; no prices; no “Most Popular” label. Legacy “$2,500 loops” pricing references were ignored.
- **Careers/resources:** rewritten without invented vacancies, guides or email gates.

### Claims needing owner verification (unchanged figures, not independently verified)

- 100% client ownership; 15,000+ study sessions logged; 3.8× inquiry conversion lift; 48 hrs proposal turnaround; 12,000+ student records managed; 30 sec report card computation.
- Case-study impact statements including “Over ₦800M+ in real estate deal pipelines and sales revenue goals actively tracked”, “500+ active student visa and university application pipelines”, and other quantified outcomes.
- Package delivery windows (7–10, 10–14, 14–21 days).
- Vibe Coding Codex's own published product facts (14 graded missions, 68 modules across 8 tracks, six grading dimensions, 8+ MCP blueprints, Verified AI Talent Network) and the illustrative figures inside the EduThoramOS landing-page capture (“₦85,000.00 payment received”, “96% today’s attendance”). Vibe’s and EduThoramOS’s live-site pricing tiers are deliberately not republished.
- Legacy insight article claims (“10x inbound”, “double your conversion”, “70% volume cut”) carried verbatim and flagged.
- Privacy and Terms last-updated date (7 July 2026) and legal sufficiency require owner/legal review.

### Missing content

- Case-study constraints and design/engineering decisions are absent for all five studies; those template sections are omitted and recorded as required content.
- Seven productised solutions lack screenshots and demo links; Nissie Shelters lacks screenshots; Scale Wealth lacks a confirmed demo URL.
- A dedicated branded social card now exists (`/brand/og-card.png`); only optional per-product cards remain.
- No verified social profiles exist, so no social links are rendered.
- Client logos are typographic placeholders until files and permission are supplied.

### Security and configuration flags (pre-existing, recorded in `CONTENT_AUDIT.md` §7)

- Hardcoded Supabase URL/anon-key fallback in `src/lib/crm.ts`.
- Supabase key and mock Firebase/Paystack values in `.github/workflows/deploy-firebase.yml`.
- Pre-existing staff fallback credentials in `src/context/AuthContext.tsx` and admin lead assignment prefill in `src/app/admin/leads/page.tsx`.
- Dummy Firebase fallback values in `src/lib/firebase.ts`.
- No server-side spam protection verified for the enquiry form.
- `package.json.full` leftover in the project root.
- Supabase anon keys are public client keys by design, but the pre-existing fallback should be rotated and moved to environment configuration, with RLS insert policies and rate limiting reviewed.

---

## 12. Actual build and test results

### Static checks (final state)

| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `cmd /c "npx tsc --noEmit"` | Passed, no output |
| Lint | `cmd /c "npm run lint"` | Passed: 0 errors, 11 `@next/next/no-img-element` warnings |
| Production build | `cmd /c "npm run build"` | Passed: **55/55 static pages** generated, 11 `no-img-element` warnings, 0 errors |

The lint script was repaired during the redesign: the original `eslint.config.mjs` imported `eslint/config` under ESLint 8.57.1 and failed with `ERR_PACKAGE_PATH_NOT_EXPORTED`. It was replaced by `.eslintrc.json` and `next lint`.

### Headless-Chrome QA (run before the final screenshot redaction pass)

- 142 page/viewport audits across 12 viewports: **0 problems** — no horizontal overflow, one H1 per page, no heading-level jumps, unique IDs, no unnamed controls, no placeholder links, no missing alt text, canonicals and meta present on indexable pages, zero console errors in direct navigation (RSC prefetch abort noise only during forced navigation in the test harness; real client-side navigation was clean).
- Interactions verified: product selector click + ArrowLeft/ArrowRight (5 tabs); case-study `?category=web` → Mobile → browser back/forward → invalid category fallback; mobile drawer Tab/Shift+Tab trap, Escape and focus restore; gallery dialog prev/next, Escape and focus restore; FAQ `aria-expanded`; reduced-motion (7 reveals visible, 0 animations); header 80→68 px scroll state; Products dropdown (10 links, Escape); client-side navigation to `/services` with `aria-current`; 11-page smoke for skip link, WhatsApp button and © 2026 footer.
- Form tests used mocked/blocked network only — **no real enquiry was sent**. Verified: package/service/product prefill, 8 labelled fields, autocomplete attributes, 16 px inputs, empty and invalid-email validation with focus movement, double-submit guard, blocked Supabase → honest “unconfirmed” state with WhatsApp/mailto fallbacks, one local lead stored in `thoram_crm_leads_v2`.
- Static checks: `/portfolio` redirects to `/case-studies`; 404 page renders with header/footer and `noindex`; sitemap and robots are valid; `/services/web-engineering` canonical resolves to `/services/customer-platforms`; homepage canonical is `https://thoramgroup.com`.

### Follow-up asset and product pass (19 December 2026)

- **Live-site captures:** headless Chrome (1440 px viewport, no browser chrome) captured the public landing pages of `eduthoramos.web.app` and `vibecodingcodex.com`. Four images were cropped into `public/products/`: `eduthoram-website.png` (1440×674), `vibecoding-home.png` (1440×718), `vibecoding-grading.png` (1440×836) and `vibecoding-missions.png` (1440×700). Only public marketing pages were accessed; no logged-in accounts were opened.
- **Vibe Coding Codex added** as an eleventh product (`/products/vibe-coding-codex`, live demo `https://vibecodingcodex.com`), with three real screenshots, product copy drawn from its public site, a Products listing card and a sixth homepage showcase tab. No case study was fabricated; the showcase and hero hide the case-study link when absent. The hero selector still shows the five established platforms via `heroShowcaseItems`, while the Products listing shows four live products in a two-column grid. The commercial-information aside now renders even for products without integrations/tech.
- **EduThoramOS refreshed:** the new live landing hero leads the EduThoramOS product gallery and case study and is its OG image.
- **Branding:** `public/brand/og-card.png` (1200×630, Geist typography, real product captures, existing logo) created and wired as the default OG/Twitter image on all indexable pages; Twitter cards on the homepage, About, layout defaults and other index pages now use `summary_large_image`.
- **Build re-run:** TypeScript and lint pass; production build succeeds with **55/55 static pages**, 10 `no-img-element` warnings, 0 errors. Sitemap contains 35 URLs and includes `/products/vibe-coding-codex`.
- **Targeted browser QA after the follow-up:** 36 checks. 34 passed on the first run; the two flags on `/products/eduthoram-os` (broken-image snapshot taken before lazy images had loaded, and the known static-server RSC prefetch message) cleared on an isolated re-test after waiting for lazy images: 0 broken images, no overflow (`scrollWidth` 1265 ≤ 1280), all gallery images loaded at their dimensions. Verified passing: homepage 5 hero tabs / 6 showcase tabs, selecting Vibe Coding Codex renders the right panel with demo + product links and no fake case-study link; no overflow or console errors on home, Products and Vibe page (1280 desktop and 375 mobile); Products listing shows 4 live cards including Vibe; Vibe gallery dialog opens with 3 images and closes on Escape; Vibe OG image uses its homepage capture; EduThoramOS product has 5 gallery images led by the landing hero; EduThoramOS case study OG updated; About/Services/other pages carry the `/brand/og-card.png` OG + Twitter tags. Visual spot-checks of the new hero shot, Vibe product page, Products live grid and homepage Vibe panel looked correct. The full 142-combination suite was **not** repeated after this follow-up.
- **Repository:** changes committed and pushed to `origin/master` at the owner's request; `asset-originals/` stays git-ignored because it contains unredacted personal data.

### Service visual pass (20 December 2026)

- **Real images on service cards:** the two large homepage cards under “Five ways we help you build a better business” (Business systems and Customer platforms & SaaS) previously showed code-drawn vector illustrations. They now show real screenshots in browser chrome: the EduThoramOS school operations dashboard and the Vibe Coding Codex SaaS homepage. The same treatment was applied to the Services page hero, the alternating service section visuals and each service detail hero via a new `ServiceVisual` component and optional `Service.image` data in `src/data/services.ts`.
- **Mapping:** Business systems → `eduthoram-dashboard.png` (real client work); Customer platforms & SaaS → `vibecoding-home.png` (live product); Mobile products → `manna-home.png` (real client work); AI & automation → `vibecoding-grading.png` (live product); Strategy & architecture → code-drawn illustration with an “Illustrative workflow…” caption, because no genuine diagram or roadmap deliverable exists in the repository (open asset request in `ASSET_REQUIREMENTS.md`). Each frame is labelled with the product name and each figure carries a factual caption.
- **Metadata fix:** `/services/[id]` metadata now includes the branded OG card and `summary_large_image` Twitter card, matching the rest of the site.
- **Docs:** `ASSET_REQUIREMENTS.md`, `CONTENT_AUDIT.md` and this report record the service visual inventory, the one remaining illustration and the owner checks (product-to-service pairings; the Vibe screenshot includes its own pricing line inside the image).
- **Build and QA:** TypeScript passes, lint passes with 0 errors and 11 expected `no-img-element` warnings, and the production build succeeds with **55/55 static pages** and 35 sitemap URLs. Headless-Chrome QA at 1280 px desktop and 375 px mobile on `/`, `/services`, `/services/business-systems`, `/services/customer-platforms` and `/services/strategy-architecture` verified: no horizontal overflow, no broken images after lazy load, no console errors; the homepage’s two large cards show the EduThoramOS dashboard and Vibe Coding Codex homepage screenshots; `/services` renders the hero plus five section visuals (five real screenshots and the labelled Strategy illustration); service detail pages show the matching screenshot with caption and carry the brand OG/Twitter card; Strategy & architecture keeps its labelled illustration. Screenshots were visually reviewed for the homepage section, Services hero and first/Strategy sections, Customer platforms detail and mobile views. The full 142-combination suite was not repeated.
- **Repository:** committed and pushed to `origin/master` at the owner's request; nothing has been deployed by this session.

### Not tested / limitations

- No real screen-reader run (NVDA, JAWS, VoiceOver), no formal WCAG audit.
- No real mobile devices, landscape rotation or 200% zoom test.
- No real Lighthouse run; performance statements are architectural, not measured.
- No Safari or Firefox testing (headless Chrome only).
- No real form submission, Supabase insert against production, email delivery or WhatsApp delivery test.
- No automated test framework (no Jest/Playwright) exists in the repository; QA was performed with a custom CDP harness outside the project.

---

## 13. Asset audit summary

The screenshot audit is fully documented in [`ASSET_REQUIREMENTS.md`](./ASSET_REQUIREMENTS.md). In brief:

- EduThoramOS screenshots were cropped to remove browser chrome and the Windows taskbar, the Chrome password prompt was removed, and account names were redacted (1024×454).
- D-Wealth screenshots were cropped to remove browser chrome; the account name and avatars were removed (1024×444 and 1024×460).
- Scale Wealth greeting and sidebar names were redacted; the former `scalewealth-pipeline.png` was found to be a duplicate of the sourcing screen and removed from galleries pending a real pipeline capture.
- Manna Bible greeting, profile photo, community author identity and notification badge were redacted (1024×466/467).
- Four new live-site captures (EduThoramOS landing hero and three Vibe Coding Codex screens) were taken at 1440 px with no chrome or personal data; they are stored in `public/products/`.
- A branded 1200×630 Open Graph/Twitter card was composed in `public/brand/og-card.png` from the existing logo, real product captures and Geist typography.
- Unredacted originals are preserved in `asset-originals/case-studies/` (git-ignored) and must not be published.

---

## 14. Manual integration configuration

No secrets were added. Configure the following in the hosting/build environment (all `NEXT_PUBLIC_*` values are visible to the browser):

| Variable | Used by | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `src/lib/crm.ts` | Currently falls back to a hardcoded project URL; move to environment config |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `src/lib/crm.ts` | Currently falls back to a hardcoded anon key; rotate and move to environment config |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `_AUTH_DOMAIN`, `_PROJECT_ID`, `_STORAGE_BUCKET`, `_MESSAGING_SENDER_ID`, `_APP_ID` | `src/lib/firebase.ts`, auth/admin | Dummy fallbacks exist for static builds; set real values in deployment |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | `src/components/portal/BillingConsole.tsx` | Portal only; set if billing is enabled |

**Lead handling**

- The contact form writes to `localStorage` and POSTs to Supabase (`leads` via `createCRMLead`). Confirm the table, column names and anon-key RLS `insert` policy allow public inserts but not reads/updates.
- Confirm the site’s sync-check behaviour against the live Supabase endpoint; the visitor must still see the honest “unconfirmed” state if verification fails.
- WhatsApp and email fallbacks use `+234 906 791 4511` and `hello@thoramgroup.com`; confirm both are monitored.
- Add spam protection (Turnstile/hCaptcha or a serverless rate-limited endpoint). Static export has no server runtime, so this needs an external function or Supabase-side rate limiting.
- No analytics provider is loaded. If one is added later, update the privacy page first and avoid sending form PII.

**Hosting and domain**

- Site URL is `https://thoramgroup.com` in `site.ts`; verify in the hosting project.
- Output is static (`out/`). Existing Firebase config files are present; confirm hosting rewrites/redirects and add a host-level 301 for `/portfolio` → `/case-studies` (the in-app redirect is client-side only).
- Ensure the canonical host redirects (www ↔ apex) consistently and that 404 responses are served with status 404.
- Submit `sitemap.xml` to Google Search Console after launch.

---

## 15. Local run instructions

From `C:\Users\Acer\Documents\Default Project\thoramagency`:

```powershell
# Install (geist was added to package.json; lockfile updated)
cmd /c "npm install"

# Development server
cmd /c "npm run dev"
# → http://localhost:3000

# Type check, lint and production static export
cmd /c "npx tsc --noEmit"
cmd /c "npm run lint"
cmd /c "npm run build"
# Static output is written to .\out

# Preview the exported site with any static server, e.g.
cmd /c "npx serve out"
```

Notes:

- On this Windows/PowerShell setup, run npm/npx through `cmd /c "..."`.
- When testing `out/` with a simple static server, use extensionless URLs (for example `/case-studies/scalewealth-crm`); a minimal test server may not resolve trailing-slash URLs to `*.html`. Production hosting should handle clean URLs.
- `metadataBase` and canonical URLs assume `https://thoramgroup.com`; update `src/data/site.ts` if the domain changes.

---

## 16. Pre-deployment checklist

1. [ ] Owner signs off `CONTENT_AUDIT.md`: WhatsApp number, Scale Wealth/D-Wealth naming, statistics, package timelines, testimonials, privacy/terms legal review.
2. [ ] Rotate the Supabase anon key and remove hardcoded fallbacks from `src/lib/crm.ts`; remove or replace credentials/keys in `.github/workflows/deploy-firebase.yml`, `AuthContext.tsx`, `admin/leads/page.tsx` and `lib/firebase.ts`; delete `package.json.full`.
3. [ ] Set production environment variables (Supabase, Firebase, Paystack if used) and confirm Supabase RLS allows anonymous lead inserts only.
4. [ ] Add and test spam protection and rate limiting for the enquiry form.
5. [ ] Confirm the redacted screenshots and client consent; supply missing assets from `ASSET_REQUIREMENTS.md` P0/P1 (pipeline capture, Scale Wealth demo URL, logos, social card, Nissie/D-Wealth decisions).
6. [ ] Run a real form submission test in a staging environment and confirm the lead appears in admin.
7. [ ] Re-run the browser QA suite after the final asset pass and check the gallery pages visually.
8. [ ] Run manual accessibility checks: screen reader, 200% zoom, keyboard-only, reduced motion.
9. [ ] Run Lighthouse on representative pages (home, product, case study, contact) on the deployed staging URL.
10. [ ] Confirm hosting redirects: `/portfolio` 301, www/apex canonical, trailing-slash behaviour, custom 404 status.
11. [ ] Submit `sitemap.xml` and check `robots.txt`; verify Open Graph previews with the final social card.
12. [ ] Optionally convert screenshots to WebP/AVIF and remove unused legacy SVGs (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`).
13. [ ] Confirm privacy page statements match the deployed stack (no analytics unless added, Supabase/Firebase processors, cookie use).
14. [ ] Review the deployment diff and commit through the normal owner process; nothing has been committed or deployed by this work.

---

## 17. Documentation index

| Document | Contents |
| --- | --- |
| `DESIGN_SYSTEM.md` | Design principles, tokens, typography, layout, component catalogue, motion, accessibility patterns, data architecture, contributor guidelines |
| `CONTENT_AUDIT.md` | Authoritative content sources, conflict decisions, claims to verify, legacy article caveats, missing case-study content, asset/content gaps, security/config flags, owner sign-off list |
| `ASSET_REQUIREMENTS.md` | Asset inventory, full screenshot audit log, originals warning, required assets by priority, technical image requirements, status table |
| `REDESIGN_REPORT.md` | This report: changes, files, preserved functionality, design/responsive/a11y/performance/SEO summaries, test results, manual configuration, local run, checklist, limitations |
| `asset-originals/README.md` | Warning and contents of the unredacted originals archive |
