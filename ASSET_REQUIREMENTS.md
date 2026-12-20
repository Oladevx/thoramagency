# Asset requirements and screenshot audit

**Project:** Thoram Group website redesign
**Last updated:** 20 December 2026
**Scope:** images, logos, social cards and screenshot hygiene. Copy, claims and legal review live in `CONTENT_AUDIT.md`; visual rules live in `DESIGN_SYSTEM.md`.

---

## 1. Current inventory

### Brand marks (preserved, not redrawn)

| File | Use |
| --- | --- |
| `public/logo.png`, `public/logo-transparent.png`, `public/logo-badge.png`, `public/logo-original.png`, `public/logo.svg` | Existing logo variants; header, footer, badges |
| `public/icon.png` | App icon and current Open Graph / Twitter fallback (512 × 512) |
| `public/icon-192.png`, `public/apple-touch-icon.png`, `public/favicon.ico` | PWA / touch / browser icons |

The logo was not redesigned. All variants were already in the repository and remain in use.

### Product and case-study screenshots

Twelve files in `public/case-studies/`:

| File | Dimensions | Used by |
| --- | --- | --- |
| `eduthoram-dashboard.png` | 1024 × 454 | EduThoramOS product + case study |
| `eduthoram-guide.png` | 1024 × 454 | EduThoramOS product + case study |
| `eduthoram-timetable.png` | 1024 × 454 | EduThoramOS product + case study |
| `eduthoram-transport.png` | 1024 × 454 | EduThoramOS product + case study |
| `scalewealth-dashboard.png` | 1024 × 469 | Scale Wealth product + case study |
| `scalewealth-sourcing.png` | 1024 × 464 | Scale Wealth product + case study |
| `dwealth-dashboard.png` | 1024 × 444 | D-Wealth case study + homepage showcase |
| `dwealth-analytics.png` | 1024 × 460 | D-Wealth case study + homepage showcase |
| `manna-home.png` | 1024 × 466 | Manna Bible product + case study |
| `manna-reader.png` | 1024 × 467 | Manna Bible product + case study |
| `manna-community.png` | 1024 × 466 | Manna Bible product + case study |
| `manna-reflections.png` | 1024 × 466 | Manna Bible product + case study |

**Galleries:** EduThoramOS 5 images, Scale Wealth 2, Manna Bible 4, Vibe Coding Codex 3, D-Wealth 2. Nissie Ideal Shelters has no screenshots and uses a code-drawn `lead-routing` illustration.

Four clean captures from live public product sites were added in `public/products/` on 19 December 2026:

| File | Dimensions | Used by |
| --- | --- | --- |
| `eduthoram-website.png` | 1440 × 674 | EduThoramOS landing-page hero (`eduthoramos.web.app`); product gallery, case-study primary image, OG image |
| `vibecoding-home.png` | 1440 × 718 | Vibe Coding Codex homepage hero (`vibecodingcodex.com`); product, showcase and OG image |
| `vibecoding-grading.png` | 1440 × 836 | Vibe Coding Codex live AI mission grading engine section |
| `vibecoding-missions.png` | 1440 × 700 | Vibe Coding Codex flagship missions section |

**Branded social card supplied.** `public/brand/og-card.png` (1200 × 630, about 225 KB) composed from the existing logo mark, clean captures of Vibe Coding Codex and EduThoramOS, Geist typography and the brand palette. It is the default Open Graph and Twitter image on indexable pages; product and case-study pages use their own screenshot where available.

**No client logo image files exist.** `ClientLogoStrip` therefore sets the five client names as typographic wordmarks and links each to its case study. No marks were recreated.

**Seven products have no screenshots** and use code-drawn illustrations: CareFlow Suite, DirectStay Engine, Growth OS, AI Sales Engine, Conversion Lab, Brand Visibility and Automation Studio. Vibe Coding Codex, added as the eleventh product, has three clean live-site captures.

### Service visuals (20 December 2026)

Service cards on the homepage, the Services page and each service detail page hero now show **real screenshots** inside browser chrome instead of generic vector illustrations. The visuals reuse existing inventory files; no new image files were added. Every frame is labelled with the product name and every figure carries a caption naming it as client work or a live product.

| Service | Visual now used | Source |
| --- | --- | --- |
| Business systems | `eduthoram-dashboard.png` | Real client work — EduThoramOS school operations dashboard |
| Customer platforms & SaaS | `vibecoding-home.png` | Live product — Vibe Coding Codex SaaS homepage |
| Mobile products | `manna-home.png` | Real client work — Manna Bible mobile app home screen |
| AI & automation | `vibecoding-grading.png` | Live product — Vibe Coding Codex AI grading engine |
| Strategy & architecture | Code-drawn `strategy-architecture` illustration | **Still an illustration** — no genuine diagram or roadmap deliverable exists in the repo yet |

The homepage bento shows visuals only on the two large cards (Business systems and Customer platforms & SaaS); the other three services are text-only cards there and show their visuals on `/services` and their detail pages.

---

## 2. Screenshot audit and remediation (19 December 2026)

Every supplied screenshot was reviewed at full size and at 3–4× zoom on the areas most likely to contain personal data. The table records what was found and what was changed. No image was stretched; all changes are crops, fills or localised redactions, and the intrinsic dimensions in the data files were updated to match.

| File | Issues found | Action taken | Final size |
| --- | --- | --- | --- |
| `eduthoram-dashboard.png` | Chrome tab strip, address bar, Windows taskbar; Chrome “Save password?” bubble over the app header; account name in header and sidebar | Cropped 64 px top / 58 px bottom; password bubble filled with the header colour; header and sidebar names redacted | 1024 × 454 |
| `eduthoram-guide.png` | Chrome + taskbar; sidebar account name | Cropped; sidebar name redacted | 1024 × 454 |
| `eduthoram-timetable.png` | Chrome + taskbar; sidebar account name | Cropped; sidebar name redacted | 1024 × 454 |
| `eduthoram-transport.png` | Chrome + taskbar; sidebar account name | Cropped; sidebar name redacted | 1024 × 454 |
| `dwealth-dashboard.png` | Chrome top bar; account display name (including trailing digits); profile avatar | Cropped 45 px top; name area cleared; avatar removed | 1024 × 444 |
| `dwealth-analytics.png` | Chrome top bar; profile avatar | Cropped 45 px top; avatar removed | 1024 × 460 |
| `scalewealth-dashboard.png` | Personal greeting name; sidebar account name | Both redacted; the greeting’s waving-hand emoji is retained | 1024 × 469 |
| `scalewealth-sourcing.png` | No personal data found | Unchanged | 1024 × 464 |
| `scalewealth-pipeline.png` | **Not a pipeline.** The file is a second capture of the Lead Sourcing screen, so using it as “deal pipeline” would misrepresent the product and duplicate the sourcing image | Removed from the Scale Wealth product and case-study galleries; archived as `asset-originals/case-studies/unused-scalewealth-pipeline.png`; a genuine pipeline capture is requested below | — |
| `manna-home.png` | Personal greeting name; profile photo of a person | Greeting cleared; avatar replaced with a neutral circle | 1024 × 466 |
| `manna-community.png` | Post author’s name, handle, location and profile photo; second avatar/notification badge in the top bar | Author block cleared; neutral avatar; top-right notification badge removed | 1024 × 466 |
| `manna-reader.png` | No personal data found | Unchanged | 1024 × 467 |
| `manna-reflections.png` | No private data. Contains a public sermon title and the name of a public figure (Bishop David Oyedepo) as user-entered content | Unchanged; flagged for owner preference below | 1024 × 466 |

**Alt text:** every image has descriptive alt text naming the product and screen; no “screenshot of…” filler, no personal names and no keyword stuffing.

**Originals:** the unredacted sources are preserved in `asset-originals/case-studies/` (outside `public/`, therefore not deployed). That folder contains personal data and must not be published or committed publicly. See `asset-originals/README.md`.

**Not changed:** the visible UI copy inside the screenshots (for example “No school buses registered yet” on the transport screen). It is genuine empty-state copy, not fabricated data.

**Live-site captures (19 December 2026):** `public/products/eduthoram-website.png` and the three `vibecoding-*.png` files were captured with headless Chrome at 1440 px wide. They show public marketing pages only (no logged-in accounts were opened), have no browser tabs, address bar, OS taskbar, notifications or personal data, and are cropped to the relevant section. Sample figures inside those public pages (for example “₦85,000.00 payment received” and “96%” on the EduThoramOS landing hero) are the product sites' own illustrative marketing content; they are flagged in `CONTENT_AUDIT.md` §3.

---

## 3. Required assets before launch

### P0 — confirm or supply

1. **Owner sign-off on the redacted screenshots.** Confirm that the five clients have consented to their product interfaces and names appearing publicly, and that the redactions are acceptable. If consent cannot be confirmed, replace the screenshots with demo accounts or remove them.
2. **Scale Wealth pipeline screenshot.** Supply a genuine pipeline/board capture, or keep the two-image gallery (dashboard + sourcing) and accept that the pipeline screen is not shown. Do not re-use the sourcing capture under a pipeline caption.
3. **Scale Wealth demo URL.** The product is marked `live` but has no `demoUrl` in `src/data/products.ts`. Confirm the public demo address (or confirm that none should be linked). The case study already links the live product only where verified.

### P1 — needed for a complete launch

4. **Client logo files.** EduThoram Schools Network, Scale Wealth Estate, Manna Bible Project, D-Wealth Global and Nissie Ideal Shelters. Prefer SVG or transparent PNG, at least 240 px wide, supplied with permission and a preferred clear-space rule. Add to `public/logos/` and a `logo` field in `ClientLogoStrip`; keep the text fallback.
5. **Nissie Ideal Shelters assets and decision.** No screenshots exist. Either supply 2–3 clean captures (lead routing, property listings, enquiry flow) or confirm the illustration-only treatment. Decide whether Nissie needs a `/products/...` detail page; today it has a showcase entry and a case study.
6. **D-Wealth CRM product page decision.** The CRM has a verified demo (`https://dgncrm.com`) and a case study, but no product detail route. Either add a product entry (name, positioning, features, demo, case study) or confirm that the case study is the only destination.
7. **Screenshots for the seven solution products.** CareFlow Suite, DirectStay Engine, Growth OS, AI Sales Engine, Conversion Lab, Brand Visibility and Automation Studio currently use illustrations. Supply real UI captures or confirm that illustrations are the intended long-term treatment.
8. **Social card — supplied.** `public/brand/og-card.png` (1200 × 630) is wired into metadata. Optional follow-up: per-product or per-case-study 1200 × 630 cards if the owner wants more tailored link previews.
9. **Strategy & architecture service visual.** The only service still showing the code-drawn illustration (on `/services` and `/services/strategy-architecture`, captioned “Illustrative workflow…”). Supply a sanitised sample deliverable — an architecture diagram, data model or phased roadmap with client details removed — or confirm the illustration is the intended long-term treatment.
10. **Confirm service-visual pairings.** The service cards reuse EduThoramOS, Manna Bible and Vibe Coding Codex screenshots to represent Business systems, Customer platforms & SaaS, Mobile products and AI & automation. Confirm the owner is happy with those product-to-service pairings (in particular Vibe Coding Codex appearing under Customer platforms & SaaS and AI & automation).

### P2 — quality and maintenance

11. **Case-study constraints and design decisions.** The detail template supports both, but no verified copy exists for any of the five studies, so the sections are omitted. Supply factual constraints (budget, timeline, compliance, legacy systems) and 2–3 real design/engineering decisions per study. Recorded in `CONTENT_AUDIT.md`.
12. **Richer galleries.** Two to four additional clean screens per case study would make the portfolio more convincing. Use demo data, not live customer records.
13. **Manna reflections content preference.** The screen shows a public sermon title and a public figure’s name. This is not private data, but the owner may prefer a neutral sample reflection for a marketing site.
14. **Image compression.** Existing files total roughly 1.5 MB in `public/case-studies/` (largest `manna-community.png` at roughly 435 KB) plus about 1.1 MB in `public/products/` (including the 225 KB social card). Convert to WebP or AVIF at quality ~80 (target under 150 KB each), keep the PNG originals in `asset-originals/`, and update the paths. The site uses `images.unoptimized` under static export, so there is no automatic Next.js optimisation.
15. **Unused legacy files.** `public/next.svg`, `vercel.svg`, `file.svg`, `globe.svg` and `window.svg` are not referenced by the redesign. Confirm and remove them at deployment. Keep all logo variants.
16. **Icon refresh.** Confirm `favicon.ico`, `icon-192.png` and `apple-touch-icon.png` are exported from the current logo; replace only if the existing marks are out of date.

---

## 4. Technical requirements for new images

- **Naming:** `public/case-studies/<product>-<screen>.png`, lowercase and hyphenated.
- **Capture width:** 1280–1440 px, exported at 1024 px wide; keep the native aspect ratio. Never stretch or squash.
- **Chrome-free:** no browser tabs, address bars, bookmarks, OS taskbars, notifications, password prompts, developer tools or personal browser profiles.
- **No personal data:** no real customer names, phone numbers, emails, faces or account identifiers. Use demo accounts and fictional records. Redact where unavoidable.
- **Alt text:** describe the screen and the task it supports, for example “EduThoramOS timetable builder with class periods and subject assignment”.
- **Data dimensions:** update `width` and `height` in `src/data/products.ts`, `src/data/caseStudies.ts` and `src/data/showcase.ts` whenever an image changes.
- **Loading:** below-fold gallery images already use `loading="lazy"` and `decoding="async"`; keep that behaviour.
- **Empty states:** a genuine empty state is acceptable, but a populated demo state is stronger for marketing. Never invent metrics or records to fill a screen.

---

## 5. Status summary

| Asset | Needed for | Owner | Priority | Status |
| --- | --- | --- | --- | --- |
| Screenshot consent + redaction sign-off | All product/case-study pages | Thoram Group | P0 | Awaiting confirmation |
| Scale Wealth pipeline capture | Scale Wealth gallery | Thoram Group | P0 | Missing (old file was a duplicate) |
| Scale Wealth demo URL | Product page CTA | Thoram Group | P0 | Missing |
| Client logos (5) | Homepage client strip, case studies | Thoram Group / clients | P1 | Missing (text fallback in use) |
| Nissie screenshots + product-page decision | Nissie case study / showcase | Thoram Group | P1 | Missing |
| D-Wealth product page decision | Products listing | Thoram Group | P1 | Missing |
| Seven product screenshots | Product pages | Thoram Group | P1 | Missing (illustrations in use) |
| Branded 1200 × 630 social card | Link previews | Development | P1 | **Supplied** — `public/brand/og-card.png` |
| Vibe Coding Codex screenshots + product page | Product page, showcase, listing | Owner / Development | P1 | **Supplied** (19 Dec 2026) — 3 live-site captures |
| EduThoramOS live landing-page capture | Product gallery, case study, OG image | Owner / Development | P2 | **Supplied** (19 Dec 2026) — `public/products/eduthoram-website.png` |
| Service visuals (4 of 5 services) | Homepage service cards, Services page, service detail heroes | Development | P1 | **Supplied** (20 Dec 2026) — real EduThoramOS, Vibe Coding Codex and Manna Bible screenshots |
| Strategy & architecture service visual | `/services`, `/services/strategy-architecture` | Thoram Group | P1 | Missing (labelled illustration in use) |
| Constraints + design decisions | Case-study detail pages | Thoram Group | P2 | Missing (sections omitted) |
| WebP/AVIF derivatives | Performance | Development | P2 | Not started |
| Legacy SVG cleanup | Deployment hygiene | Development | P2 | Pending confirmation |
