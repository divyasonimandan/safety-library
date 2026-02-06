# TemplateHub — Portfolio Conversion Plan

> Repurpose the SafetyCulture safety-library into a general-purpose **TemplateHub** portfolio project that demonstrates i18n, SSG, Pagefind search, content collections, RTL support, and polished UI/UX.

### Current Status

- ✅ English translation rebranded with new keys (`about`, `footer`, `theme`, `icon` in feature cards, extra `library` keys)
- ✅ Old template content removed (7 markdown files across 6 locale folders)
- ✅ Old cover images removed (`retail-store.jpg`, `commercial-kitchen.jpg`)
- ✅ Spanish, Arabic, and all regional translation files rebranded with new keys (`about`, `footer`, `theme`, `icon`)
- ✅ Code files (`Layout.astro`, slug page) cleaned of SafetyCulture URLs/scripts

---

## Phase 1: Rebrand & Remove SafetyCulture References

- [x] **1.1** Update `src/locales/en/translation.json` — new hero text, feature cards, nav labels, footer, about section keys
- [x] **1.2** Update `src/locales/es/translation.json` — Spanish rebrand (add `about`, `footer`, `theme`, `icon` fields, remove safety references)
- [x] **1.3** Update `src/locales/ar/translation.json` — Arabic rebrand (same new keys)
- [x] **1.4** Update `src/locales/en-in/translation.json` — India regional rebrand
- [x] **1.5** Update `src/locales/es-mx/translation.json` — Mexico regional rebrand
- [x] **1.6** Update `src/locales/ar-ae/translation.json` — UAE regional rebrand
- [x] **1.7** Remove Google Search Console `<meta>` verification tag from `Layout.astro`
- [x] **1.8** Remove Plausible analytics script (domain `safety-library.vercel.app`) from `Layout.astro`
- [x] **1.9** Remove hardcoded `app.safetyculture.com/signup` URL from `src/pages/[lang]/library/[...slug].astro`
- [x] **1.10** Remove Plausible event tracking script from template detail page

## Phase 2: Create New Content (10 Templates, 5 Categories)

Categories: **Productivity**, **Business Ops**, **Events**, **Engineering**, **Personal**

All old templates have been deleted. Creating fresh content from scratch.

- [x] **2.1** `en/meeting-agenda.md` — Weekly meeting agenda template (Productivity, ⭐ featured)
- [x] **2.2** `en/project-kickoff-checklist.md` — Project kickoff checklist (Productivity)
- [x] **2.3** `en/employee-onboarding.md` — New hire onboarding checklist (Business Ops, ⭐ featured)
- [x] **2.4** `en/inventory-audit.md` — Inventory audit template (Business Ops)
- [x] **2.5** `en/event-planning-checklist.md` — Event planning checklist (Events, ⭐ featured)
- [x] **2.6** `en/venue-setup-guide.md` — Venue setup guide (Events)
- [x] **2.7** `en/pull-request-template.md` — PR review template (Engineering)
- [x] **2.8** `en/incident-postmortem.md` — Incident postmortem template (Engineering, ⭐ featured)
- [x] **2.9** `en/travel-packing-list.md` — Travel packing checklist (Personal)
- [x] **2.10** `en/moving-checklist.md` — Moving day checklist (Personal)
- [x] **2.11** Add 3 Spanish translations (`es/meeting-agenda`, `es/employee-onboarding`, `es/event-planning-checklist`) to demonstrate i18n fallback
- [x] **2.12** Add 2 Arabic translations (`ar/meeting-agenda`, `ar/employee-onboarding`) to demonstrate RTL content
- [x] **2.13** Generate SVG cover images for each category in `public/assets/` (simple gradient/geometric designs, no external dependencies)

## Phase 3: UI/UX Upgrades

### Global Styles & Theme

- [ ] **3.1** Rewrite `src/styles/global.css` — CSS custom properties design system, remove `body { padding: 2rem }`, add dark mode via `prefers-color-scheme` + toggle class
- [ ] **3.2** Add dark/light mode toggle component (`src/components/ThemeToggle.astro`)

### Layout & Navigation

- [ ] **3.3** Update `Layout.astro` — remove SC meta/scripts, add OG meta tags, proper footer with portfolio links, theme toggle in header, "About" nav link
- [ ] **3.4** Use max-width container utility in layout instead of per-component

### Components

- [ ] **3.5** Redesign `Hero.astro` — gradient background, improved typography
- [ ] **3.6** Redesign `Features.astro` — use `icon` emoji from translation JSON, card hover effects
- [ ] **3.7** Redesign `Search.astro` — better visual integration
- [ ] **3.8** Redesign `TemplateCard.astro` — category badge, author line, fallback gradient if cover image missing, hover animation
- [ ] **3.9** Upgrade `LanguagePicker.astro` — styled custom dropdown instead of native `<select>`

## Phase 4: New Features

### Category Filtering

- [ ] **4.1** Update `src/pages/[lang]/library/index.astro` — extract unique categories, render filter pills, client-side JS to toggle cards by `data-category`

### Enriched Template Detail Page

- [ ] **4.2** Add breadcrumb navigation (Home → Library → Template Name)
- [ ] **4.3** Add metadata sidebar (author, category badge, locale indicator)
- [ ] **4.4** Add auto-generated table of contents from markdown headings
- [ ] **4.5** Add "Related Templates" section (same category, max 3)
- [ ] **4.6** Replace "Use Template" CTA with "Copy to Clipboard" (copies markdown source)

### About / Case Study Page

- [ ] **4.7** Create `src/pages/[lang]/about.astro` — self-documenting architecture page with i18n fallback diagram, Pagefind explanation, tech stack overview

### Error Page

- [ ] **4.8** Create `src/pages/404.astro` — custom 404 with link back to home

## Phase 5: Polish & Deploy

- [ ] **5.1** Update `README.md` — rebrand to TemplateHub, update feature list, add architecture overview, live demo link placeholder
- [ ] **5.2** Update `package.json` name field to `template-hub`
- [ ] **5.3** Run `npm run build` and verify all pages generate correctly
- [ ] **5.4** Test language switching, category filtering, dark mode, Pagefind search, RTL layout
- [ ] **5.5** Deploy to Vercel/Netlify and add live URL to README

---

## Architecture Highlights to Preserve (Portfolio Talking Points)

1. **3-tier locale fallback** — `es-mx` → `es` → `en` for both UI strings and markdown content
2. **Custom `createT()` factory** — lightweight i18next replacement (~50 lines)
3. **Zod-validated content collections** — type-safe markdown frontmatter
4. **Pagefind integration** — zero-JS static search index generated at build time
5. **RTL support** — `dir="rtl"` propagated through layout, Arabic content
6. **Progressive enhancement** — language picker works with/without `showPicker()` API
7. **Minimal dependencies** — only 5 packages total, everything else hand-rolled
