# ggwebservice Design System

> Version 1.3 · Palette **B "Croissance"** · Font **Poppins** · **Mobile-first** · **70% decorative / 30% functional**
> Stack assumed: React + Vite + Tailwind CSS v4 (the tokens are plain CSS variables, so they also work without Tailwind).
> Language: **French first** (`<html lang="fr">`).
> Path: `docs/DESIGN_SYSTEM.md`.

This file is the single source of truth for how ggwebservice looks and behaves. If code and this file disagree, fix one of them in the same pull request.

---

## 1. Principles

1. **Mobile first.** Design and code for a 360 px wide phone first, then enhance with `min-width` breakpoints. Never write `max-width` media queries for layout.
2. **Decorative on the surface, functional underneath.** Marketing pages are visually rich (see §4), but every control, form and piece of text stays plain, readable and accessible. Decoration never carries meaning.
3. **Light on data.** Decoration is built from CSS and inline SVG, not photos or video. Budget: **≤ 30 KB of decorative SVG/CSS per page**, no decorative raster images, fonts self-hosted.
4. **Trust before flair.** We sell visibility and results to business owners. Clear prices, real contact details and honest claims beat any effect.
5. **Accessible by default.** WCAG 2.2 AA minimum: contrast, focus, keyboard, reduced motion, touch targets of at least 44 × 44 px.

### The 70/30 rule (and how to change it)

"70% decorative" is measured as **visual expression**, not content:

| Surface | Decorative | Functional |
|---|---|---|
| Marketing (home, services, about, landing pages) | **~70%** — backgrounds, shapes, gradients, patterns, illustration, motion | **~30%** — text, buttons, nav, pricing, forms |
| Transactional (contact form, checkout, account, legal pages) | **~10%** | **~90%** |

Implementation: every `<Section>` takes a `decor` prop (`"rich"` or `"calm"`). `rich` is the default on marketing pages. If the ratio turns out to be wrong for your audience, change the default in one place (`Section.tsx`) instead of editing pages.

---

## 2. Design tokens

All tokens live in `src/design-system/tokens.css`. Tailwind v4 reads `@theme` and generates utilities (`bg-brand-700`, `text-ink-900`, `rounded-xl`…); the same values are available as CSS variables (`var(--color-brand-700)`).

```css
/* src/design-system/tokens.css
   NOTE: do NOT @import "tailwindcss" here.
   Exactly one import lives in src/index.css, then @import "./design-system/tokens.css". */

@theme {
  /* Typography */
  --font-sans: "Poppins", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;

  /* Brand — teal (primary) */
  --color-brand-50:  #F0FDFA;
  --color-brand-100: #CCFBF1;
  --color-brand-200: #99F6E4;
  --color-brand-300: #5EEAD4;
  --color-brand-400: #2DD4BF;
  --color-brand-500: #14B8A6;
  --color-brand-600: #0D9488;
  --color-brand-700: #0F766E; /* PRIMARY */
  --color-brand-800: #115E59;
  --color-brand-900: #134E4A;
  --color-brand-950: #042F2E;

  /* Plum (secondary) */
  --color-plum-50:  #FDF4FF;
  --color-plum-100: #FAE8FF;
  --color-plum-200: #F5D0FE;
  --color-plum-300: #F0ABFC;
  --color-plum-400: #E879F9;
  --color-plum-500: #D946EF;
  --color-plum-600: #C026D3;
  --color-plum-700: #A21CAF; /* SECONDARY */
  --color-plum-800: #86198F;
  --color-plum-900: #701A75;

  /* Gold (accent) */
  --color-gold-50:  #FEFCE8;
  --color-gold-100: #FEF9C3;
  --color-gold-200: #FEF08A;
  --color-gold-300: #FDE047;
  --color-gold-400: #FACC15;
  --color-gold-500: #EAB308;
  --color-gold-600: #CA8A04; /* ACCENT */
  --color-gold-700: #A16207;
  --color-gold-800: #854D0E;
  --color-gold-900: #713F12;

  /* Neutrals — teal-tinted */
  --color-mist-50:  #F6FBFA; /* page background */
  --color-mist-100: #E0F5F1; /* tinted surface */
  --color-mist-200: #CDE6E2; /* borders */
  --color-mist-300: #B7D3CF; /* muted text on dark */
  --color-ink-600:  #4B5F5D; /* secondary text */
  --color-ink-900:  #0F2A28; /* primary text, dark surfaces */

  /* Status */
  --color-success-700: #15803D;
  --color-danger-700:  #B91C1C;

  /* Radius */
  --radius-sm: 0.5rem;
  --radius-md: 0.75rem;
  --radius-lg: 1.25rem; /* 20px — same as card */
  --radius-xl: 1.75rem; /* 28px — same as panel */
  /* Stitch aliases (preferred in new markup) */
  --radius-card: 1.25rem; /* → rounded-card */
  --radius-panel: 1.75rem; /* → rounded-panel */

  /* Shadows (teal-tinted) */
  --shadow-sm: 0 1px 2px rgb(15 42 40 / 0.08);
  --shadow-md: 0 8px 24px rgb(15 118 110 / 0.12);
  --shadow-lg: 0 20px 48px rgb(15 118 110 / 0.18);

  /* Fluid type scale (mobile → desktop) */
  --text-display: clamp(2.25rem, 1.5rem + 3.5vw, 3.75rem);
  --text-h1: clamp(2rem, 1.4rem + 2.6vw, 3rem);
  --text-h2: clamp(1.625rem, 1.3rem + 1.4vw, 2.25rem);
}

:root {
  /* Decorative gradients */
  --gradient-hero: linear-gradient(160deg, var(--color-brand-50) 0%, #ffffff 45%, var(--color-plum-50) 100%);
  --gradient-brand: linear-gradient(135deg, var(--color-brand-700), var(--color-brand-900));
  --gradient-glow:
    radial-gradient(60% 60% at 15% 10%, rgb(162 28 175 / 0.35), transparent),
    radial-gradient(50% 50% at 90% 0%, rgb(202 138 4 / 0.30), transparent);

  /* Motion */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 150ms;
  --dur-base: 250ms;
  --dur-slow: 600ms;
}

html { font-family: var(--font-sans); background: var(--color-mist-50); color: var(--color-ink-900); }
body { margin: 0; font-size: 1rem; line-height: 1.7; -webkit-font-smoothing: antialiased; }

/* Respect reduced motion everywhere */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}

/* Decoration switch: <section data-decor="calm"> hides every .decor inside */
[data-decor="calm"] .decor { display: none; }
```

### 2.1 Color roles

| Role | Token | Hex | Use |
|---|---|---|---|
| Primary | `brand-700` | `#0F766E` | Main buttons, links, nav CTA, dark bands (with `brand-900`) |
| Secondary | `plum-700` | `#A21CAF` | Highlights, badges, second-level buttons, decoration |
| Accent | `gold-600` | `#CA8A04` | The one main call-to-action per screen, stars, map pin |
| Background | `mist-50` | `#F6FBFA` | Page background |
| Surface | `#FFFFFF` / `mist-100` | | Cards / tinted sections |
| Border | `mist-200` | `#CDE6E2` | Card and input borders |
| Text | `ink-900` | `#0F2A28` | Headings and body |
| Text secondary | `ink-600` | `#4B5F5D` | Supporting copy |

**60 / 30 / 10 colour balance:** about 60% neutrals (`mist`, white), 30% brand teal, 10% plum + gold. Gold is rare on purpose: it should always signal "click here".

### 2.2 Verified contrast pairs (WCAG AA)

| Foreground on background | Ratio | Allowed for |
|---|---|---|
| `ink-900` on `mist-50` | ≈ 14 : 1 | All text |
| `ink-600` on `mist-50` | ≈ 6.5 : 1 | Body and secondary text |
| `#FFFFFF` on `brand-700` | ≈ 5.5 : 1 | All text (primary buttons, dark bands) |
| `brand-700` on `mist-50` | ≈ 5.2 : 1 | Links and text |
| `#FFFFFF` on `plum-700` | ≈ 6.3 : 1 | All text |
| `plum-700` on `mist-50` | ≈ 6.0 : 1 | Text |
| `ink-900` on `gold-600` | ≈ 5.2 : 1 | Text on accent buttons |

**Not allowed:**
- White text on `gold-600` (≈ 2.9 : 1). Accent buttons always use `ink-900` text.
- `gold-600` as text colour on white or `mist-50`.
- `brand-600` or lighter as text. It is fine for icons and large decorative shapes only.
- Colour alone to show state (error, success). Always add text or an icon.

---

## 3. Typography

**Font:** Poppins (weights 400, 500, 600, 700). Self-host it to avoid a third-party request and to stay fast on mobile networks:

```bash
npm i @fontsource/poppins
```

```ts
// src/main.tsx
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
```

| Style | Size | Weight | Line height | Tailwind |
|---|---|---|---|---|
| Display (hero) | `--text-display` (36 → 60 px) | 700 | 1.1 | `text-(length:--text-display) font-bold leading-[1.1] tracking-tight` |
| H1 | `--text-h1` (32 → 48 px) | 700 | 1.15 | `text-(length:--text-h1) font-bold leading-[1.15]` |
| H2 | `--text-h2` (26 → 36 px) | 700 | 1.2 | `text-(length:--text-h2) font-bold leading-tight` |
| H3 | 20 px | 600 | 1.3 | `text-xl font-semibold` |
| Body large | 18 px | 400 | 1.7 | `text-lg` |
| Body | 16 px | 400 | 1.7 | `text-base` |
| Small | 14 px | 400 | 1.6 | `text-sm` |
| Caption | 12 px (minimum) | 500 | 1.5 | `text-xs font-medium` |

Rules:
- Body text and **all form inputs are at least 16 px** (smaller inputs make iOS zoom the page).
- Poppins is wide: keep paragraphs to **≤ 60 characters per line** (`max-w-[60ch]`).
- Sentence case for headings and buttons ("Découvrez nos services", not "Découvrez Nos Services").
- Only two weights per component (for example 600 + 400).

---

## 4. The decorative layer (the 70%)

Decoration is built from five primitives. All of them are **`aria-hidden`, non-interactive (`pointer-events-none`) and carry the `decor` class** so `data-decor="calm"` can switch them off.

| Primitive | Looks like | Theme link | Typical colours |
|---|---|---|---|
| **Blob** | Organic soft shape behind content | Friendly, growth | `brand-100/200`, `plum-100`, `gold-100` |
| **DotGrid** | Fine dot pattern | Map / grid | `brand-300` at 50% |
| **ContourLines** | Topographic wavy lines | Google Maps, local search | `brand-200`, `plum-200` |
| **PinPulse** | Map pin with a radiating ring | Local visibility | Brand pin in a `brand-700` disc, `brand-200` ring (matches Stitch hero). Positioning is caller-owned (`relative` by default; add `absolute` when overlaying). |
| **WaveDivider** | Curved edge between sections | Flow between sections | Colour of the next section |

Gradients (`--gradient-hero`, `--gradient-brand`, `--gradient-glow`) fill section backgrounds. Use **at most 3 decorative primitives per viewport** so the page stays light.

### Rules

- Decoration sits **behind** content (`absolute inset-0 -z-0`, content is `relative z-10`).
- Text never sits directly on a pattern. Put it on a flat colour, a card, or a gradient region that has been checked against §2.2.
- Decoration may be clipped by `overflow-hidden` on the section, never by the viewport (no horizontal scroll).
- Motion: slow and subtle only. `float` (6–8 s loop), `pulse-ring` (2.4 s loop), reveal-on-scroll (≤ 600 ms). All disabled by `prefers-reduced-motion`.
- On mobile, show **fewer and smaller** shapes (hide the third primitive below `md`), but keep the gradient and at least one shape so the 70% feel remains.

### Keyframes

```css
/* add to tokens.css */
@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
@keyframes pulse-ring { 0% { transform: scale(0.6); opacity: 0.6; } 100% { transform: scale(1.8); opacity: 0; } }
```

### Primitives (React)

```tsx
// src/design-system/decor/index.tsx
type Tone = "brand" | "plum" | "gold";
const toneBg: Record<Tone, string> = {
  brand: "bg-brand-200",
  plum: "bg-plum-200",
  gold: "bg-gold-200",
};

const base = "decor pointer-events-none select-none absolute";

export function Blob({ tone = "brand", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`${base} ${toneBg[tone]} opacity-60 blur-sm motion-safe:animate-[float_8s_ease-in-out_infinite] ${className}`}
      style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
    />
  );
}

export function DotGrid({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`${base} opacity-50 ${className}`}
      style={{
        backgroundImage: "radial-gradient(var(--color-brand-300) 1.5px, transparent 1.5px)",
        backgroundSize: "20px 20px",
      }}
    />
  );
}

export function ContourLines({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 360 160"
      className={`${base} fill-none ${className}`}
    >
      <path d="M0 80 Q60 20 120 70 T240 60 T360 80" stroke="var(--color-brand-200)" strokeWidth="2" />
      <path d="M0 110 Q60 50 120 100 T240 90 T360 110" stroke="var(--color-brand-200)" strokeWidth="2" />
      <path d="M0 140 Q60 80 120 130 T240 120 T360 140" stroke="var(--color-plum-200)" strokeWidth="2" />
    </svg>
  );
}

export function PinPulse({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`decor pointer-events-none absolute grid place-items-center ${className}`}>
      <span className="absolute size-16 rounded-full bg-plum-700/30 motion-safe:animate-[pulse-ring_2.4s_ease-out_infinite]" />
      <svg width="36" height="36" viewBox="0 0 24 24" fill="var(--color-gold-600)" className="relative">
        <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" fill="white" />
      </svg>
    </span>
  );
}

export function WaveDivider({ className = "text-white" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={`decor pointer-events-none block h-10 w-full md:h-16 ${className}`}
    >
      <path fill="currentColor" d="M0,32 C240,96 480,0 720,32 C960,64 1200,16 1440,48 L1440,100 L0,100 Z" />
    </svg>
  );
}
```

### `Section` wrapper

```tsx
// src/design-system/components/Section.tsx
import type { ReactNode } from "react";
import { cx } from "@/design-system/cx";

type Props = {
  id?: string;
  decor?: "rich" | "calm";            // default "rich" = the 70% rule
  background?: "hero" | "plain" | "brand";
  decoration?: ReactNode;             // put Blob / DotGrid / ... here
  children: ReactNode;
  className?: string;                 // optional outer class (e.g. rounded preview frames)
};

const bg = {
  hero: "bg-(image:--gradient-hero)",
  plain: "bg-mist-50",
  brand: "bg-(image:--gradient-brand) text-white",
};

export function Section({ id, decor = "rich", background = "plain", decoration, children, className }: Props) {
  return (
    <section id={id} data-decor={decor} className={cx("relative overflow-hidden", bg[background], className)}>
      {decoration}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-16">
        {children}
      </div>
    </section>
  );
}
```

Example (home hero):

```tsx
<Section background="hero" decoration={<>
  <Blob tone="brand" className="-top-16 -right-16 size-64 md:size-96" />
  <Blob tone="plum" className="-bottom-20 -left-10 size-48 hidden md:block" />
  <ContourLines className="bottom-0 left-0 w-full opacity-70" />
  <PinPulse className="right-10 top-1/2" />
</>}>
  {/* hero content */}
</Section>
```

---

## 5. Layout and spacing

- **Base unit:** 4 px (Tailwind default scale).
- **Breakpoints (mobile first, Tailwind defaults):** base = 360 px+, `sm` 640, `md` 768, `lg` 1024, `xl` 1280.
- **Container:** `max-w-7xl mx-auto`, horizontal padding `px-4` (mobile) → `md:px-6` → `lg:px-16`.
- **Section rhythm:** `py-16` on mobile, `md:py-24` from tablet.
- **Grid:** one column on mobile; `md:grid-cols-2`; `lg:grid-cols-3` for cards. Use `gap-6`.
- **Touch targets:** every tappable element ≥ 44 × 44 px (`min-h-11`), with at least 8 px between neighbours.
- **Radius:** controls and buttons `rounded-full`; cards `rounded-card` (20 px, alias of `rounded-lg`); large panels `rounded-panel` (28 px, alias of `rounded-xl`). Prefer the Stitch aliases (`rounded-card` / `rounded-panel`) in new markup.
- **No horizontal scroll** at 320 px. Wide content (tables) scrolls inside its own `overflow-x-auto` container.

---

## 6. Components (functional layer)

Components live in `src/design-system/components/`. They contain **no decoration of their own** beyond colour and radius, so they stay predictable.

### 6.1 Button

| Variant | Use | Classes |
|---|---|---|
| `primary` | Standard actions, nav CTA | `bg-brand-700 text-white hover:bg-brand-800` |
| `accent` | **One** main call-to-action per screen | `bg-gold-600 text-ink-900 hover:bg-gold-500` |
| `secondary` | Secondary actions | `bg-plum-700 text-white hover:bg-plum-800` |
| `ghost` | Tertiary actions | `border-2 border-brand-700 text-brand-700 hover:bg-brand-50` |

```tsx
// src/design-system/components/Button.tsx
// React 19: pass `ref` as a normal prop (no forwardRef).
import type { ButtonHTMLAttributes, Ref } from "react";
import { cx } from "@/design-system/cx";

type Variant = "primary" | "accent" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 " +
  "disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-brand-700 text-white hover:bg-brand-800",
  accent: "bg-gold-600 text-ink-900 hover:bg-gold-500",
  secondary: "bg-plum-700 text-white hover:bg-plum-800",
  ghost: "border-2 border-brand-700 text-brand-700 hover:bg-brand-50",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-6 text-sm",
  lg: "min-h-12 px-8 text-base",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  ref?: Ref<HTMLButtonElement>;
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ref,
  ...props
}: Props) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
```

Rules: verb first, 1–3 words ("Nous contacter", "Voir les tarifs"). Navigation uses `<a>` styled as a button, never `<button onClick={navigate}>`. On dark (`brand-900`) backgrounds, use `accent` or a white `ghost` and switch the focus outline to `outline-white`.

### 6.2 Field (input with label, hint and error)

```tsx
// src/design-system/components/Field.tsx
import { useId, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
};

export function Field({ label, hint, error, className = "", ...props }: Props) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={
          "min-h-12 rounded-full border-2 bg-white px-5 text-base text-ink-900 placeholder:text-ink-600 " +
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 " +
          (error ? "border-danger-700" : "border-mist-200")
        }
        {...props}
      />
      {hint && !error && <p id={hintId} className="text-sm text-ink-600">{hint}</p>}
      {error && <p id={errorId} role="alert" className="text-sm font-medium text-danger-700">{error}</p>}
    </div>
  );
}
```

Rules: a visible label is mandatory (a placeholder is never a label). Errors say what happened and what to do, in text ("Entrez une adresse e-mail valide").

### 6.3 Card (service)

```tsx
// src/design-system/components/ServiceCard.tsx
import type { ReactNode } from "react";

type Props = { icon: ReactNode; title: string; text: string; href: string; linkLabel?: string };

export function ServiceCard({ icon, title, text, href, linkLabel = "Voir les tarifs" }: Props) {
  return (
    <article className="flex flex-col gap-4 rounded-lg border border-mist-200 bg-white p-6 shadow-sm md:p-8">
      <div className="grid size-13 place-items-center rounded-xl bg-brand-100 text-brand-700" aria-hidden="true">
        {icon}
      </div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-ink-600">{text}</p>
      <a href={href} className="inline-flex min-h-11 items-center font-semibold text-brand-700 hover:text-brand-900">
        {linkLabel}
      </a>
    </article>
  );
}
```

Icon tint rotates between `brand-100` / `plum-100` / `gold-100` for the three cards (use the dark `-800` shade for the icon stroke so contrast stays high).

### 6.4 Other components (spec)

| Component | Purpose | Key rules |
|---|---|---|
| **Navbar** | Logo, links, CTA | Mobile: logo + menu button (`aria-expanded`, `aria-controls`), full-screen drawer, closes on Esc and link click, focus moves into the drawer and returns to the button. Desktop (`md+`): inline links. Sticky is optional; if sticky, keep height ≤ 64 px on mobile. |
| **Badge** | Status, certification | `rounded-full px-3 py-1 text-xs font-semibold`; tinted background (`*-100`) with dark text (`*-800` or `ink-900`). |
| **PricingCard** | Plan, price, features, CTA | Price is large (`text-h2`), features as a `<ul>` with check icons (`aria-hidden`) and text, one CTA. Highlight the recommended plan with a `border-2 border-brand-700` and a "Recommandé" badge (not colour alone). Currency and amounts come from `config/pricing.ts`, never hard-coded in JSX. |
| **NewsletterBand** | Launch notification signup | `brand` section; `Field` + `Button accent`; success and error messages announced with `role="status"` / `role="alert"`. |
| **ReviewStars** | Social proof | Stars are decorative; expose the rating as text ("4,8 sur 5") or `aria-label`. Only show real ratings. |
| **MapEmbed** | Google Maps iframe | `loading="lazy"`, a meaningful `title`, fixed `aspect-video` / `h-72`, `rounded-lg`. Use the real business address from `config/site.ts`. |
| **Footer** | Brand line, legal, contact | `ink-900` background, `mist-300` text for secondary links (check ≥ 4.5 : 1), links have 44 px touch height. |
| **Stepper** | Checkout progress | Steps as an ordered list in a `nav`; current step has `aria-current="step"`. Default labels: Récapitulatif · Informations · Paiement. |
| **OrderSummary** | Plan, period, subtotal, taxes, total, currency | All values are **string props** (never hard-coded amounts). Mobile: collapsible `<details open>` (open by default); desktop (`md+`): always open. |
| **PayPalButtonContainer** | SDK mount point | Neutral dashed full-width box (`min-h-12`), required `id`. Placeholder text only. **Never** draw, imitate, recolour or recreate a PayPal button or logo. |
| **StatusScreen** | Checkout outcomes | Variants: `success`, `pending`, `cancelled`, `failed`, `error`. Icon + text title (never colour alone), one-sentence explanation, one primary action, support contact. On mount, focus moves to the title (`h1` + `tabIndex={-1}`) only — no extra `role="status"` / aria-live (avoids double announcement). |
| **Accordion** | FAQ | Native `<details>` / `<summary>`, styled, keyboard accessible (Enter/Space). Items are `{ id, question, answer }` string props. |

---

## 7. Accessibility checklist

- [ ] One `<h1>` per page, headings in order, landmarks (`header`, `nav`, `main`, `footer`).
- [ ] "Aller au contenu" skip link as the first focusable element.
- [ ] **Focus ring:** `outline-2 outline-offset-2 outline-brand-700` on light backgrounds; `outline-white` on dark ones. Never `outline-none` without a replacement.
- [ ] All decorative elements: `aria-hidden="true"` (and `focusable="false"` on SVG).
- [ ] Informative images have `alt` in French; decorative ones have `alt=""`.
- [ ] Contrast pairs from §2.2 only. Check any new pair before using it.
- [ ] Reduced motion honoured (global rule in `tokens.css`).
- [ ] Forms: visible labels, `autocomplete` attributes, errors in text.
- [ ] Test at 320 px, 360 px, 768 px, 1280 px, and at 200% browser zoom.

---

## 8. Voice and content (French)

- Address the customer with **"vous"**. Sentence case, no ending punctuation on buttons and headings.
- Plain words, concrete benefits: "Soyez visible quand vos clients vous cherchent", not "solutions disruptives".
- Fix these known errors from the WordPress site: "Décourez" → "Découvrez", "Projets Completé" → "Projets complétés", "Clients Satisfait" → "Clients satisfaits" (it appears twice; make the second a different metric).
- **Never ship template leftovers** (placeholder addresses, `example.com` emails, fake phone numbers, a London map). Real contact data lives in `src/config/site.ts` and is imported everywhere.
- Don't invent statistics. Counters (projects, clients) appear only once the numbers are real.
- **Google trademarks:** use "Google", "Google Maps" and "Google Business Profile" as plain words. Do not use Google logos or Google's brand colours as ggwebservice branding, and do not imply an official partnership unless you hold one. Use official brand assets only as Google's brand guidelines allow.

---

## 9. Project structure and naming

```
docs/
  DESIGN_SYSTEM.md        # this file — single source of truth
src/
  design-system/
    tokens.css            # §2 — the only place raw hex values are allowed
    cx.ts                 # tiny className joiner (no clsx)
    decor/index.tsx       # §4 primitives
    components/
      Button.tsx
      Field.tsx
      ServiceCard.tsx
      Section.tsx
      Stepper.tsx
      OrderSummary.tsx
      PayPalButtonContainer.tsx
      StatusScreen.tsx
      Accordion.tsx
      ...
  config/
    site.ts               # name, email, phone, address, social links
    pricing.ts            # plans, amounts, currency
  pages/
  main.tsx
scripts/
  check-contrast.ts       # WCAG 2.2 pair table (`npm run check:contrast`)
```

- Components: `PascalCase.tsx`; one component per file; props typed.
- Colours in components use **tokens** (`bg-brand-700`), never raw hex.
- Add a component to the design system only when it is used on **two or more** pages.
- Pull requests that change `tokens.css` must update this file and the version number below.

---

## 10. Do / Don't

| Do | Don't |
|---|---|
| Start at 360 px and add `md:` / `lg:` | Design for desktop and squeeze it down |
| Use one `accent` (gold) button per screen | Fill the page with gold |
| Put decoration behind content, `aria-hidden` | Put text on dots, lines or busy gradients |
| Use `ink-900` text on gold | Use white text on gold |
| Keep animation slow and optional | Autoplay fast or looping motion that ignores reduced-motion |
| Build decoration from CSS/SVG | Add heavy decorative images |
| Use real contact data and real numbers | Leave template text or invented stats |

---

## Changelog

- **1.5** — Phase 2 pages: Services, Contact, Privacy, 404. `MapEmbed` shows a decor placeholder when `src` is empty. Pricing plans carry draft features/descriptions in `config/pricing.ts`; FAQ / inclus / privacy live under `src/content/` with `TODO(owner)` markers. Contact + newsletter services stay stub-only (no real API).
- **1.4** — Phase 1 page build prep:
  - Documented `@theme` aliases `--radius-card` / `--radius-panel` (`rounded-card` 20 px, `rounded-panel` 28 px); already present in `tokens.css`.
  - Inline SVG icon set in `src/design-system/icons/` (no icon font / package).
  - `StatusScreen` gains an `opening` variant (PayPal hand-off: motion-safe spinner + Annuler).
  - `site.skills` / `site.stats` (stats empty until owner-confirmed); third pricing plan placeholder; Home page composition.
- **1.3** — Phase C checkout and content components landed in code:
  - `Stepper` (`aria-current="step"`, non-interactive; default French steps live in `checkoutSteps.ts` for fast-refresh).
  - `OrderSummary` (string props only; mobile `<details open>` so the summary starts expanded; always open from `md`).
  - `PayPalButtonContainer` (neutral dashed mount point; no PayPal branding or faux button).
  - `StatusScreen` (six variants including `opening`; focus title on mount only — no aria-live/`role="status"`; icon + text, never colour alone; support link defaults to `site.contact.email`, hidden for `opening`).
  - `Accordion` (native `<details>`/`<summary>` FAQ).
  - All five appear on the DEV-only `/design-system` page.
- **1.2** — Phase B core components landed in code:
  - `Button` (variants, sizes, loading + `aria-busy`, `href` → `<a>`, React 19 `ref` prop). Shared classes live in `buttonStyles.ts` (`buttonClassName`) so Navbar can style React Router `Link` CTAs without breaking fast-refresh.
  - `Field`, `TextareaField`, `Checkbox`, `Badge`, `ServiceCard` (optional `tone`), `PricingCard`, `ReviewStars` (required `value`, no default), `Navbar` (`<dialog showModal>` drawer), `Footer`, `NewsletterBand`, `MapEmbed`, `SkipLink`.
  - Layout wires SkipLink + Navbar + Footer; `<main>` is full-bleed so `Section` can span the viewport.
  - `plans` in `config/pricing.ts` now include `period` and `features` string placeholders for PricingCard.
  - Footer secondary text uses `mist-300` on `ink-900` (≈ 9.6 : 1).
- **1.1** — Phase A foundations landed in code. Fixes vs 1.0:
  - Moved this file from repo root to `docs/DESIGN_SYSTEM.md`.
  - Removed `@import "tailwindcss"` from the `tokens.css` sample; the only import is in `src/index.css`, then `@import "./design-system/tokens.css"`. `@theme` still works from the imported file.
  - Verified Tailwind v4.3 utilities used in the doc: `bg-(image:--gradient-hero)`, `bg-(image:--gradient-brand)`, `text-(length:--text-display|h1|h2)`, `size-13`, `motion-safe:animate-[float_8s_ease-in-out_infinite]`, `outline-brand-700`, and `@theme` colour utilities (`bg-brand-700`, …).
  - React 19.3: component samples use `ref` as a normal prop (no `forwardRef`).
  - PinPulse pin centre uses CSS keyword `fill="white"` instead of raw `#fff` (hex stays in `tokens.css` only).
  - Added `cx()` helper, `scripts/check-contrast.ts` + `npm run check:contrast`, and a DEV-only lazy `/design-system` route.
  - `Section` accepts optional `className` for preview frames.
- **1.0** — First version: palette B "Croissance", Poppins, mobile-first, 70/30 decorative rule, tokens, decor primitives, core components, accessibility and content rules.
