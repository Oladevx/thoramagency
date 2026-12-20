# Design System — Thoram Group Customer Website

This document describes the design system implemented in `thoramagency` for the customer-facing
website (`thoramgroup.com`). It covers the visual language, tokens, typography, layout rhythm,
reusable components, motion rules and data architecture. Test outcomes live in
[REDESIGN_REPORT.md](./REDESIGN_REPORT.md); unresolved content questions live in
[CONTENT_AUDIT.md](./CONTENT_AUDIT.md); missing media live in
[ASSET_REQUIREMENTS.md](./ASSET_REQUIREMENTS.md).

---

## 1. Principles

1. **Product-led, evidence-first.** Screenshots of live products, real case studies and named
   deliverables carry the story. Nothing is invented to fill a section.
2. **Calm, confident surfaces.** White and off-white surfaces, near-black ink, a single purple
   brand family and a restrained orange accent. No gradient meshes, glowing blobs, glass panels,
   emoji icons, marquees, pulsing badges, fake dashboards, scroll hijacking, custom cursors or
   typewriter headlines.
3. **Editorial typography.** Large, tightly tracked Geist Sans headlines with fluid `clamp()`
   sizing, `text-wrap: balance` on headings and `text-wrap: pretty` on body copy. Geist Mono is
   reserved for genuinely technical values (for example lead reference IDs), never as decoration.
4. **Quiet motion.** Short, eased state changes with a shared curve
   (`cubic-bezier(0.22, 1, 0.36, 1)`), scroll reveals as progressive CSS enhancement only, and a
   full `prefers-reduced-motion` fallback. Content is never hidden behind JavaScript.
5. **Accessible by default.** Semantic landmarks, one `h1` per page, sequential headings,
   44px minimum interactive targets, visible focus rings, honest forms and dialogs built on
   native semantics.
6. **One codebase, two audiences.** Admin, portal and auth views are kept working by retaining
   legacy CSS variables/tokens alongside the new semantic layer. They were not redesigned.

---

## 2. Design Tokens

Tokens are defined twice so both CSS and Tailwind consumers stay in sync:

- CSS custom properties in `src/app/globals.css` (`:root`).
- Tailwind colour/font/shadow extensions in `tailwind.config.ts`.

### 2.1 Semantic colour palette

| Role | CSS custom property | Tailwind class family | Hex value |
| --- | --- | --- | --- |
| Primary surface | `--background` | `surface` | `#FFFFFF` |
| Secondary surface | `--background-secondary` | `surface-secondary` | `#F7F8FA` |
| Dark surface | `--background-dark` | `surface-dark` | `#111113` |
| Purple soft surface | `--brand-purple-soft` | `brand-soft` | `#F4F1FF` |
| Orange soft surface | `--accent-orange-soft` | `accent-soft` | `#FFF5ED` |
| Primary ink | `--foreground` | `content` | `#111113` |
| Secondary ink | `--foreground-secondary` | `content-secondary` | `#4B5563` |
| Muted ink | `--foreground-muted` | `content-muted` | `#626976` |
| Ink on dark | `--foreground-on-dark` | `content-inverse` | `#FFFFFF` |
| Muted ink on dark | `--foreground-on-dark-muted` | `content-inverse-muted` | `#B4B8C2` |
| Brand purple | `--brand-purple` | `brand` | `#5B32E6` |
| Brand purple, hover/deep | `--brand-purple-dark` | `brand-dark` | `#4321B8` |
| Brand purple, light tint | `--brand-purple-light` | `brand-light` | `#B9A3FF` |
| Accent orange | `--accent-orange` | `accent` | `#F45A0A` |
| Orange text (AA on light) | `--accent-orange-text` | `accent-text` | `#B83D00` |
| Orange light tint | — | `accent-light` | `#FFB48A` |
| Border | `--border` | `line` | `#E5E7EB` |
| Border, stronger | `--border-strong` | `line-strong` | `#D1D5DB` |
| Border on dark | — | `line-dark` | `rgba(255,255,255,0.14)` |
| Success | `--success` | `success` | `#087A55` |
| Success soft | `--success-soft` | `success-soft` | `#E8F5EF` |
| Success light (on dark) | — | `success-light` | `#7EE0B8` |
| Danger (forms) | — | `danger` | `#B91C1C` |
| Warning (legacy views) | — | `warning` | `#B45309` |

Additional tokens used by components:

- `brand-soft` / `accent-soft` for tinted section backgrounds, badges and callouts.
- `#C9B8FF` for focus rings and highlighted footer links on dark surfaces.
- `#0c0c0e` at 85% opacity + subtle blur for the modal backdrop only.
- Selection colour: `rgba(91,50,230,0.18)`.
- Text on dark: white for headings and primary items, `content-inverse-muted` (`#B4B8C2`) for
  body and links, with a purple-tinted `#C9B8FF` accent for hover emphasis.

### 2.2 Shadows, radii and easing

| Token | Value | Use |
| --- | --- | --- |
| `shadow-soft-sm` / `soft-sm` | `0 1px 2px rgba(17,17,19,0.04)` | Buttons, minor elevation |
| `shadow-soft-md` / `soft-md` | `0 8px 24px rgba(17,17,19,0.06)` | Card hover, dialog content |
| `shadow-soft-lg` / `soft-lg` | `0 20px 60px rgba(17,17,19,0.10)` | Dialogs, featured frames |
| `shadow-soft-xl` / `soft-xl` | `0 28px 80px rgba(67,33,184,0.12)` | Occasional hero framing |
| `rounded-lg` | `16px` | Small panels, thumbnails |
| `rounded-xl` | `24px` | Inputs, inner panels |
| `rounded-2xl` | `32px` (utility uses 16px-style soft corners) | Cards, forms, dialogs |
| `rounded-full` | Pill | Buttons, badges, icon buttons, WhatsApp button |
| `ease-smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | All transitions and reveals |

Legacy tokens (`obsidian`, `void`, `graphite`, `slate`, `steel`, `ice`, `frost`, `mist`,
`glass-white`, `cyan*`, `*-glow`, legacy shadows and display font sizes) remain defined in
`tailwind.config.ts` and `globals.css` so untouched admin, portal, style-guide and supporting
views compile and render as before.

### 2.3 Legacy compatibility layer

- `:root` keeps the old variables (`--bg-base`, `--bg-surface`, `--text-primary`, etc.) with
  neutral light values so existing utility classes resolve.
- `.glass`, `.btn`, `.btn-solid`, `.btn-ghost`, `.btn-primary`, `.btn-secondary`,
  `.pill-badge`, `.eyebrow`, `.section-pad`, `.container-wide`, `.section-title`,
  `.section-desc` are retained for legacy screens.
- `src/lib/tokens.ts` is untouched.

---

## 3. Typography

### 3.1 Font families

- **Geist Sans** — all UI, headings and body copy. Loaded with the `geist` package
  (`geist/font/sans`) and exposed as `--font-geist-sans`.
- **Geist Mono** — technical strings only (for example the lead reference ID in the enquiry
  success panel). Loaded via `geist/font/mono` as `--font-geist-mono`.
- Tailwind `fontFamily` maps `sans`, `display` and `body` to Geist Sans, and `mono` to Geist
  Mono. No external Google Fonts request is made.
- `body` enables `font-feature-settings: "ss01" on, "cv11" on`, antialiasing and
  `text-rendering: optimizeLegibility`.

### 3.2 Fluid type scale (`globals.css`, `@layer components`)

| Class | Size | Line height | Weight | Extra |
| --- | --- | --- | --- | --- |
| `.type-hero` | `clamp(2.35rem, 1.4rem + 3.6vw, 4.75rem)` | 1.06 | 680 | tracking -0.04em, balanced |
| `.type-h1` | `clamp(2.25rem, 1.6rem + 2.5vw, 4.25rem)` | 1.08 | 670 | tracking -0.035em, balanced |
| `.type-h2` | `clamp(1.875rem, 1.35rem + 2vw, 3.5rem)` | 1.1 | 660 | tracking -0.03em, balanced |
| `.type-h3` | `clamp(1.5rem, 1.25rem + 0.9vw, 2rem)` | 1.2 | 640 | tracking -0.02em, balanced |
| `.type-card` | `clamp(1.25rem, 1.12rem + 0.35vw, 1.5rem)` | 1.28 | 640 | tracking -0.018em |
| `.type-lead` | `clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)` | 1.6 | — | secondary ink, pretty |
| `.type-body` | `1rem` | 1.65 | — | secondary ink |
| `.type-small` | `0.9375rem` | 1.6 | — | secondary ink |
| `.type-eyebrow` | `0.875rem` | 1.4 | 560 | brand purple, inline 6px dot via `::before`; dot suppressed by `.type-eyebrow-plain`; dark surfaces switch to `brand-light` |

Rules:

- Headings (`h1`–`h4`) and `.type-*` headings use `text-wrap: balance`; paragraphs use
  `text-wrap: pretty`.
- `.prose-measure` caps long-form copy at `68ch`.
- Eyebrows are sentence-case descriptions (for example “Selected work”, “Business systems”), not
  letterspaced uppercase mono micro-labels.
- Mono type is only applied to reference values such as the submission ID.

---

## 4. Layout & Spacing

### 4.1 Container

`src/components/ui/Container.tsx` (and `Section`'s built-in container):

- Default: `max-w-[1240px]`, horizontal padding `px-5` (20px) below `sm`, `px-8` (32px) from
  `sm` upward, centred.
- Wide: `max-w-[1400px]` for selected full-width compositions.
- Narrow: `max-w-3xl` for prose-oriented layouts.

### 4.2 Section rhythm

`src/components/ui/Section.tsx` provides tone (`white`, `secondary`, `dark`, `brand`, `accent`) and
vertical padding presets:

- `.section-y` — `clamp(3.5rem, 2.2rem + 3.8vw, 7rem)` top and bottom (56–112px).
- `.section-y-tight` — `clamp(2.5rem, 1.8rem + 2.4vw, 4.5rem)` (40–72px).
- `.section-y-loose` — `clamp(4.5rem, 2.6rem + 4.6vw, 8rem)` (72–128px).
- `.hero-pad` — top `clamp(2.25rem, 1.4rem + 2.4vw, 3.75rem)`, bottom
  `clamp(2.75rem, 1.8rem + 3vw, 4.5rem)`; compressed to `2rem` / `2.5rem` on viewports at least
  1024px wide and no taller than 780px so the hero fits 1280×720 and 1366×768 without clipping.

Other spacing rules:

- 8px spacing rhythm with Tailwind's default scale; no fixed heights on text containers.
- Anchor targets clear the sticky header: `scroll-padding-top: 96px` on `html` and
  `scroll-margin-top: 104px` on `[id]`. Smooth scrolling is disabled under reduced motion.
- `body` sets `overflow-x: hidden` as a final safety net; layouts are still verified for zero
  horizontal overflow at 320–1920px.
- Sticky header: 80px at rest, 68px after scrolling (verified in QA).
- Floating WhatsApp button: 52×52px, `fixed` bottom/right `max(1rem, env(safe-area-inset-*))`,
  `z-40`, hidden in print.

---

## 5. Component Catalogue

All components required by the brief exist. File paths are relative to `src/`.

### 5.1 UI primitives (`components/ui/`)

| Component | Purpose / behaviour |
| --- | --- |
| `Container.tsx` | Centred horizontal wrapper (`default` / `wide` / `narrow`). |
| `Section.tsx` | Semantic section with tone, spacing preset and inner container. |
| `SectionHeading.tsx` | Shared eyebrow + `h2` + description composition. |
| `Eyebrow.tsx` | Sentence-case section label using `.type-eyebrow`. |
| `Button.tsx` | Link or button with variants `primary` (purple), `dark`, `outline`, `inverse`, `inverse-outline`, `ghost`; sizes `sm`/`md` (`min-h-11`, 44px) and `lg` (`min-h-[3rem]`, 48px). External links open a new tab with `noopener noreferrer`; buttons show disabled state. |
| `TextLink.tsx` | Inline/standalone text link with animated arrow (3px translate on hover, 200ms `ease-smooth`). |
| `IconButton.tsx` | Square icon-only control (`h-11 w-11` default) with required `label` for `aria-label`. |
| `Badge.tsx` | Pill label with `brand`/`neutral`/tones for categories and statuses. |
| `Metric.tsx` | Value + label + description stat unit used by stats and case-study results. |
| `Accordion.tsx` | Disclosure list. Each trigger is a real `<button>` with `aria-expanded`, `aria-controls`, `id`; panels use `role="region"`, `aria-labelledby`, `hidden`. Single-open by default, optional `allowMultiple`, first item optionally open via `defaultOpen`, light and dark tones. Panels remain in the DOM. |
| `AccessibleDialog.tsx` | Portal modal (`role="dialog"`, `aria-modal="true"`, `aria-label`). Traps Tab/Shift+Tab, closes on Escape or backdrop press, locks body scroll, moves focus to `[data-autofocus]` (close button) or the panel, and restores focus to the opener on close. Uses refs so re-renders with inline `onClose` do not re-run the effect. |
| `ProductGallery.tsx` | Screenshot gallery: large framed preview, thumbnail switcher (`aria-pressed`), and an `AccessibleDialog` lightbox with Previous/Next toolbar buttons and ArrowLeft/ArrowRight keys. Images keep intrinsic aspect ratio, are never stretched or cropped; thumbnails are `alt=""` because their buttons are labelled. |
| `BrowserFrame.tsx` | Minimal browser chrome wrapper for web screenshots (address label only, no fake browser UI). |
| `DeviceFrame.tsx` | Phone frame wrapper for mobile screenshots. |
| `ProductPreview.tsx` | Renders the gallery (first image priority) or a `SolutionIllustration` placeholder when no screenshots exist. |
| `ProductSelector.tsx` | Manual ARIA tab switcher (hero and showcase). `role="tablist"` with `role="tab"`, `aria-selected`, `aria-controls`, roving focus; ArrowLeft/ArrowRight/Home/End keyboard support; first product server-rendered so it works without JavaScript. No auto-rotation. |
| `ScrollReveal.tsx` | Adds `.reveal` for the CSS scroll-driven reveal; renders children visible when unsupported or reduced motion is on. |
| `WhatsAppIcon.tsx` | Recognisable WhatsApp glyph (inline SVG, decorative alongside labels). |

### 5.2 Global chrome (`components/`)

| Component | Purpose / behaviour |
| --- | --- |
| `Header.tsx` | Sticky header (`sticky top-0 z-50`), 80px → 68px scrolled state, logo, primary nav (Services, Case Studies, About, Contact), Products dropdown (`aria-expanded`, `aria-controls`, Escape closes, 10 product links plus "View all products"), active `aria-current="page"`, "Start a Project" CTA, mobile menu trigger. |
| `MobileNavigation.tsx` | Drawer built on `AccessibleDialog` (label “Navigation menu”), full link set, product links, contact details, focus trap and restoration. |
| `WhatsAppButton.tsx` | Floating 52px WhatsApp button linked to `wa.me/2349067914511` with pre-filled default message; no pulses, badges or fake notifications; respects safe-area insets. |
| `FinalCTA.tsx` | Dark closing call-to-action with primary "Start a Project ↗" and "Chat on WhatsApp" buttons plus a contextual case-studies link. |
| `Footer.tsx` | Dark footer: logo, description, Products/Services/Case Studies/About/Contact link groups, careers link, verified contact channels (email, phone, WhatsApp), legal links (privacy, terms), dynamic copyright year, location line and back-to-top link. No placeholder or unverified social links (`socials: []`). |

### 5.3 Homepage sections (`components/sections/`)

Rendered by `src/app/page.tsx` in this order:

1. `Hero.tsx` — product-led two-column hero: eyebrow “Product engineering & technology studio”,
   headline “Software that moves your business forward.” (`forward.` highlighted in brand
   colour), primary “Start a Project ↗”, secondary “Explore Our Work →”, and a `ProductSelector`
   with EduThoramOS, Manna Bible, Scale Wealth, Nissie Shelters and D-Wealth CRM.
2. `StatsSection.tsx` — "Selected clients and products" + `ClientLogoStrip` (typographic
   client names only, no recreated third-party logos), followed by the six open-layout impact
   metrics with `statsNote` caveat.
3. `ProductShowcase.tsx` (`components/ProductShowcase.tsx` + `ShowcaseParts.tsx`) — “Explore our
   products” with a second `ProductSelector`; per-product category, positioning, problem,
   outcome, benefits, metrics, screenshot/illustration, verified live demo URL, product detail
   URL and case study link. CTAs: “Try the live demo ↗” / “View product details →”.
4. `ServicesBento.tsx` — illustrated service bento using `ServiceCard` +
   `ServiceIllustration`, with contextual links such as “Explore business systems →”.
5. `FeaturedCaseStudies.tsx` — editorial cards via `CaseStudyCard`.
6. `ProcessSection.tsx` + `ProcessTimeline.tsx` — dark five-stage process: what happens, what you
   receive, and the uncertainty it reduces.
7. `PackagesSection.tsx` + `PackageCard.tsx` — three packages, no invented prices, timeline and
   deliverables, aligned inquiry CTAs, expandable full deliverable list, shared terms note.
8. `WhyThoram.tsx` — editorial differentiators (ownership, transparent scope, custom software,
   business-first thinking, communication, post-launch support).
9. `TestimonialsSection.tsx` + `Testimonial.tsx` — only quotes already attributed in case
   studies, each linked to its case study. No standalone invented testimonials.
10. `FAQSection.tsx` — `Accordion` using approved answers from `site.ts`.
11. `FinalCTA.tsx` — dark closing CTA (inside shared chrome flow; homepage ends with it before
    the footer).

### 5.4 Product, service and case-study components

| Component | Purpose |
| --- | --- |
| `ProductCard.tsx` | Catalogue card with whole-card stretched link (heading link stretched via `after:absolute after:inset-0`), visual preview, category, summary and up to three benefits; 4px hover lift. |
| `ShowcaseParts.tsx` | Shared showcase pieces (benefit list, metrics, context panels). |
| `ServiceCard.tsx` | Illustrated service summary card for the bento and listings. |
| `illustrations/ServiceIllustration.tsx` | Five bespoke inline SVG illustrations (business systems, customer platforms, mobile products, automation & AI, strategy & architecture). Client component; gradient/dot pattern IDs generated with `useId()` to avoid duplicate DOM IDs. |
| `illustrations/SolutionIllustration.tsx` | Seven inline SVG illustrations for solution-catalogue products that have no screenshots. Client component with `useId()`-scoped pattern IDs. |
| `CaseStudyCard.tsx` | Editorial case-study card with configurable heading level (`h2`/`h3`) to keep heading order valid in filtered results; whole-card stretched link. |
| `CaseStudiesExplorer.tsx` | Client filter bar for `/case-studies` using `?category=` URL state (`all`, `education`, `real-estate`, `web`, `mobile`). Buttons expose `aria-pressed`; selection updates the URL and supports browser back/forward; invalid categories fall back to “All work”; live region (`role="status"`) announces result counts; empty state included. |
| `PackageCard.tsx` | Package summary with timeline, ideal-for, benefit, first two deliverables and a native `<details>` disclosure to reveal all deliverables. |
| `ProcessTimeline.tsx` | Ordered process stages. |
| `Testimonial.tsx` | Figure block-quote with attribution and case-study link. |
| `ClientLogoStrip.tsx` | Typographic client/product strip with 44px links to case studies. |
| `contact/ContactForm.tsx` | The single enquiry form implementation (see §5.5). |
| `contact/ProjectEnquiryForm.tsx` | Thin re-export wrapper kept for the requested component name. |

### 5.5 Enquiry form (`components/contact/ContactForm.tsx`)

- Fields: Full name*, Work email*, Phone or WhatsApp (optional), Organisation (optional),
  What do you need help with?* (select), Budget range (optional), Ideal timeline (optional),
  Project brief* (textarea). Labels are persistent and visible above every control.
- Input types and autocomplete: `text` / `email` / `tel` with `inputMode` where relevant and
  `autoComplete` values `name`, `email`, `tel`, `organization`.
- Context from the query string: `?package=`, `?product=` or `?service=` (resolved in that
  order). It preselects “What do you need help with?”, shows a visible context banner, and
  prefixes the saved message/source with the package, product or service name. Unknown values
  are ignored.
- Validation: on submit and on blur, with inline messages linked through
  `aria-describedby`, `aria-invalid="true"` on invalid fields, an error summary focused on
  failure, and focus moved to the first invalid field. Email format, optional phone digit
  count and minimum brief length are checked client-side.
- Submission: `submitLeadAndDispatch` → `createCRMLead` (writes to local CRM cache and attempts
  a Supabase `crm_leads` insert) → `checkLeadSynced` read-only check. Duplicate submits are
  blocked with a ref + `aria-busy`. Three honest outcomes:
  - **received** — saved locally and confirmed in Supabase; shows reference, next steps and
    optional WhatsApp/email handoff.
  - **unconfirmed** — saved locally only; states delivery is not confirmed and offers
    pre-filled WhatsApp and email fallbacks.
  - **failed** — nothing saved; shows an error summary and keeps entered content for retry.
- Privacy note and link to `/privacy` appear beside the submit button. 16px input text,
  48px min-height controls, full keyboard operation.
- Note: no real enquiries were sent during QA; the network was blocked to exercise the
  unconfirmed path.

---

## 6. Motion

| Behaviour | Specification |
| --- | --- |
| Shared easing | `ease-smooth` = `cubic-bezier(0.22, 1, 0.36, 1)` |
| Hover/focus transitions | Background, border, colour, transform at 150–300ms |
| Arrow nudge | 3px translate on hover, 200ms (icons inside buttons/text links) |
| Card hover | Maximum 4px lift (`hover:-translate-y-1`) plus border/shadow change on product cards; case-study/service cards use colour/border emphasis |
| WhatsApp button | 2px lift + darker green on hover, 200ms |
| Scroll reveal | `.reveal` uses `animation-timeline: view()` with a 16px rise and 0.55s ease, wrapped in `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Content is fully visible without JavaScript, in unsupported browsers, and under reduced motion. |
| Reduced motion | `globals.css` collapses animation/transition durations to 0.01ms, stops iterations, and forces `scroll-behavior: auto` |
| Dialogs | Fade/scale-free simple opacity presentation; focus management as described above |
| Excluded | Auto-rotating content, marquees, parallax, scroll hijacking, typewriter effects, custom cursors, pulsing badges |

---

## 7. Accessibility Patterns

- **Landmarks:** `<header>`, `<main id="main-content">`, `<footer>`, labelled `<nav>` regions,
  skip link (`a[href="#main-content"]`) as the first focusable element.
- **Headings:** one `<h1>` per page, sequential `h2`/`h3` hierarchy verified across all audited
  routes; cards accept a heading-level prop where context changes (filtered case-study grid,
  product/service cards).
- **Focus:** global `:focus-visible` 2px brand purple outline with 3px offset; dark surfaces use
  `#c9b8ff`; controls remove default outlines only when a custom ring/outline is supplied.
- **Targets:** Buttons and icon buttons are at least 44px tall; navigation, footer, breadcrumb
  and card links use `min-h-11` or stretched card links; inline links inside sentences rely on
  the WCAG 2.2 SC 2.5.8 inline exception.
- **Tabs and filters:** `ProductSelector` implements the ARIA tabs pattern with manual
  activation and arrow-key movement; filters are toggle buttons with `aria-pressed` and live
  result counts.
- **Dialogs:** focus trap, Escape, backdrop click, scroll lock, focus restoration.
- **Accordion:** native buttons with `aria-expanded`/`aria-controls`; panels remain available to
  assistive tech and search engines.
- **Images:** every content image has descriptive `alt`; decorative thumbnails/logos inside
  labelled controls use `alt=""`.
- **Forms:** labels, autocomplete, validation semantics, error summary and status regions with
  `aria-live`.
- **Motion:** reduced-motion support as above.
- **No-JS:** hero product panel, links, filters, FAQ content and form markup are server-rendered
  or present in HTML; interactive enhancements are progressive.

---

## 8. Content and Data Architecture

All customer-facing copy is sourced from typed modules so pages cannot drift apart:

| Module | Responsibility |
| --- | --- |
| `src/data/site.ts` | Company details, navigation, packages, stats, process, differentiators, general FAQ (10), `whatsappHref`, `mailtoHref` |
| `src/data/products.ts` | 10 products (`live` ×3, `solution` ×7), images, benefits, capabilities, steps, FAQs, `getProduct` |
| `src/data/showcase.ts` | Five product/client showcase items derived from products or defined from case studies (`nissie-shelters`, `dwealth-crm`) |
| `src/data/services.ts` | 5 canonical services plus legacy aliases, deliverables, benefits, tech, FAQs, case-study mappings, `resolveService`, `getAllServiceRouteIds` |
| `src/data/caseStudies.ts` | 5 case studies, category labels, related-case-study helpers |
| `src/data/articles.ts` | Three legacy insight articles, preserved verbatim |

Structured data is emitted only where accurate: `Organization` + `WebSite` on the homepage,
`BreadcrumbList` on detail pages (plus article metadata where present), and page metadata via
the App Router `metadata` API. Canonical URLs are emitted on all indexable pages.

---

## 9. Contributor Guidelines

- **Do** use semantic tokens (`bg-surface`, `text-content-secondary`, `border-line`,
  `text-brand`) instead of raw hex values on customer-facing pages.
- **Do** keep interactive targets at least 44px high and preserve visible focus styles.
- **Do** add new content to the data modules first, then render it.
- **Do** keep headings sequential when adding or reordering sections.
- **Do not** introduce new client components unless interactivity requires it; most sections
  are server components.
- **Do not** use `<img>` without `width`, `height`, meaningful `alt` (or empty `alt` inside
  labelled controls) and `loading="lazy"` below the fold. Static export requires
  `images.unoptimized: true`, so ESLint's `@next/next/no-img-element` reports 10 expected
  warnings.
- **Do not** enable auto-rotating carousels or animate content in ways that contradict the
  reduced-motion and no-JS guarantees.
- **Do not** edit admin, portal, auth logic or unrelated supporting pages when updating the
  customer site.
