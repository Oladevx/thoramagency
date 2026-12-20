# Redesign Report — Thoram Group Customer Website

**Date:** 19 December 2026
**Scope:** customer-facing website in `thoramagency/`
**Status:** implemented and built locally; uncommitted and undeployed
**Companion documents:** [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) · [`CONTENT_AUDIT.md`](./CONTENT_AUDIT.md) · [`ASSET_REQUIREMENTS.md`](./ASSET_REQUIREMENTS.md) · [`asset-originals/README.md`](./asset-originals/README.md)

---

## 1. Summary

The customer-facing site was rebuilt inside the existing Next.js 14.2.29 App Router project. No framework migration, separate app or backend rewrite was introduced. The redesign delivers:

- a product-led homepage with a two-column hero, manual product selector, selected-client strip, open-layout impact figures, product showcase, illustrated services bento, featured case studies, dark process section, packages, differentiators, approved testimonials, FAQ and a dark closing CTA;
- redesigned Products, Services, Case Studies, Contact, About, Careers, Resources, Insights, Privacy, Terms, Login and Signup pages, plus a new Not Found page, error boundary, sitemap and robots file;
- ten preserved product routes, five canonical service routes with documented aliases, five case-study routes, three package definitions and URL-driven case-study filtering;
- a single authoritative data layer under `src/data/` and one place for contact details, packages, statistics, process and FAQ;
- an honest lead-submission flow that keeps the existing Supabase + WhatsApp mechanism, reports “submitted but unconfirmed” when sync cannot be verified, and never claims success it cannot prove;
- redacted, cropped product screenshots with originals preserved outside `public/`.

**Final local checks:** TypeScript passes, lint passes with 0 errors and 10 expected `no-img-element` warnings, production build succeeds with **54/54 static pages** and the same 10 warnings, and a 142-combination headless-Chrome QA run reported **0 flagged problems**. The final screenshot redaction pass was applied after that QA run; the production build was re-run afterwards (see §12). Nothing was committed, pushed or deployed.

---

## 2. Constraints respected

| Constraint | How it was respected |
| --- | --- |
| No framework migration or separate app | Existing Next.js 14.2.29 App Router, React 18, TypeScript, Tailwind, Framer Motion, Recharts, Supabase and Firebase remain |
| No backend functionality removed | Auth, admin leads console, portal, Firebase helpers, Supabase CRM functions and existing auth context remain in place; untouched files are listed in §4.4 |
| No broken routes, links, forms or auth | All 10 product routes, five case-study URLs, service aliases, `/portfolio` redirect, login/signup and portal/admin routes remain; checks in §12 |
| No exposed secrets introduced | No secret was added; pre-existing hardcoded fallbacks and workflow values are flagged in `CONTENT_AUDIT.md` §7 for the owner to rotate/remove |
| Unrelated admin/portal software untouched | `admin/`, `portal/`, `context/`, `lib/firebase.ts`, `lib/tokens.ts`, `lib/utils.ts` and `data/articles.ts` were not rewritten |
| No deploy, commit or push | Project is not a git repository; no deployment performed |
| No invented products, customers, testimonials, statistics, prices or live data | All public content comes from the supplied project data or is explicitly qualified; legacy figures are flagged, not endorsed |
| Preserve existing logo | All existing logo files remain; no mark was redrawn |
| British English and restrained motion | Copy and interaction rules follow `DESIGN_SYSTEM.md`; motion honours `prefers-reduced-motion` |

---

## 3. What changed by area

### Homepage (`/`)

Order: sticky header → product-led two-column hero → selected clients and products → open-layout impact figures → “Explore our products” showcase → illustrated services bento → featured case studies → dark process → service packages → Why Thoram Group → testimonials (role-attributed, linked to case studies) → FAQ → final CTA → dark footer.

Hero copy: eyebrow “Product engineering & technology studio”, H1 “Software that moves your business forward.” with only “forward.” highlighted, primary “Start a Project ↗”, secondary “Explore Our Work →”. The product selector is manual, works without JavaScript (all five panels are rendered; CSS/JS tabs enhance it), and covers EduThoramOS, Manna Bible, Scale Wealth, Nissie Shelters and D-Wealth Global.

### Products

- `/products` lists live platforms first and productised solutions second, with a comparison note.
- `/products/[id]` preserves all ten IDs: `eduthoram-os`, `proptech-crm` (Scale Wealth), `careflow-suite`, `directstay-engine`, `manna-mobile` (Manna Bible), `growth-os`, `ai-sales-engine`, `conversion-lab`, `brand-visibility`, `automation-studio`.
- Three live products have screenshots and demo links where verified; the seven productised solutions use code-drawn illustrations and are labelled as productised solutions.
- Detail pages include breadcrumbs, positioning, problem/outcome, benefits, gallery or illustration, verified metrics only where supplied, FAQ, related products and CTAs “Try the live demo ↗” (where a demo exists) and “View product details →”.

### Services

- `/services` has a hero, capability anchor navigation that accounts for the sticky header, alternating capability sections (problem, how, benefits, visual, deliverables, and expandable technical detail), relevant case studies, FAQ and final CTA.
- Canonical services: `business-systems`, `customer-platforms`, `mobile-products`, `automation-ai`, `strategy-architecture`. Legacy IDs are resolved through aliases: `web-engineering` and `web-development` → `customer-platforms`; `mobile-apps` → `mobile-products`; `ai-agents` and `ai-solutions` → `automation-ai`; `strategy-advisory` → `strategy-architecture`.
- Alias URLs render the canonical service with a canonical tag pointing to the canonical URL (verified for `/services/web-engineering`).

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

- Sticky header with 80 px → 68 px compact state on scroll, Products dropdown listing all ten products, accessible mobile navigation drawer with focus trap, Escape and focus restoration.
- Skip-to-content link, dark footer with existing logo, product/service/case-study/company links, contact details, dynamic copyright year, privacy/terms links and back-to-top.
- Floating WhatsApp button (48–56 px, no pulse, safe-area insets) linking to `+234 906 791 4511` with an accessible label.

---

## 4. Files created, modified and removed

### 4.1 New or rewritten files

**Data layer**

- `src/data/site.ts` — company details, navigation, packages, statistics, process, differentiators, FAQ
- `src/data/products.ts` — ten products, images/illustrations, benefits, FAQs, demo/case-study links
- `src/data/showcase.ts` — five homepage showcase entries
- `src/data/services.ts` — five services, aliases, deliverables, technical notes, FAQs
- `src/data/caseStudies.ts` — five case studies, categories, galleries, related-study rules

**UI primitives (`src/components/ui/`)**

- `AccessibleDialog.tsx`, `Accordion.tsx`, `Badge.tsx`, `BrowserFrame.tsx`, `Button.tsx`, `Container.tsx`, `DeviceFrame.tsx`, `Eyebrow.tsx`, `IconButton.tsx`, `Metric.tsx`, `ProductGallery.tsx`, `ProductPreview.tsx`, `ProductSelector.tsx`, `ScrollReveal.tsx`, `Section.tsx`, `SectionHeading.tsx`, `TextLink.tsx`, `WhatsAppIcon.tsx`

**Sections and feature components**

- `Hero.tsx`, `Header.tsx`, `MobileNavigation.tsx`, `ProductShowcase.tsx`, `ShowcaseParts.tsx`, `ProductCard.tsx`, `CaseStudiesExplorer.tsx`, `CaseStudyCard.tsx`, `ServiceCard.tsx`, `ProcessTimeline.tsx`, `PackageCard.tsx`, `Testimonial.tsx`, `FinalCTA.tsx`, `Footer.tsx`, `WhatsAppButton.tsx`, `ClientLogoStrip.tsx`
- `src/components/sections/`: `ServicesBento.tsx`, `FeaturedCaseStudies.tsx`, `ProcessSection.tsx`, `PackagesSection.tsx`, `StatsSection.tsx`, `TestimonialsSection.tsx`, `WhyThoram.tsx`, `FAQSection.tsx`
- `src/components/ui/` and `src/components/illustrations/`: `ServiceIllustration.tsx`, `SolutionIllustration.tsx`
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
| All 10 product routes | Preserved; build output lists all 10 |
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

- **Static export:** `output: 'export'`, `images.unoptimized: true`; build produces 54 static pages.
- **Fonts:** Geist is self-hosted through the `geist` package (no third-party Google Fonts request).
- **Server components by default:** client components are limited to interactive islands (header, mobile navigation, product selector, gallery/dialog, case-study filters, FAQ, scroll reveal, forms, WhatsApp/showcase pieces).
- **Images:** below-fold gallery and thumbnail images use `loading="lazy"` and `decoding="async"`; intrinsic `width`/`height` set to prevent layout shift; hero product visual uses priority loading where applicable.
- **Build first-load JS (from route table):** homepage 119 kB, products 110 kB, product detail 115 kB, services 112 kB, case studies 119 kB, case-study detail 114 kB, contact 131 kB, about 96 kB; admin/portal remain heavier (255/258 kB) and are not customer-facing entry points.
- **Images:** PNG screenshots total roughly 1.5 MB across the site, loaded lazily; converting to WebP/AVIF is recommended in `ASSET_REQUIREMENTS.md` §3.
- **Not measured:** real Lighthouse scores, real-device LCP/CLS/INP and bandwidth tests were not run in this environment. Ten `no-img-element` lint warnings remain because static export disables Next image optimisation.

---

## 10. SEO summary

- Page-level metadata with unique titles and descriptions; homepage canonical `https://thoramgroup.com`; page-level canonicals elsewhere (root canonical removed to stop `/case-studies` inheriting the homepage canonical).
- Open Graph and Twitter metadata on indexable pages; product and case-study pages use their own screenshot as the social image where available, otherwise `/icon.png` (square fallback; a dedicated 1200×630 card is requested in `ASSET_REQUIREMENTS.md`).
- `sitemap.xml` lists 34 URLs; `robots.txt` generated; 404, login and signup are `noindex`.
- JSON-LD only where factual: `Organization` + `WebSite` on the homepage; `BreadcrumbList` on product, service, case-study and insight detail pages. No fabricated reviews, ratings, prices or FAQ schema.
- Legacy URLs preserved (10 products, 5 case studies, legacy service aliases, `/portfolio` redirect, insights, privacy, terms, careers, resources).
- Semantic HTML, descriptive link text, image alt text and heading hierarchy support crawlability.

---

## 11. Content governance, unresolved inconsistencies and claims

Full register: [`CONTENT_AUDIT.md`](./CONTENT_AUDIT.md). Key points:

### Resolved by decision (owner confirmation still needed)

- **Two WhatsApp numbers:** all public links now use **+234 906 791 4511**. The legacy number is no longer emitted anywhere in the site or documentation. Owner must confirm the line and retire/redirect the old number in external listings.
- **Scale Wealth vs D-Wealth:** treated as two separate platforms — Scale Wealth (`proptech-crm`) is the real-estate CRM; D-Wealth Global/DGNCrm is the admissions CRM with demo `https://dgncrm.com` and no product-catalogue route. Owner must approve the naming and decide whether D-Wealth becomes a catalogue product.
- **Nissie Shelters and D-Wealth in the showcase:** included as client platforms with case-study links; only the 10 catalogue products have product routes.
- **Testimonials:** only the five role-attributed quotes already embedded in case studies are shown, linked to their case studies. No standalone or invented testimonials.
- **Packages:** names, timelines and deliverables preserved; no prices; no “Most Popular” label. Legacy “$2,500 loops” pricing references were ignored.
- **Careers/resources:** rewritten without invented vacancies, guides or email gates.

### Claims needing owner verification (unchanged figures, not independently verified)

- 100% client ownership; 15,000+ study sessions logged; 3.8× inquiry conversion lift; 48 hrs proposal turnaround; 12,000+ student records managed; 30 sec report card computation.
- Case-study impact statements including “Over ₦800M+ in real estate deal pipelines and sales revenue goals actively tracked”, “500+ active student visa and university application pipelines”, and other quantified outcomes.
- Package delivery windows (7–10, 10–14, 14–21 days).
- Legacy insight article claims (“10x inbound”, “double your conversion”, “70% volume cut”) carried verbatim and flagged.
- Privacy and Terms last-updated date (7 July 2026) and legal sufficiency require owner/legal review.

### Missing content

- Case-study constraints and design/engineering decisions are absent for all five studies; those template sections are omitted and recorded as required content.
- Seven productised solutions lack screenshots and demo links; Nissie Shelters lacks screenshots; Scale Wealth lacks a confirmed demo URL.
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
| Lint | `cmd /c "npm run lint"` | Passed: 0 errors, 10 `@next/next/no-img-element` warnings |
| Production build | `cmd /c "npm run build"` | Passed: **54/54 static pages** generated, 10 `no-img-element` warnings, 0 errors |

The lint script was repaired during the redesign: the original `eslint.config.mjs` imported `eslint/config` under ESLint 8.57.1 and failed with `ERR_PACKAGE_PATH_NOT_EXPORTED`. It was replaced by `.eslintrc.json` and `next lint`.

### Headless-Chrome QA (run before the final screenshot redaction pass)

- 142 page/viewport audits across 12 viewports: **0 problems** — no horizontal overflow, one H1 per page, no heading-level jumps, unique IDs, no unnamed controls, no placeholder links, no missing alt text, canonicals and meta present on indexable pages, zero console errors in direct navigation (RSC prefetch abort noise only during forced navigation in the test harness; real client-side navigation was clean).
- Interactions verified: product selector click + ArrowLeft/ArrowRight (5 tabs); case-study `?category=web` → Mobile → browser back/forward → invalid category fallback; mobile drawer Tab/Shift+Tab trap, Escape and focus restore; gallery dialog prev/next, Escape and focus restore; FAQ `aria-expanded`; reduced-motion (7 reveals visible, 0 animations); header 80→68 px scroll state; Products dropdown (10 links, Escape); client-side navigation to `/services` with `aria-current`; 11-page smoke for skip link, WhatsApp button and © 2026 footer.
- Form tests used mocked/blocked network only — **no real enquiry was sent**. Verified: package/service/product prefill, 8 labelled fields, autocomplete attributes, 16 px inputs, empty and invalid-email validation with focus movement, double-submit guard, blocked Supabase → honest “unconfirmed” state with WhatsApp/mailto fallbacks, one local lead stored in `thoram_crm_leads_v2`.
- Static checks: `/portfolio` redirects to `/case-studies`; 404 page renders with header/footer and `noindex`; sitemap and robots are valid; `/services/web-engineering` canonical resolves to `/services/customer-platforms`; homepage canonical is `https://thoramgroup.com`.

### Final asset pass (after that QA run)

- 12 screenshots replaced, one duplicate removed, image dimensions updated in `products.ts`, `caseStudies.ts` and `showcase.ts`, and the production build re-run successfully (54/54, 0 errors).
- The 142-combination browser suite was **not** repeated after the asset pass. A three-page visual spot-check was run against the rebuilt export (`/case-studies/scalewealth-crm`, `/products/eduthoram-os`, `/case-studies/manna-bible`): all gallery images loaded at their new intrinsic sizes (1024×469, 1024×454, 1024×466), there were no broken images, no console errors and no horizontal overflow. The change was limited to image files, intrinsic dimensions and removal of one gallery item; a final visual pass on the remaining gallery pages is still recommended before deployment.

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
- Unredacted originals are preserved in `asset-originals/case-studies/` and must not be published.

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
