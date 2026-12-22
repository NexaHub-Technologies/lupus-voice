# The Lupus Voice — Design System

> **Giving Lupus a Voice. Creating Understanding.**  
> A minimal, empathetic, photosensitivity-friendly design system for **The Lupus Voice**, founded by **Enekole** (diagnosed with lupus in 2024).

This document defines the canonical brand rationale, CSS custom property tokens, typographic scale, component specifications, imagery guidelines, and accessibility/motion standards implemented in:

- [`src/styles/tokens.css`](./src/styles/tokens.css) — exact design tokens (`@layer tokens`)
- [`src/styles/base.css`](./src/styles/base.css) — cascade layers, reset, base rules, layouts, core components, and safe motion
- [`design-system.html`](./design-system.html) — standalone visual specimen page (no JavaScript required)

---

## 1. Brand Foundation & Lupus Symbolism

Every color, typeface, surface, and motif serves people living with an invisible autoimmune illness — including those navigating fatigue, brain fog, and light sensitivity (photosensitivity).

| Element | Symbolism & Design Purpose |
| :--- | :--- |
| **Deep Purple Ribbon** | The global awareness ribbon color for lupus, representing **dignity, strength, courage, and solidarity** for people living with a largely invisible chronic condition. Used intentionally for primary inks, CTAs, dark vision cards, and the footer. |
| **Lavender & Soft Lilac** | Represents **empathy, calm, hope, and welcome**. Soft lavender surfaces also temper visual glare compared with stark monochrome layouts, easing eye strain for readers experiencing photosensitivity or fatigue. |
| **White & Whisper Lavender** | Communicates **clarity, honesty, and gentle openness** — bringing an often misunderstood condition into calm, trustworthy light. `#FAF7FE` serves as the default page canvas rather than harsh pure white. |
| **Butterfly Motif** | A delicate, continuous-line editorial vector nodding to the characteristic malar ("butterfly") rash associated with lupus, paired with transformation and resilience. Sweeping lower lines subtly evoke the loop of an awareness ribbon. Never cartoonish clip-art. |
| **Key Awareness Dates** | **World Lupus Day** is observed annually on **May 10**, during **Lupus Awareness Month (May)**. Keep seasonal badges calm and dignified. |

---

## 2. Color System & Verified WCAG Contrast Ratios

All tokens are defined inside `@layer tokens` on `:root` in `src/styles/tokens.css`. Contrast ratios below were calculated directly against the WCAG 2.1 relative luminance formula (`sRGB` threshold `0.04045`).

### Deep Purple (Primary Brand)

| Token | Hex | Role | Verified Contrast Ratios |
| :--- | :--- | :--- | :--- |
| `--color-plum-950` | `#1E102F` | Primary ink on light surfaces | **17.94:1** on `#FFFFFF` (AAA) · **16.92:1** on `#FAF7FE` (AAA) · **15.56:1** on `#F3ECFC` (AAA) |
| `--color-plum-900` | `#2D1647` | Footer & dark Vision card surface | **15.94:1** with `#FFFFFF` (AAA) · **13.83:1** with `#F3ECFC` (AAA) · **11.54:1** with `#E3D6F5` (AAA) |
| `--color-plum-800` | `#44206B` | Primary CTA fill & strong brand accent | **12.61:1** with `#FFFFFF` (AAA) · **9.13:1** on `#E3D6F5` (AAA) |
| `--color-plum-700` | `#5B2C8E` | Primary CTA hover, `accent-color`, active borders, links | **9.56:1** with `#FFFFFF` (AAA) · **9.02:1** on `#FAF7FE` (AAA) · **8.30:1** on `#F3ECFC` (AAA) |
| `--color-plum-600` | `#7442AB` | Active tab indicator, subtle accent, eyebrow dot | **6.75:1** on `#FFFFFF` (AA+) · **6.37:1** on `#FAF7FE` (AA+) · **5.86:1** on `#F3ECFC` (AA+) |

### Lavender (Empathy & Soft Surfaces)

| Token | Hex | Role | Verified Contrast Ratios |
| :--- | :--- | :--- | :--- |
| `--color-lavender-400` | `#A480CF` | Decorative borders & accents on `#2D1647` | **4.99:1** on `#2D1647` (AA / 1.4.11 pass) |
| `--color-lavender-300` | `#C7B1E6` | Soft accent text & eyebrows on `#2D1647` | **8.24:1** on `#2D1647` (AAA) |
| `--color-lavender-200` | `#E3D6F5` | Soft badge/pill fills, dividers, dark focus ring | **11.54:1** on `#2D1647` (AAA) · **12.99:1** with `#1E102F` (AAA) |
| `--color-lavender-100` | `#F3ECFC` | Alternating calm section surface, tinted cards | **15.56:1** with `#1E102F` (AAA) · **8.03:1** with `#4E425F` (AAA) |
| `--color-lavender-50` | `#FAF7FE` | Whisper-lavender page canvas | **16.92:1** with `#1E102F` (AAA) · **8.73:1** with `#4E425F` (AAA) |

### White & Calm Neutrals

| Token | Hex | Role | Verified Contrast Ratios |
| :--- | :--- | :--- | :--- |
| `--color-white` | `#FFFFFF` | Elevated cards, white sections, inverted button fills | Base light surface |
| `--color-ink-secondary` | `#4E425F` | Secondary body copy, section leads | **9.26:1** on `#FFFFFF` (AAA) · **8.73:1** on `#FAF7FE` (AAA) · **8.03:1** on `#F3ECFC` (AAA) |
| `--color-ink-subtle` | `#685B7B` | Helper hints, captions, metadata | **6.23:1** on `#FFFFFF` (AA+) · **5.87:1** on `#FAF7FE` (AA+) · **5.40:1** on `#F3ECFC` (AA+) |
| `--color-border-subtle` | `#DDD2EC` | Soft card/section hairlines (decorative only) | 1.45:1 on `#FFFFFF` — never rely on this alone for control boundaries |
| `--color-border-control` | `#7D6D94` | Form input & secondary button borders | **4.68:1** on `#FFFFFF` · **4.41:1** on `#FAF7FE` · **4.06:1** on `#F3ECFC` (all exceed WCAG 1.4.11 3:1) |

### Semantic Feedback & Focus

| Token | Hex | Role | Verified Contrast Ratios |
| :--- | :--- | :--- | :--- |
| `--color-error` | `#B42348` | Validation error text, icon & border | **6.41:1** on `#FFFFFF` · **5.86:1** on `#FDF2F5` · **6.05:1** on `#FAF7FE` |
| `--color-error-bg` | `#FDF2F5` | Soft blush background for error notices | Paired with `--color-error` + warning icon |
| `--color-success` | `#1E6B4B` | Confirmation text, icon & border | **6.44:1** on `#FFFFFF` · **5.99:1** on `#EFF9F4` · **6.07:1** on `#FAF7FE` |
| `--color-success-bg` | `#EFF9F4` | Soft mint background for confirmation notices | Paired with `--color-success` + check icon |
| `--color-focus-ring` | `#5B2C8E` | Focus indicator on light surfaces | **9.56:1** on `#FFFFFF` · **9.02:1** on `#FAF7FE` · **8.30:1** on `#F3ECFC` |
| `--color-focus-ring-dark` | `#E3D6F5` | Focus indicator on `[data-surface="dark"]` | **11.54:1** on `#2D1647` · **12.99:1** on `#1E102F` |

### High Contrast, Forced Colors & Color-Mix Rule

- **`@media (prefers-contrast: more)`**: Deepens inks (`--color-plum-950: #12081F`, `--color-ink-secondary: #2D1647`, `--color-ink-subtle: #44206B`), strengthens borders (`--color-border-subtle: #7D6D94`, `--color-border-control: #2D1647`), deepens focus rings, and removes soft drop shadows in favor of clear borders.
- **`@media (forced-colors: active)`**: Maps tokens to CSS system color keywords (`Canvas`, `CanvasText`, `ButtonText`, `Highlight`, `LinkText`) and ensures buttons, cards, eyebrows, section dividers, and focus rings remain clearly bordered without relying on shadows or translucent backgrounds.
- **No `color-mix(in oklch, ...)` with neutrals**: Due to **Chromium bug 565837690**, low-chroma neutral colors (`chroma < 0.02`) have powerless hue resolving to `0deg` (magenta-red) in `oklch`, producing unintended pink tints. Always use predefined tokens first, or `color-mix(in oklab, ...)` if mixing dynamically.

---

## 3. Typography

### Font Pairing Rationale

- **Display — `Fraunces`** (`'Fraunces', Georgia, 'Times New Roman', serif`): An optical-size variable soft serif with quiet warmth, editorial grace, and gentle curves. It evokes memoir, dignity, and human storytelling rather than sterile clinical sterility.
- **Body & UI — `Plus Jakarta Sans`** (`'Plus Jakarta Sans', system-ui, -apple-system, sans-serif`): A clean, open-aperture humanist sans-serif with generous x-height that minimizes reading fatigue on long-form health awareness passages and remains crisp on mobile screens.

### Type & Leading Scale

All sizes use `rem` or fluid `clamp()` expressions where `max <= 2.5 × min` so browser zoom safely scales text to 200% (WCAG 1.4.4). All line heights are unitless so user text-spacing overrides scale cleanly (WCAG 1.4.12).

| Token | Value | Line-Height Token | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `--text-display` | `clamp(2.5rem, 5.2vw, 4.15rem)` (max/min = 1.66) | `--leading-display: 1.08` | `--tracking-display: -0.025em` | Hero `<h1>` |
| `--text-h2` | `clamp(1.85rem, 3.5vw, 2.75rem)` (max/min = 1.49) | `--leading-h2: 1.16` | `--tracking-h2: -0.02em` | Section `<h2>` headings |
| `--text-h3` | `clamp(1.2rem, 1.8vw, 1.42rem)` (max/min = 1.18) | `--leading-h3: 1.3` | `--tracking-h3: -0.01em` | Card titles, sub-headings |
| `--text-lead` | `clamp(1.0625rem, 1.35vw, 1.2rem)` (max/min = 1.13) | `--leading-lead: 1.68` | `normal` | Hero subcopy & `.section-lead` |
| `--text-body` | `1.0625rem` (17px) | `--leading-body: 1.7` | `normal` | Default reading copy |
| `--text-sm` | `0.9375rem` (15px) | `1.55` | `normal` | Buttons, nav links, compact UI |
| `--text-xs` | `0.8125rem` (13px) | `1.3` | `--tracking-eyebrow: 0.08em` | Eyebrows, badges, helper captions |

### Typographic Rules

- Apply `text-wrap: balance` to headings (`h1`–`h6`) and `text-wrap: pretty` to prose (`p`, `blockquote`, `li`). Never apply either on `*`.
- Cap long-form prose line length around `60–68ch` (`max-inline-size: 62ch` on `.section-lead`).
- Never use `px` for font sizes, never use `text-align: justify`, and never set fixed `height` / `block-size` on text containers (use `min-block-size` where minimum touch height is needed).
- Form inputs inherit `font: inherit` and maintain `font-size: max(1rem, 1em)` to prevent mobile iOS auto-zoom.

---

## 4. Spacing, Layout, Radii, Elevation & Z-Index

### Cascade Layer Order

Declared at the top of both `src/styles/tokens.css` and `src/styles/base.css`:

```css
@layer reset, tokens, base, layout, components, sections, motion;
```

Always place section-specific overrides inside `@layer sections { ... }` so they predictably outrank shared components without specificity hacks or `!important`.

### Spacing Scale

| Token | Value | Notes |
| :--- | :--- | :--- |
| `--space-1` – `--space-11` | `0.25rem` → `2.75rem` (4px increments) | Tight UI gaps, button padding, form field spacing |
| `--space-12` | `clamp(2.5rem, 3.6vw, 3rem)` | Large card spacing, sub-section breaks |
| `--space-14` | `clamp(2.75rem, 4.4vw, 3.5rem)` | Grid gaps across desktop columns |
| `--space-16` | `clamp(3rem, 5.2vw, 4rem)` | Major group separators |
| `--space-20` | `clamp(3.5rem, 6.5vw, 5rem)` | Hero padding / feature breathing room |
| `--space-24` | `clamp(4.25rem, 8vw, 6rem)` | Generous editorial pauses |
| `--section-py` | `clamp(4.25rem, 8vw, 7rem)` | Default vertical padding on `.section` |

### Containers

- `--container-max: 72rem` — primary content grid
- `--container-narrow: 46rem` — focused reading, story forms, FAQs
- `--container-gutter: clamp(1.25rem, 4vw, 2.5rem)` — fluid horizontal edge padding

### Radii

- `--radius-sm: 0.5rem` (inputs, compact pills)
- `--radius-md: 0.875rem` (alerts, nested panels)
- `--radius-lg: 1.25rem` (`.card` surfaces)
- `--radius-xl: 1.75rem` (featured editorial frames, dark vision card)
- `--radius-pill: 9999px` (`.btn`, `.eyebrow`, skip link)

### Elevation (Plum-Tinted Shadows)

All shadows use low-opacity `#2D1647` (`rgb(45 22 71 / ...)`) instead of cold gray or pure black:

- `--shadow-xs`: `0 1px 2px rgb(45 22 71 / 0.05)`
- `--shadow-sm`: `0 4px 14px rgb(45 22 71 / 0.06), 0 1px 3px rgb(45 22 71 / 0.04)`
- `--shadow-md`: `0 12px 32px rgb(45 22 71 / 0.09), 0 3px 10px rgb(45 22 71 / 0.05)`
- `--shadow-lg`: `0 24px 56px rgb(45 22 71 / 0.13), 0 6px 18px rgb(45 22 71 / 0.06)`

### Z-Index Scale

`--z-base: 0` · `--z-raised: 10` · `--z-sticky: 40` · `--z-header: 100` · `--z-popover: 200` · `--z-overlay: 300` · `--z-skip: 400`

---

## 5. Iconography & Butterfly-Ribbon Emblem Rules

- **Signature Emblem**: Continuous-line SVG combining symmetric butterfly wings (malar-rash emblem) with gracefully crossed lower curves evoking the purple lupus awareness ribbon loop.
- **Stroke Style**: Delicate monoline (`stroke-linecap: round`, `stroke-linejoin: round`, `fill: none`), `stroke-width: 1.5–2px` at display size (scaled cleanly to `1.8px` at lockup size). Inner wing veins may use subtle lower stroke weight/opacity (`0.4–0.55`).
- **Color**: `currentColor` or `--color-plum-700` on light surfaces; `--color-lavender-300` / `--color-lavender-200` on `--color-plum-900`.
- **UI Icons**: Minimal outline icons (`18px–20px` inside buttons/alerts, `stroke-width: 1.75px`). Avoid heavy solid emoji as status symbols.
- **Accessibility**:
  - Purely decorative marks or icons paired with visible text: `aria-hidden="true"`.
  - Standalone meaningful emblem: `role="img"` paired with a nested `<title>` (or `aria-label`).

---

## 6. Imagery & Photography Guidelines

- **Authentic Founder Photography Only**: Never generate, stock-source, or display an AI-generated or placeholder human photograph purporting to depict Enekole. `FounderSection` displays Enekole's authentic portrait (`public/images/founder-enekole.jpg`, framed at portrait `4:5` with `object-top`), paired with the quiet lavender card and continuous-line butterfly emblem.
- **Visual Tone**: Fine-art, calm, natural editorial imagery — soft lavender botanicals, translucent linen, gentle diffused morning light, delicate butterfly macro silhouettes, and warm muted shadows. Avoid harsh flash lighting, sterile hospital stock scenes, or overly saturated neon purple.
- **Technical Standards**:
  - Always set intrinsic `width`/`height` or `aspect-ratio` to prevent layout shift (CLS).
  - Always include descriptive `alt` text on informative images and `alt=""` on purely decorative visuals.
  - Ensure any text overlaid on imagery sits over a solid scrim or verified gradient guaranteeing ≥4.5:1 contrast.

---

## 7. Component Specifications

### Buttons (`.btn`)

- Minimum height: `48px` (`52px` on `@media (pointer: coarse)`). `.btn--lg`: `54px` (`56px` coarse).
- Variants:
  - `.btn--primary`: `--color-plum-800` fill, `#FFFFFF` text (hover `--color-plum-700`, active `--color-plum-900`).
  - `.btn--secondary`: `#FFFFFF` fill, `1.5px solid var(--color-border-control)`, `--color-plum-900` text (hover `--color-lavender-100`).
  - `.btn--ghost`: transparent fill, `--color-plum-800` text (light surfaces) or `--color-lavender-200` (dark surfaces).
  - `.btn--white`: `#FFFFFF` fill, `--color-plum-900` text for dark plum banners/cards.
- Never disable a form's submit button solely to block validation — allow submission and route focus to the first invalid control or summary.

### Eyebrows (`.eyebrow`)

- Soft pill label using `--color-lavender-200` fill and `--color-plum-800` uppercase tracked text (**9.13:1**).
- Optional `.eyebrow--dot` renders a subtle `--color-plum-600` indicator dot.
- Automatically adapts inside `.section--dark` / `[data-surface="dark"]` using translucent lavender fill and `--color-lavender-200` text.

### Cards (`.card`)

- `.card`: White surface, `1px solid var(--color-border-subtle)`, `--radius-lg`, `--shadow-sm`.
- `.card--tinted`: `--color-lavender-100` surface, `--color-lavender-200` border, flat (`box-shadow: none`).
- `.card--dark`: `--color-plum-900` surface, `#FFFFFF` headings, soft lavender border (`rgb(164 128 207 / 0.36)`), `--shadow-md`. Pair with `data-surface="dark"` so links and `:focus-visible` automatically flip to `--color-focus-ring-dark`.

### Tabs (e.g., Learning / Pathways Views)

- Use `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, and `aria-labelledby`.
- Active tab indicator uses `--color-plum-600` (`6.75:1` on white) plus bold weight and subtle fill so selection is never conveyed by color alone.
- Support roving `tabindex`, `ArrowLeft`/`ArrowRight` (and `Home`/`End`) keyboard navigation.

### Disclosures / FAQs

- For standard collapsible answers, prefer native `<details>` + `<summary>` with clear open/closed icon rotation (respecting `prefers-reduced-motion`).
- **Accessibility rule**: Never nest heading elements (`<h2>`–`<h4>`) inside `<summary>` (some browsers strip heading semantics). If a heading must toggle a panel, wrap `<button aria-expanded aria-controls>` inside the heading element.

### Accessible Forms

- Explicitly link every `<label for="id">` with its control's `id`. Place `<label>` above text inputs/textareas and inline *after* checkboxes/radios.
- Place persistent helper hints (linked via `aria-describedby`) *above* inputs so browser autofill popovers do not cover them while typing.
- Borders use `--color-border-control` (`#7D6D94`, ≥4.06:1 across all light surfaces).
- Checkboxes/radios inherit `accent-color: var(--color-plum-700)`. Provide a progressive `@supports not (accent-color: #5B2C8E)` fallback wrapped around `.visually-hidden` inputs where full older-browser brand parity is needed.
- Validation timing: clear errors on `input`, validate on `blur` (if edited) and `submit`, and apply `:user-invalid` (never bare `:invalid` alone) so untouched required fields never greet users with red borders.
- **Never communicate errors or success with color alone**: always pair `--color-error` / `--color-success` with an inline SVG icon and plain, empathetic message text (`aria-invalid="true"` + `aria-describedby` pointing to the error message, announced via `aria-live="polite"` or focus routing).

### Popover Navigation (Mobile Menu)

- Use the native HTML Popover API (`popover="auto"`, `popovertarget`), backed by `@oddbird/popover-polyfill` already in `package.json`.
- Target open states with forgiving parsing in a single rule:

  ```css
  [popover]:where(:popover-open, .\:popover-open) {
    /* open styles */
  }
  ```

- Animate discreet entry/exit with `transition-behavior: allow-discrete`, `@starting-style`, and `overlay` inside `@media (prefers-reduced-motion: no-preference)`.

### Progressive Disclosure & Attention-Cycle Pattern

To honor visitors' attention spans and energy (especially patients living with lupus fatigue), lengthy content is collapsed by default behind native `<details>` / `<summary>` disclosures while keeping primary intros and direct contact actions immediately visible:

- **Shared component**: `.disclosure` (`src/styles/components/disclosure.css`) with `--feature`, `--prominent`, `--inline`, and `--subtle` variants. Never nest heading elements (`<h1>`–`<h6>`) inside `<summary>`.
- **Intrinsic sizing & reduced motion**: Animates `::details-content` with `interpolate-size: allow-keywords` and separate `transition-behavior: allow-discrete` only inside `@media (prefers-reduced-motion: no-preference)`. Older browsers open/close instantaneously without losing access.
- **No double state announcements**: Trailing visual state pills (`Expand`/`Collapse`, `Open Form`/`Hide Form`, `Read more`/`Show less`) carry `aria-hidden="true"` so screen readers announce only the native expanded/collapsed state.
- **Single-tap auto-expansion**: Primary pathway anchors, header navigation, URL hashes, and quick-jump topic pills expand `[data-auto-open-disclosure]` panels automatically via `src/components/disclosure.ts`.
- **Scroll-hiding compact header**: `.site-header` hides gently while scrolling down via `@container scroll-state(...)` (with a passive scroll listener fallback), staying visible at the top, whenever `:focus-within`, or while the mobile navigation drawer is open.

### React + Tailwind CSS v4 + shadcn/ui Component Stack

The landing page (`index.html` → `src/main.tsx` → `src/App.tsx`) uses official **shadcn/ui** components (`new-york` style, configured in `components.json`, generated under `src/components/ui/*` on top of Radix UI primitives, `lucide-react`, and Sonner toasts) styled with Tailwind CSS v4 (`src/index.css`) mapped directly to the exact Lupus Awareness hex tokens above (zero default zinc/neutral override colors, zero `color-mix(in oklch)` calls). The standalone zero-JS token reference sheet (`design-system.html`) continues to consume `src/styles/tokens.css` and `src/styles/base.css`.

---

## 8. Accessibility, Photosensitivity & Motion Rules

1. **Photosensitivity-First Calm**: No rapid flashing (strictly below WCAG 2.3.1 3-flashes-per-second ceiling), no harsh stark neon accents, soft `--color-lavender-50` page ground, generous line spacing, and balanced whitespace.
2. **Focus & Keyboard Safety**: Global `:focus-visible` uses a `3px` outline with `3px` offset (`--color-focus-ring` on light, `--color-focus-ring-dark` on dark, `Highlight` in Forced Colors). Skip link (`.skip-link`) jumps straight to `<main>`/`#top`.
3. **Screen-Reader Hiding**: Use `.visually-hidden:where(:not(:focus-within, :active))` with the canonical `clip-path: inset(50%)` recipe — never `display: none` for labels or skip links.
4. **Target Sizes**: Interactive buttons enforce `48px` minimum height (`52px` on coarse pointers), exceeding WCAG 2.5.8 (24×24px).
5. **Safe Scroll-Driven Motion (`.reveal`)**:
   - Default state outside `@supports` MUST remain `opacity: 1; translate: none;` so content is never invisible in unsupported browsers or reduced-motion sessions.
   - Progressive enhancement runs strictly inside BOTH `@media (prefers-reduced-motion: no-preference)` AND `@supports ((animation-timeline: view()) and (animation-range: entry))`.
   - Declare `animation-timeline: view();` and `animation-range: entry 0% entry 35%;` **after** the `animation` shorthand.
   - Animate only compositor-friendly properties (`opacity`, `translate`/`transform`).
   - Do **not** put `.reveal` on above-the-fold hero content.
   - Keep non-motion transitions (`color`, `background-color`, `border-color`) gently active even under reduced motion.
   - `scroll-behavior: smooth` is gated inside `@media (prefers-reduced-motion: no-preference)`.
   - Never apply global `animation-duration: 0.01ms`.
6. **Anchor Offsets**: `section[id], [id="pathways"], [id="top"]` use `scroll-margin-block-start: 5.5rem` so sticky headers never obscure linked headings.
