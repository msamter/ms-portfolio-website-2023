# Project Guardrails (`AGENTS.md`)

This file documents the technical stack, design tokens, accessibility requirements, and embed/external-link rules for Micah Samter's UX portfolio. Agents working in this repository must follow these conventions unless the user explicitly asks to change them.

---

## 1. Tech Stack & Architecture

- **Core stack:** React 19, TypeScript (strict mode), React Router DOM 7 (`BrowserRouter`), and Vite 8 (`@vitejs/plugin-react`).
- **Styling:**
  - Single self-contained stylesheet at `src/styles/portfolio.css` (imported in `src/main.tsx`), using CSS custom properties, CSS Grid, and Flexbox for all page layouts, responsive navigation collapse, utilities, and buttons (`.btn`, `.btn-dark`, `.btn-outline-secondary`).
  - **Do not** introduce Bootstrap CDN, Tailwind CSS, CSS-in-JS libraries, or competing component frameworks unless explicitly requested.
- **Data & Content:**
  - Portfolio content, skills, case studies, `SITE_EMAIL`, and `SOCIAL_LINKS` live in `src/data/portfolioData.ts`; shared route titles and descriptions live in `src/data/routeMeta.ts`. Keep data centralized there instead of duplicating copy, metadata, or email addresses across pages.
  - Static assets live in `public/` (`/images/...`, `/assets/aistudio/...`) and are referenced with root-relative paths.
- **Routing, SEO & Static Deployment:**
  - Clean SPA routes are defined in `src/App.tsx`: `/`, `/work`, `/about`, `/contact`, `/casestudy1`, `/casestudy2`, `/casestudy3`, and `*` (`NotFoundPage`).
  - Legacy `.html` routes (`/index.html`, `/home`, `/home.html`, `/work.html`, `/about.html`, `/contact.html`, `/casestudy1.html`, `/casestudy2.html`, `/casestudy3.html`) must remain redirected via `<Navigate ... replace />` in `src/App.tsx`.
  - Every page wraps its content in `src/components/Layout.tsx`, which updates `document.title`, `<meta name="description">`, `og:title`, and `og:description` on navigation.
  - `vite.config.ts` (`spaStaticRoutesPlugin`) imports `STATIC_ROUTES` from `src/data/routeMeta.ts` and generates static entry HTML files at build time (`dist/<route>/index.html`, `dist/<route>.html`, and `dist/404.html`). SPA fallbacks are also configured in `vercel.json` and `public/_redirects`.
  - When adding or renaming a route, update `src/data/routeMeta.ts`, `src/App.tsx`, `public/sitemap.xml`, and `src/components/Navbar.tsx` (if top-level) together.
- **TypeScript & Build Commands:**
  - `tsconfig.json` enforces `strict`, `noUnusedLocals`, `noUnusedParameters`, and `noFallthroughCasesInSwitch`.
  - `npm run lint` (`tsc --noEmit`) — must pass with zero errors.
  - `npm run build` (`vite build`) — must succeed cleanly.
  - `npm run dev` / `npm run preview` — runs Vite on `0.0.0.0:3000` (`hmr: false` in `vite.config.ts`).
- **Scroll Progress (`src/components/ScrollProgressBar.tsx`):**
  - Rendered on case study pages via `Layout`'s `topElement`. Uses native `window.addEventListener` (`passive: true`), `ResizeObserver`, and `requestAnimationFrame` with zero third-party script dependencies.

---

## 2. Color & Typography Tokens

All design tokens are defined in `:root` at the top of `src/styles/portfolio.css`. Always consume `var(--...)` tokens instead of hardcoding hex values or font stacks.

### Color Tokens

| Token | Hex | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#ffffff` | Page canvas, header, footer, inner media frames, form inputs |
| `--bg-subtle` | `#f2f2f2` | Surface cards (`.skill-card`, `.work-row`, `.work-card`, `.case-block`, `.iteration-card`, `.contact-card`, `.prototype-embed-frame`, `.tools-list li`), icon hover fill |
| `--border-hairline` | `#e0e0e0` | Header/footer borders, section dividers, card borders, media frames, social links |
| `--border-strong` | `#cccccc` | Form input/textarea borders, social link hover border |
| `--text-primary` | `#171717` | Headings, base body text, form labels, active nav links, tool chips, focused input borders |
| `--text-secondary` | `#404040` | Prose paragraphs, card descriptions, default nav links, footer email link |
| `--text-muted` | `#666666` | Eyebrows/metadata (`.about-meta`, `.work-kicker`), section subtitles, `.back-link`, footer copyright |
| `--accent` | `#666666` | Numeric indices (`.skill-index`), focus outlines (`focus-visible`) |
| `--accent-hover` | `#171717` | Link hover emphasis (e.g., footer links) |

**Additional intentional styling colors:**
- `#000000` — `.scroll-progress-bar` fill and active primary nav underline (`::after`).
- `rgba(0, 0, 0, 0.08)` — `.scroll-progress` track.
- Buttons: `.btn-dark` (`#343a40` bg / `#ffffff` text) for primary CTAs and `.btn-outline-secondary` (`#6c757d` text/border) for secondary navigation actions.
- `.form-status`: confirmation text uses `#166534` (**6.37:1** on `--bg-subtle` `#f2f2f2` / **7.13:1** on `--bg-canvas` `#ffffff`).
- `.form-error`: validation alert text uses `#b91c1c` (**5.78:1** on `--bg-subtle` `#f2f2f2` / **6.47:1** on `--bg-canvas` `#ffffff`).

**Visual Restraint Rule:** Maintain the clean monochrome editorial palette (white canvas, subtle neutral cards, dark CTAs). Do not add bright accent colors, gradients, or drop shadows unless explicitly requested.

### Typography Tokens

Fonts are loaded from Google Fonts in `index.html` (`preconnect` to `https://fonts.googleapis.com` and `https://fonts.gstatic.com`):

| Token | Font Stack | Loaded Weights | Usage |
| --- | --- | --- | --- |
| `--font-display` | `"Outfit", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | `600` | Display and section headings (`h1`, `h2`, `h3`) |
| `--font-body` | `"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | `400`, `500`, `600` | Body copy, navigation, metadata, buttons, form controls |

**Typographic & Layout Conventions:**
- Base font size is `16px` (`line-height: 1.65`; long-form prose uses `1.7`–`1.72`).
- Display headings use `font-weight: 600`, tight negative letter-spacing (`-0.015em` to `-0.025em`), fluid sizing with `clamp(...)`, and `text-wrap: balance` on main page `<h1>` elements.
- Preserve readable line lengths: `.home-lead` (`max-width: 60ch`), `.about-prose` (`max-width: 64ch`), `.case-section-prose` (`max-width: 72ch`).
- Use `font-variant-numeric: tabular-nums` on numbered indices (`.skill-index`).
- Do not reference font weights or families not loaded in `index.html`.
- Standard container width is `1080px` (`padding: 0 24px`). Standard border radii are `8px` (inputs/controls), `10px` (inner media/chips), and `12px`–`16px` (cards/hero frames).
- Preserve responsive breakpoints at `960px` (tablet grids), `767.98px` (mobile navbar collapse), and `720px` (mobile single-column layouts).

---

## 3. Contrast & Accessibility Expectations

This portfolio highlights accessibility as a core UX value. All changes must meet **WCAG 2.1 Level AA** at minimum.

### Color Contrast
- **Normal text (< 18pt / < 14pt bold):** minimum **4.5:1** contrast against its actual rendered background (`--bg-canvas` `#ffffff` or `--bg-subtle` `#f2f2f2`).
- **Large text (≥ 18pt or ≥ 14pt bold) & non-text UI indicators (focus rings, interactive icons):** minimum **3:1**.
- **Verified token contrast ratios:**
  - `--text-primary` (`#171717`): **17.93:1** on `#ffffff` / **16.01:1** on `#f2f2f2`
  - `--text-secondary` (`#404040`): **10.37:1** on `#ffffff` / **9.26:1** on `#f2f2f2`
  - `--text-muted` & `--accent` (`#666666`): **5.74:1** on `#ffffff` / **5.13:1** on `#f2f2f2`
  - `.btn-dark` (`#ffffff` on `#343a40`): **11.51:1**
  - `.btn-outline-secondary` (`#6c757d` on `#ffffff`): **4.69:1**
  - `.form-status` (`#166534`): **7.13:1** on `#ffffff` / **6.37:1** on `#f2f2f2`
  - `.form-error` (`#b91c1c`): **6.47:1** on `#ffffff` / **5.78:1** on `#f2f2f2`
- **Guardrails:**
  - Never lighten muted text or focus outlines past `#666666` (lighter grays fail 4.5:1 on `--bg-subtle` `#f2f2f2`).
  - For status/feedback messages rendered inside `--bg-subtle` cards (such as `.contact-card`), verify ≥ 4.5:1 against `#f2f2f2` (use `#166534` or darker for green status text on `#f2f2f2`).

### Landmarks, Headings & Semantics
- Maintain a single `<header>`, `<main id="main-content" tabIndex={-1} className="page-main">`, and `<footer>`, preceded by a keyboard-accessible `.skip-link` (`href="#main-content"`), via `src/components/Layout.tsx`.
- Every page must have **exactly one `<h1>`** and a logical, non-skipping heading hierarchy (`h1` → `h2` → `h3`).
- Label major `<section>` landmarks with `aria-labelledby` (pointing to their heading `id`) or `aria-label`; use `<div>` for non-landmark layout wrappers.
- Label distinct `<nav>` regions uniquely (`aria-label="Primary Navigation"`, `aria-label="Case Study Navigation"`).
- Keep `aria-current="page"` strictly on the exact active route in `Navbar.tsx` (parent routes like `Work` keep `.active` / `.is-active` styling on `/casestudy*` without claiming `aria-current="page"`).
- Do not add `role="button"` to navigation `<Link>` elements styled with `.btn` classes; preserve native link semantics.

### Keyboard, Focus & Screen Readers
- Preserve visible focus indicators (`a:focus-visible, button:focus-visible` with `2px solid var(--accent)` and `outline-offset: 3px`; `.navbar-toggler:focus` ring; `.form-field input:focus` / `textarea:focus` 2px accent outline + primary border). Never remove `outline` without providing a ≥ 3:1 contrast replacement.
- Collapsible navigation must expose `aria-controls` and `aria-expanded`, close on `Escape` (returning focus to `.navbar-toggler`), close on outside pointer click, close on route change, and reset when expanding above `768px`.
- Icon-only controls and brand links must include descriptive `aria-label` text. Decorative icons, logos inside labeled links, and visual separators (`&middot;`, `&larr;`, `&rarr;`) must use `aria-hidden="true"` (and `alt=""` on decorative `<img>`).
- Form inputs must have explicit `<label htmlFor="...">` associations, proper `type`/`required` attributes, and `autoComplete` tokens where applicable (`name`, `email`). Form submission feedback must use `role="status"` and `aria-live="polite"`.
- Progress indicators must expose `role="progressbar"`, `aria-label`, `aria-valuemin={0}`, `aria-valuemax={100}`, and a live `aria-valuenow`.

### Images & Reduced Motion
- Meaningful images require descriptive `alt` text (preserve photo attributions such as the Wikimedia Commons CC BY-SA 4.0 credit on `/images/hero.jpg`).
- Always specify explicit `width`, `height`, and `decoding="async"` on `<img>` tags to avoid layout shifts (CLS). Use `fetchPriority="high"` for primary above-the-fold images and `loading="lazy"` for below-the-fold images.
- Preserve the `@media (prefers-reduced-motion: reduce)` rule in `src/styles/portfolio.css`. Do not introduce animations or JS smooth-scrolling that ignore reduced-motion preferences.

---

## 4. Iframe & Embed Rules

Case study pages (`src/pages/CaseStudyPage.tsx`) embed interactive Figma prototypes defined in `src/data/portfolioData.ts`.

- **Allowed origins:** Only embed trusted HTTPS Figma Embed Kit 2.0 prototype URLs (`https://embed.figma.com/proto/{file_key}/...?...&embed-host=share`). Do not use legacy Embed Kit 1.0 (`www.figma.com/embed?url=...`) URLs or add third-party widgets, ad frames, or tracking iframes.
- **Required `<iframe>` attributes:**
  - `title`: non-empty, descriptive title (e.g., `study.prototypeIframeTitle`) for assistive technologies.
  - `loading="lazy"`: defer loading below-the-fold embeds to protect initial load performance.
  - `allow="fullscreen"` and `allowFullScreen`: allow full-screen prototype inspection.
  - `referrerPolicy="strict-origin-when-cross-origin"`: preserve clean origin handling without leaking query strings.
  - `key={study.id}`: ensure React cleanly remounts the iframe when navigating directly between case studies.
- **Responsive framing:**
  - Always wrap embeds in `.prototype-embed-frame` (`width: 100%`, `background-color: var(--bg-subtle)`, `border: 1px solid var(--border-hairline)`, `border-radius: 14px`, `overflow: hidden`).
  - Keep `iframe` fluid at `width: 100%; border: 0; display: block;` (`height: 560px` on desktop, `height: 420px` at `<= 720px`). Never use fixed pixel widths that trigger horizontal scrolling.
- **Accessible context & fallback:** Always precede an embedded prototype with a section heading and concise description (`study.prototypeDescription`), and provide a direct external fallback link (`study.prototypeDirectUrl`) with `target="_blank"`, `rel="noopener noreferrer"`, and an accessible new-tab `aria-label` in case a visitor's browser blocks embedded content.

---

## 5. External Links, `mailto:`, & Third-Party Assets

- **Internal links:** Always use React Router `<Link to="...">` for internal routes so SPA navigation, `ScrollToTop`, and `Layout` metadata updates run reliably. Never use `<a href="...">` for internal pages.
- **External links (`http://` / `https://`):**
  - Must open safely in a new tab with both `target="_blank"` and `rel="noopener noreferrer"`.
  - Must announce new-tab behavior to screen readers via `aria-label` (matching `SOCIAL_LINKS`, e.g., `"Visit Micah Samter on LinkedIn (opens in a new tab)"`) or visible/sr-only text.
- **`mailto:` links & Contact Form:**
  - Always source the email address from `SITE_EMAIL` in `src/data/portfolioData.ts`.
  - Do **not** set `target="_blank"` or `rel="noopener noreferrer"` on `mailto:` links (`external: false` in `SOCIAL_LINKS`).
  - Include an explicit `aria-label` (e.g., `Email Micah Samter at ${SITE_EMAIL}`).
  - The portfolio has no backend server; `ContactPage.tsx` intentionally builds a `mailto:` URL using `encodeURIComponent` and updates the `#form-status` live region. Do not add third-party form services or secrets without explicit request.
- **External CDN resources (`index.html`):**
  - Keep third-party requests minimal (Google Fonts stylesheet only — no external CSS/JS framework CDNs).
  - Always include `crossorigin="anonymous"` on any external `<link>` tags (and `defer` if any external `<script>` is ever explicitly requested).
  - Do not add third-party analytics, pixels, or tracking scripts without explicit user approval.

---

## 6. Workflow & Narrow Task Scoping

- **One concrete pass at a time:** Scope each task to a single feature, audit, or bug fix (for example, responsive layout checks, mobile menu behavior, contrast fixes, or performance cleanup). Avoid bundling unrelated refactors, copy rewrites, or styling tweaks into the same pass.
- **Keep diffs minimal and focused:** Modify only the files needed for the requested task. If adjacent issues are discovered during a pass, note them briefly as candidate follow-up passes rather than editing them unasked.
- **Review the diff after every pass:** Inspect `git status` and `git diff` before concluding to confirm every change is intentional, scoped to the request, and free of accidental edits.
- **Verify build output after every pass:** Run `npm run lint` and `npm run build` and inspect the output (including any warnings and generated static routes) before handing back control.

---

## 7. Verification Checklist Before Finishing Changes

1. Review `git status` and `git diff` to confirm all changes stay within the requested single-task scope.
2. Run `npm run lint` (`tsc --noEmit`) and verify zero TypeScript errors.
3. Run `npm run build` (`vite build`) and review the bundle and static route build output for errors or unexpected warnings.
4. If routes changed, confirm `src/data/routeMeta.ts`, `src/App.tsx`, `public/sitemap.xml`, and `src/components/Navbar.tsx` stay in sync.
5. Confirm new CSS uses `:root` tokens and maintains WCAG 2.1 AA contrast on both `#ffffff` and `#f2f2f2`.
6. Confirm all external links have `target="_blank"`, `rel="noopener noreferrer"`, and accessible new-tab labels, and all iframes have `title`, `loading="lazy"`, and responsive `.prototype-embed-frame` wrappers.
