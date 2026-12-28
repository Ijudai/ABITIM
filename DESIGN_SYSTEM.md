# Design System — Phase 14.07

**Document status:** Phase 14.07 — hero poster matched to the hero film
**Last updated:** 2026-12-28

This document records the implemented design foundation: colour tokens, typography, spacing, layout, effects, interaction conventions and the reusable UI component library. It also lists what is deliberately **not** built yet. The tokens live in [`src/app/globals.css`](./src/app/globals.css); components live in `src/components/ui/` and `src/components/layout/` and consume the tokens as Tailwind utilities.

> Implemented: tokens, fonts, global base styles, focus and reduced-motion behaviour, the first UI primitives (Button, Container, SectionHeading, Eyebrow, Divider, IconButton, Field, Input, Textarea, Select), a temporary showcase at `/design-system`, the site header with desktop and mobile navigation, the site footer, the homepage hero, the featured collections section, the signature furniture section, the craftsmanship story and the custom-furniture invitation. Phase 02.03 audited the library at five viewports; Phases 03.01–03.04 added the header, footer and full-frame audit; Phase 04.01 added the hero; Phase 04.02 added the collections section; Phase 04.03 added the signature furniture rows; Phase 04.04 added the craftsmanship story; Phase 04.05 added the charcoal invitation and extended Button and Eyebrow for dark surfaces; Phase 05.01 added the catalogue page; Phase 05.02 added the custom-furniture page, a sand closing band with a charcoal Eyebrow tone, and the shared WhatsApp enquiry action with its contact-pending state; Phase 05.03 added the Our Craft page with a charcoal perspective band, a surface spaces band and an ivory typographic closing; Phase 05.04 added the Contact page with a ruled contact directory, a conditional social band and a contained two-tone sand/charcoal closing, and activated the WhatsApp enquiry action with the verified number; Phase 05.05 audited all five public routes as one system and restored the documented active underline in the mobile menu; Phase 06.01 added the `PhotoFrame` primitive and the 18-position asset manifest; Phase 06.02 supplied and integrated all 18 JPEG photographs through that manifest without changing the visual shell; Phase 07.01 added a restrained, centralised Motion-based scroll-reveal system (`Reveal`/`ImageReveal`), gentle hover zoom gated behind meaningful links, and refined mobile-menu and button feedback — all reduced-motion and no-JS safe, with page structure and above-the-fold CSS entrances preserved. Phase 07.02 refined that system: softer 12/10 px settles, a 15% trigger, an opacity-only 700 ms CSS media reveal, and a single coherent contact-closing reveal; the audit at eight widths confirmed zero hidden content, zero overflow, zero CLS and no console/network errors. Phase 08.05A recomposed the homepage hero as a full-bleed photograph with overlaid copy, removed the hero's entrance animation so the photograph paints immediately, and added an overlay header mode (fixed and transparent over the hero, solid ivory after 12 px of scroll) with inverse tones, an `accentOnDark` button variant, an ivory eyebrow tone and a no-JS fallback. Phase 09.01 added the browser identity and social layer: a restrained typographic monogram (`src/app/icon.svg`, rasterised to `favicon.ico` and `apple-icon.png`) and a 1200×630 Open Graph image built from the approved hero with the brand type. Phase 09.04 added the `/inspiration` gallery using the existing tokens, `PhotoFrame`, reveal system and button/eyebrow primitives; it introduced no new token, variant, font, shadow or animation, only an abstract pending-photography placeholder built from the existing line weights and palette. Phase 09.05 supplied all 18 gallery photographs through that same manifest and shell, keeping the placeholder only as a fallback; no token, ratio or primitive changed. Phase 10.01 audited the rendered site at eight widths and made one refinement: the Inspiration category index keeps its five-cell divided strip from `lg` only, with 16 px body labels and balanced wrapping, so the two long category names occupy two lines in a 78 px strip instead of forcing three lines and a stranded ampersand in a 121 px strip; below `lg` it remains the stacked 56 px-row index. No colour, type token, spacing token, image or copy string changed. Phase 10.02 audited every enquiry action and reused the existing system without a new token or variant: the homepage closing pairs `inverse` and `inverseOutline`, the catalogue introduction uses the `text` action, the catalogue empty state uses `secondary`, Inspiration cards keep their `text` action with design-specific accessible names, and the Our Craft closing list gained a third link. No palette, type, spacing, radius, shadow or motion value changed (section 41 of PROJECT_SPEC for the journey audit). Phase 10.02.01 added a primary `Button`-based WhatsApp action to the Our Craft closing, reusing the existing `primary` variant, `WhatsAppEnquiryAction` and focus/motion behaviour; no token, variant or primitive changed, and no floating action was introduced (PROJECT_SPEC §42). Phase 10.02.02 paired the hero's `inverse` primary with the existing `inverseOutline` variant for a direct WhatsApp action and added `whitespace-nowrap` to both hero buttons so labels stay on one line; no token, variant, icon, font or motion value changed (PROJECT_SPEC §43). Phase 11.01A replaced the homepage hero photograph with a 16:9 editorial scene of a Nigerian furniture craftsman at work, and Phase 11.01B synchronized its manifest record and the hero documentation; no token, variant, primitive or layout value changed (PROJECT_SPEC §44). Phase 11.02 raised the hero from 80–86 svh to `min-h-[100svh]` at every breakpoint so the first screen is fully immersive; the media, scrims, copy, actions and header overlay are unchanged (PROJECT_SPEC §45). Phase 12.02 audited and refined the motion layer in place: CSS intro entrances now match the Motion durations at 550/650 ms; the mobile menu settles 8 px while fading; the solid-tone navigation gained the inverse tone's hover underline; the wordmark fades its tone colours; collection and About card groups stagger on a 60 ms cadence; the gallery's main plate gives hover feedback; and the product viewer fades out over 180 ms before closing, with reduced-motion dismissals immediate. No token, type, spacing, colour, image, copy or dependency changed (PROJECT_SPEC §47). Phase 12.03 unified the category strips on the shared `layout/SectionNav` (so the Inspiration index gained the catalogue's `aria-current` scroll-spy), removed the decorative hover zoom from the non-linked Inspiration design studies, and matched the custom-furniture closing's secondary action to its 56 px WhatsApp action; no token, type, spacing, colour, image, copy or dependency changed (PROJECT_SPEC §48). Phase 12.04 audited the mobile-first experience and responsive art direction at 360–1920 px and made no change: the one-viewport hero, 4:3/4:5 media, 81 px overlay header, static category indices, 44–56 px controls and reduced-motion/no-JS fallbacks already met the documented rules, so no token, type, spacing, colour, layout, crop, image or motion value changed (PROJECT_SPEC §49). Phase 12.05 refined the desktop header into a three-column grid: both primary navigations now list five destinations (Contact removed because Enquire opens the same page), the desktop links distribute evenly across the centre column, and the footer and sitemap keep Contact; no token, variant, type style, colour or motion value changed (PROJECT_SPEC §50). Phase 13.01 was a read-only technical review: it re-confirmed the documented primitives, tokens, header/footer compositions, media treatments, focus/reduced-motion states and six public routes against the production build with zero visual or accessibility regression, no design-system drift, and no token, variant, typography, colour, spacing or motion change (PROJECT_SPEC §51). Phase 14.01 added the hero's living-photograph film layer (`HeroVideo`, skipped under reduced motion and save-data) and a post-paint CSS entrance for the supporting hero copy and action row only (PROJECT_SPEC §52). Phase 14.02 added the `FullBleedBand` primitive (editorial full-bleed image band with scrim and caption, driven by `src/data/editorial-bands.ts`), a transform-free `mask` variant on `ImageReveal` with its CSS mirror `--animate-mask`, and two subtle CSS scroll-driven depth layers (`.parallax-media`, `.parallax-hero`) that run only from `md` up and only without a reduced-motion preference; no colour, type, spacing or radius token changed (PROJECT_SPEC §53). Phase 14.03 added the tactile micro-interaction utilities (`underline-draw`/`underline-draw-on`, `.arrow-nudge-right/left/up/down/diag`), brought hover states to `focus-visible`/`focus-within`/`active` parity on cards, rows, links, navigation, footer, contact and gallery controls, and put `CustomFurnitureSteps` and `AboutOffers` on a 60 ms stagger; no token, variant, copy or dependency changed (PROJECT_SPEC §54). Phase 14.04 changed no visual, token or component value: it recorded the authenticity status of the site's imagery and hero film, the pending client-supplied replacements, and the final whole-stack verification (PROJECT_SPEC §55). Phase 14.06 removed the `/furniture` empty-catalogue status block and all "not published yet" wording, and added the `CatalogueMadeToOrder` section — 15 conceptual studio photographs (4:5, new `made-to-order/` directory) in a one/two/three-column card grid with per-piece WhatsApp enquiries; no colour, type, spacing, radius or motion token changed (PROJECT_SPEC §57). Phase 14.07 replaced the hero still with the opening frame of the installed hero film and aligned its `object-position` with the film's (`62% 50%` phones, `60% 58%` `md`, `60% 62%` `lg`), so the still-to-film fade-in is invisible; the social card oversizes the poster to crop the film's opening matte; no token, variant or layout value changed (PROJECT_SPEC §58).
> Authenticity (Phase 14.04; footer note removed 2026-12-28): every photograph on the site is AI-generated illustrative brand media, and the hero plays the workshop film swapped in on 2026-12-28 (commit 735e25a) — illustrative brand media, never presented as a verified record of Abitim's workshop, staff, products or premises. The footer AI-imagery disclosure sentence added in Phase 12.01 was removed by client decision on 2026-12-28 (commit 735e25a); the visible conceptual notes that remain — on `/inspiration` and the made-to-order note on `/furniture` — stay in place, with no per-image badges or captions. Real client photographs replace manifest files in place and further workshop footage replaces the hero MP4 under the same filename with no component, token or layout change (section 23, PROJECT_SPEC §55, §58).
> Not implemented: a published verified product inventory (product cards/grids render only when `catalogueProducts` is populated; the made-to-order collection added in Phase 14.06 uses simple anchored cards), additional galleries, and decorative/continuous animation beyond the hero film, the two scroll-driven depth layers and the short tactile state transitions (underline draw, arrow nudges, press tones). The brand mark, browser icons and Open Graph image are implemented (section 26). The homepage composition is complete; the recipes below are conventions for future components unless a component is named as their implementation.

---

## 1. Direction

Luxury minimalism with an editorial rhythm and natural material warmth. The interface should feel spacious, calm and crafted: ivory paper, charcoal ink, restrained walnut accents, large serif display type and quiet Manrope interface text.

Rules of restraint:

- Warm ivory is the page background; deep charcoal is the default text colour.
- Walnut is an accent for rules, small marks, large display text and hover states — never a large surface and never small ivory-on-walnut text (contrast is 4.23:1).
- No gradients, glassmorphism, neon, heavy shadows or decorative illustration. The only exceptions are charcoal readability scrims over full-bleed photographs (the hero, and since Phase 14.02 the editorial bands): flat charcoal-to-transparent fades and a soft bottom-left radial, never colour or decorative gradients, and never over ivory.
- Corners are near-square (2 px default). Larger radii only for pills and avatars.
- Motion is restrained and editorial: subtle opacity/translate reveals on scroll, clip-path mask reveals on editorial plates, gentle ≤1.03 image zoom on meaningful links, and short state transitions. The hero media layer plays one seamless, muted workshop film over a poster that is its own opening frame; it is skipped for reduced-motion and data-saving visitors. Since Phase 14.02 two CSS-only scroll-driven layers add subtle depth from `md` up — media drifting ±4% inside its frame and the hero media drifting 0→10% behind the static copy — never under reduced motion and never below `md`. No bouncing, rotation or decorative motion. Since Phase 14.03 interactive links and controls answer the pointer, keyboard and finger with one shared vocabulary: a 1 px underline that draws in from the left, arrows that nudge 2–3 px in their own direction, and surface/tone press feedback — all short, all cancelled or reduced under reduced motion, never a hover-only effect.

---

## 2. Colour tokens

All values are defined in `@theme` and available as CSS variables and Tailwind utilities (e.g. `bg-ivory`, `text-walnut-deep`, `border-line`).

| Token | Hex | Utility example | Role |
|-------|-----|-----------------|------|
| `--color-ivory` | `#F5F1E9` | `bg-ivory` | Primary page background |
| `--color-charcoal` | `#24211E` | `text-charcoal` | Primary text, primary button surface |
| `--color-walnut` | `#916B49` | `text-walnut` | Accent: large display text, rules, icons |
| `--color-sand` | `#D9CCBA` | `bg-sand` | Warm neutral fills and on-dark accents |
| `--color-white` | `#FFFFFF` | `bg-white` | Raised surfaces, image mats, form fields |

### Supporting tokens

| Token | Hex | Role |
|-------|-----|------|
| `--color-ink-muted` | `#6B6157` | Secondary text, captions, placeholders (5.37:1 on ivory) |
| `--color-ink-faint` | `#8A7F74` | Disabled/decorative text only — 3.47:1, not for body copy |
| `--color-line` | `#E3D9C9` | Hairline dividers, table rules |
| `--color-line-strong` | `#C4B49E` | Stronger decorative rules; not an interactive border |
| `--color-field-border` | `#8F7C66` | Form-field borders (3.56:1 against ivory) |
| `--color-surface` | `#EFE9DD` | Subtle alternating/inset background |
| `--color-surface-raised` | `#FFFFFF` | Input and elevated card backgrounds |
| `--color-charcoal-hover` | `#38332D` | Hover/pressed state for charcoal buttons |
| `--color-walnut-deep` | `#77553A` | Accessible walnut text/links and hover (5.93:1 on ivory) |
| `--color-ivory-hover` | `#ECE5D7` | Hover fill for outline/ghost buttons on ivory |
| `--color-focus` | `#77553A` | Default 2 px focus outline |
| `--color-success` | `#3F5D46` | Success text/icons (6.51:1 on ivory) |
| `--color-success-soft` | `#E6EDE2` | Success feedback background |
| `--color-error` | `#8A3B2E` | Error text/icons (6.79:1 on ivory) |
| `--color-error-soft` | `#F4E2DD` | Error feedback background |

### Contrast decisions (measured)

| Pair | Ratio | Allowed use |
|------|-------|-------------|
| Charcoal on ivory | 14.22:1 | All text |
| Ivory on charcoal | 14.22:1 | All text |
| Ink-muted on ivory | 5.37:1 | Body/secondary text |
| Walnut-deep on ivory | 5.93:1 | Small links/labels |
| Walnut on ivory | 4.23:1 | **Large text only** (≥ 24 px, or ≥ 19 px bold) |
| Sand on charcoal | 10.14:1 | Text on dark sections |
| Charcoal on sand | 10.14:1 | Small text on the sand closing band |
| Walnut-deep on sand | 4.23:1 | **Large text only** — not the closing band's small copy |
| Field border on ivory | 3.56:1 | Input boundaries |
| Success / error on ivory | 6.51 / 6.79:1 | Feedback text |

No additional brand colours may be introduced without a documented design reason.

---

## 3. Typography

| Role | Font | Loader |
|------|------|--------|
| Display, headings, editorial | Cormorant Garamond | `next/font/google`, variable weight, latin subset, `display: swap`, CSS variable `--font-cormorant` |
| Body, navigation, labels, buttons, forms | Manrope | `next/font/google`, variable weight, latin subset, `display: swap`, CSS variable `--font-manrope` |

Both are self-hosted by Next.js at build time — no external font request at runtime. Tailwind exposes them as `font-serif` and `font-sans`; `body` defaults to Manrope and headings to Cormorant Garamond at weight 500.

### Type scale

| Token | Utility | Size (mobile → desktop) | Line height | Usage |
|-------|---------|------------------------|-------------|-------|
| `--text-hero` | `text-hero` | 44 → 88 px | 1.02 | Home hero only |
| `--text-page` | `text-page` | 36 → 60 px | 1.05 | Page titles |
| `--text-section` | `text-section` | 28 → 44 px | 1.1 | Section headings |
| `--text-subheading` | `text-subheading` | 20 → 24 px | 1.35 | Card/subsection titles |
| `--text-lead` | `text-lead` | 17 → 19 px | 1.7 | Introductory paragraphs |
| `--text-body` | `text-body` | 16 px | 1.7 | Default body copy |
| `--text-small` | `text-small` | 14 px | 1.6 | Captions, meta, footnotes |
| `--text-label` | `text-label` | 12 px | 1.4 | Eyebrows, form labels, nav links (uppercase, 0.14em tracking) |
| `--text-button` | `text-button` | 13 px | 1 | Button text (uppercase, 0.1em tracking) |

Sizes are fluid `clamp()` tokens — there are no separate mobile/desktop type classes. Display sizes carry `text-wrap: balance`; headings default to weight 500 (Cormorant reads heavier than its numeric weight suggests). Body copy is 16 px minimum for readable mobile text.

Labels and buttons are **not** automatically uppercased by the token; pair them with Tailwind `uppercase` when used.

---

## 4. Spacing and layout

Base spacing unit is Tailwind's **4 px** scale (`p-4` = 16 px). Custom layout tokens:

| Token | Utility | Value |
|-------|---------|-------|
| `--spacing-gutter` | `px-gutter` | 20 → 48 px fluid page gutter |
| `--spacing-section` | `py-section` | 64 → 120 px fluid section spacing |
| `--spacing-section-sm` | `py-section-sm` | 40 → 72 px compact section spacing |

Containers:

| Token | Utility | Value | Use |
|-------|---------|-------|-----|
| `--container-content` | `max-w-content` | 72 rem / 1152 px | Default page content |
| `--container-wide` | `max-w-wide` | 90 rem / 1440 px | Full-bleed editorial/hero grids |
| `--container-narrow` | `max-w-narrow` | 48 rem / 768 px | Focused text sections |
| — (Tailwind built-in) | `max-w-prose` | 65 ch | Running prose |

`max-w-prose` is Tailwind's built-in character-based measure and is intentionally not redefined; it scales with the current font size.

Composition pattern: section → `py-section` + `px-gutter`; inner wrapper → `mx-auto w-full max-w-content`. Avoid nesting more than two width constraints.

### Breakpoints

Tailwind defaults are declared explicitly as tokens: `sm` 640 px, `md` 768 px, `lg` 1024 px, `xl` 1280 px, `2xl` 1536 px. Development is mobile-first; the minimum supported viewport is 360 px.

### Radius, borders, elevation

| Token | Value | Use |
|-------|-------|-----|
| `--radius-xs` | 2 px | Default: buttons, inputs, cards, images |
| `--radius-sm` | 4 px | Small panels where 2 px is too tight |
| `--radius-md` | 6 px | Maximum for rectangular surfaces |
| `--radius-pill` | 9999 px | Tags, avatars, circular controls |
| `--border-hairline` | 1 px | Dividers, default field borders |
| `--border-strong` | 2 px | Focus outlines, emphasis rules |
| `--shadow-soft` | warm low shadow | Resting cards and raised surfaces |
| `--shadow-lifted` | warm deeper shadow | Hovered/elevated cards only |

Avoid stacking shadows or using black-based shadows; all elevation is warm-tinted.

### Motion tokens

| Token | Value | Use |
|-------|-------|-----|
| `--duration-fast` | 150 ms | Link/colour hover |
| `--duration-base` | 200 ms | Buttons, inputs, cards (Tailwind default transition duration) |
| `--duration-slow` | 350 ms | Larger surface changes; use sparingly |
| `--ease-out-soft` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default entrance/settle |
| `--ease-in-out-soft` | `cubic-bezier(0.65, 0, 0.35, 1)` | Symmetric transitions |
| `--animate-rise` | 550 ms, `--ease-out-soft`, `both` | Page-intro text entrance (`animate-rise`); mirrors `motionDurations.reveal` |
| `--animate-reveal` | 650 ms, `--ease-out-soft`, `both` | Page-intro media fade (`animate-reveal`, opacity-only); mirrors `motionDurations.image` |
| `--animate-mask` | 900 ms, `--ease-out-soft`, `both` | Page-intro plate mask (`animate-mask`, `clip-path` inset 7% 4% → 0 + fade); mirrors `motionDurations.mask` / `buildImageMaskReveal` |

Entrance animations are applied only through Tailwind's `motion-safe:` variant, so they never run for visitors who prefer reduced motion. `prefers-reduced-motion: reduce` also collapses all CSS animation/transition durations globally (0.01 ms) and disables smooth scrolling. The animations use `both` fill mode, but the base state is already the finished state, so page intros remain complete if animation is unavailable. Since Phase 12.02 these durations match the Motion reveals exactly (550 ms text, 650 ms media), so the CSS intros and the scroll reveals share one rhythm. The homepage hero no longer uses these tokens: since Phase 08.05A its photograph and copy paint in their final state with no entrance.

### Scroll-reveal system (Motion)

Below-the-fold reveals are driven by the installed **`motion` 15.0.1** package (imported from `motion/react`), never by new dependencies. Configuration is centralised in [`src/lib/motion.ts`](./src/lib/motion.ts); section code never writes raw durations or easing.

| Constant | Value | Use |
|----------|-------|-----|
| `EASE_OUT_SOFT` | `[0.22, 1, 0.36, 1]` | Mirrors `--ease-out-soft`; the only easing used by reveals |
| `motionDurations.micro` | 0.18 s | Inline state feedback (unused by scroll reveals) |
| `motionDurations.base` | 0.35 s | Standard transitions |
| `motionDurations.reveal` | 0.55 s | Text/section reveals (`buildReveal`) |
| `motionDurations.image` | 0.65 s | Media reveals (`buildImageReveal`) |
| `motionDurations.mask` | 0.9 s | Plate mask reveals (`buildImageMaskReveal`, `ImageReveal variant="mask"`) |
| `revealViewport` | `{ once: true, amount: 0.15 }` | Fires once when 15% enters view — early enough that content is already settling as it appears |

- Only two motion client leaves exist: [`Reveal`](./src/components/motion/Reveal.tsx) (`div`/`article`/`li`, supports `id` and `aria-labelledby`) and [`ImageReveal`](./src/components/motion/ImageReveal.tsx) (`variant?: "settle" | "mask"`, default `"settle"`). Both accept server-rendered children as props, so pages and sections stay Server Components.
- Reveal shape: `opacity 0→1` with a single short `y` settle (12 px text, 10 px media). No blur, scale, stagger storms or per-child orchestration; a list reveals as one block. The documented exceptions carry a 60 ms editorial cadence when items sit side by side: homepage secondary collection cards (`(index + 1) × 60 ms`), About room cards (`index × 60 ms`), and since Phase 14.03 the custom-furniture steps (`index × 60 ms`), the About offers (`index × 60 ms`) and the `InspirationRooms` caption (60 ms delay).
- Content protection: every reveal carries `data-reveal`. `prefers-reduced-motion: reduce` forces `opacity:1 !important; transform:none !important; clip-path:none !important`, and a `<noscript>` style in the root layout does the same when JavaScript is unavailable — important content is never hidden behind an animation.
- **Mask reveal (Phase 14.02).** `ImageReveal variant="mask"` swaps the settle for `buildImageMaskReveal`: `opacity 0→1` with `clipPath` from `inset(7% 4% 7% 4%)` to `inset(0)`, 900 ms, transform-free so it cannot shift layout. It is used by the full-bleed editorial bands, `CraftsmanshipStory` media and the `InspirationRooms` figures; above-the-fold intro figures use the CSS mirror `motion-safe:animate-mask` at a 120 ms delay. `FullBleedBand` (`src/components/ui/FullBleedBand.tsx`) is the Server primitive that wraps this in a `4/3 → sm:2/1 → lg:21/9` (max 45 rem) figure with charcoal scrims and a `text-section` ivory serif `figcaption` in the shared `Container`.
- **Scroll-driven depth (Phase 14.02).** Two zero-JavaScript animations in `globals.css`, gated by `prefers-reduced-motion: no-preference` and `min-width: 48rem` and guarded by `@supports`: `.parallax-media` (`animation-timeline: view()`, `cover 0% cover 100%`, `translateY -4% → +4%`) and `.parallax-hero` (`animation-timeline: scroll(root block)`, `0 100svh`, `translateY 0 → 10%`). `.parallax-media` is applied by `PhotoFrame parallax` (image inside a `-inset-[5%]` bleed inside an `overflow-clip` wrapper) and by `FullBleedBand`; `.parallax-hero` wraps the hero still and film in `HeroMedia`. Any clipper around a `view()` timeline must use `overflow-clip`, never `overflow-hidden`, which would become the scroll container and freeze the animation.
- **Tactile micro-interactions (Phase 14.03).** Two composable utilities in `globals.css`: `underline-draw` paints a 1 px `currentColor` gradient at `0 100%` whose `background-size` is `var(--underline-draw-size, 0% 1px)` and transitions over 300 ms `--ease-out-soft` (with `padding-bottom: 0.18em; margin-bottom: -0.18em` so it sits just under the text without shifting layout); `underline-draw-on` sets `--underline-draw-size: 100% 1px`. Because it is a background rather than `text-decoration` or a pseudo-element, it eases, follows `currentColor` and pairs with any variant (`group-hover:`, `focus-visible:`, `active:`). Five unlayered `.arrow-nudge-*` classes ease `translate` and `color` over 200 ms: `group-hover` and `group-focus-visible` offset 3 px in the arrow's direction (diagonal 2 px, −2 px), and `group-active` offsets 2 px (diagonal 1 px, −1 px). The hover declarations are gated to `prefers-reduced-motion: no-preference` and `(hover: hover)` and are declared **before** the `no-preference` block holding the transition and the focus-visible/active offsets, so the shorter press offset wins while a pointer is down. Used on card titles and closing labels (`underline-draw`), About closing rows, catalogue room rows, catalogue browsing rows, product related rows, the product back link (left), the catalogue closing back link (up), the contact social link (diagonal) and the `SectionNav` arrows (down).
- Above-the-fold intros (catalogue/custom/about/contact intros) keep their first-paint CSS `animate-rise`/`animate-reveal` entrances; Motion is reserved for content below the fold. The homepage hero is the exception since Phase 08.05A: it has no entrance at all, so the photograph is visible on the first paint.
- **Image zoom on hover** is implemented and opt-in: `PhotoFrame zoomOnHover` applies `transition-transform duration-700 ease-out-soft group-hover:scale-[1.03] group-focus-within:scale-[1.03]`, cancelled by `motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100`. It is enabled only on linked collection/space images (which navigate), never on non-interactive imagery; since Phase 12.03 the Inspiration design studies carry no zoom because their cards do not link. Since Phase 12.02 the product gallery's main photograph carries the same treatment at `scale-[1.02]`, because its button opens the full-screen viewer (with `group-focus-visible:scale-[1.02]` parity and a reduced-motion cancel since Phase 14.03).
- Mobile menu panel uses an `inert` + opacity/visibility/`translate` transition (`duration-200`) with an 8 px upward settle when closed, not a JS enter/exit animation, so navigation is never delayed; Escape, focus restoration and scroll lock are unchanged. Tailwind v4 emits the individual `translate`/`scale` properties, so custom transition lists must name them rather than `transform`.

---

## 5. Interaction conventions

These conventions are implemented by the components in section 6. They remain the reference for extending the library and for one-off elements that do not yet warrant a component.

**Primary button** — implemented by `Button variant="primary"`. Charcoal surface; 44 px minimum height:

```
inline-flex min-h-11 items-center justify-center gap-2 rounded-xs bg-charcoal
px-6 py-3 text-button uppercase text-ivory transition-[color,background-color,border-color]
duration-200 hover:bg-charcoal-hover focus-visible:outline-charcoal
```

**Secondary / outline button** — implemented by `Button variant="secondary"`. Quiet, border-led:

```
inline-flex min-h-11 items-center justify-center gap-2 rounded-xs border
border-charcoal px-6 py-3 text-button uppercase text-charcoal
transition-[color,background-color,border-color] duration-200
hover:bg-ivory-hover focus-visible:outline-charcoal
```

**Inverse button** — implemented by `Button variant="inverse"`. For charcoal surfaces only; ivory fill with a charcoal label:

```
inline-flex min-h-11 items-center justify-center gap-2 rounded-xs bg-ivory
px-6 py-3 text-button uppercase text-charcoal
transition-[color,background-color,border-color] duration-200
hover:bg-ivory-hover focus-visible:outline-ivory
```

**Text link button** — implemented by `Button variant="text"`. Underlined, not colour-only:

```
text-walnut-deep underline decoration-line-strong underline-offset-4
transition-[color,text-decoration-color] hover:text-charcoal
hover:decoration-walnut
```

The text variant keeps the inline-link appearance but reserves a 44 px-high hit area (`min-h-11 px-0 py-0`); `size` does not change its padding. Use it as a standalone action, not inline within a sentence.

**Navigation link** — implemented by `DesktopNavigation` / `NavLink` (desktop) and `MobileNavigation` (mobile). Uppercase Manrope label, active state driven entirely by `aria-current`:

```
text-label uppercase text-charcoal
transition-[color,text-decoration-color] hover:text-walnut-deep
aria-[current=page]:text-walnut-deep aria-[current=page]:underline
aria-[current=page]:decoration-walnut aria-[current=page]:underline-offset-8
```

Use an explicit transition list, not `transition-colors`, so the focus ring does not fade in. Desktop items reserve a 44 px height; mobile rows are 56 px. The active underline is walnut at 1 px, offset 8 px; no background pill, box or icon is used.

**Form field** — implemented by `Input`, `Textarea`, `Select` and the shared `Field` wrapper:

```
min-h-11 w-full rounded-xs border border-field-border bg-white px-4 py-3
text-body text-charcoal placeholder:text-ink-muted focus-visible:outline-focus
```

Labels always visible above the field (`text-label uppercase text-charcoal`); errors use `text-error` and replace the helper message, while `aria-invalid` and `aria-describedby` connect the message to the control.

**Interactive card** — not implemented. Hairline border, warm shadow, no lift on mobile:

```
rounded-xs border border-line bg-white shadow-soft transition-shadow
duration-200 hover:shadow-lifted
```

Image zoom on hover is implemented as an opt-in `PhotoFrame zoomOnHover`: transform-only, ≤ 1.03 scale, 700 ms `--ease-out-soft`, matched by `group-focus-within:scale-[1.03]` and fully cancelled under reduced motion. It is enabled only where the media is a real navigation link (featured collections, space cards), plus the product gallery's main photograph at 1.02 since Phase 12.02 because its plate opens the viewer. Non-interactive imagery does not zoom; the Inspiration design studies lost their zoom in Phase 12.03 because their cards are not links.

**Tactile feedback (Phase 14.03).** Interactive elements share one small vocabulary and no hover-only state:

- **Underline draw** — `underline-draw` + a variant `underline-draw-on` (`group-hover:`, `focus-visible:` or `active:`). Use it on link labels that carry an underline on hover/focus instead of toggling `underline`; it is a background gradient, so it never shifts layout. Add the walnut tone alongside it (`group-hover:text-walnut-deep` etc.) where the surface is light, or sand on charcoal.
- **Arrow nudge** — put `group` on the link and `arrow-nudge arrow-nudge-<direction> text-walnut-deep` on the arrow. The CSS covers hover, focus-visible and active; do not add a separate `transition-colors` to the arrow (the nudge rule owns its transition).
- **Press parity** — every interactive surface names an `active:` state that matches or deepens its hover state (e.g. `active:bg-ivory-hover`, `active:bg-surface`, `active:text-sand active:decoration-sand`, `active:bg-white/15`). Hover is gated by Tailwind to hover-capable pointers, so a touch visitor only ever sees the `active`/focus state.
- **Cascade rule** — the arrow-nudge hover block must stay declared before the focus/active block in `globals.css`; equal specificity means the later rule wins, and `:active` has to beat `:hover` while the pointer is down.
- **Reduced motion** — `prefers-reduced-motion: reduce` removes all arrow movement and collapses the underline transition to an instant state; colour and underline remain as the non-motion feedback.

**Focus** — global `:focus-visible` draws a 2 px `--color-focus` outline with 2 px offset. Component transitions deliberately exclude `outline-color`, so the ring appears immediately rather than fading in over 200 ms. Because `--color-focus` is only 2.37:1 on charcoal, each `Button` variant names its own outline colour: light-surface variants use charcoal, the `inverse` variant uses ivory, and fields use walnut-deep. Any new dark-surface control must do the same rather than relying on the global default.

**Disabled** — 55% opacity, `cursor: not-allowed` from global CSS.

**Hover** — colour, shadow, underline and short arrow nudge only, 150–300 ms, `--ease-out-soft`. No scale bounces, no movement that could shift layout. Tailwind's hover variants are gated to hover-capable pointers, so touch devices do not receive sticky hover states, and every hover treatment has a focus/press counterpart (see Tactile feedback above).

---

## 6. Component library (implemented)

All components are Server Components in `src/components/ui/` — none use `"use client"`. Props are typed exports; class names are composed with the dependency-free `cn` helper in `src/lib/cn.ts`. The temporary showcase at `/design-system` renders every variant and state (noindex, unlinked, to be removed before launch).

| Component | File | Purpose | Key props |
|-----------|------|---------|-----------|
| `Button` | `Button.tsx` | Primary/secondary/accent/accentOnDark/inverse/inverseOutline/text actions; native button or `next/link` via `href` | `variant` (`primary` default, `secondary`, `accent`, `accentOnDark`, `inverse`, `inverseOutline`, `text`), `size` (`sm` 44 px, `md` 48 px, `lg` 56 px; ignored by the text variant, which always reserves 44 px), `loading`, `fullWidth`, `leadingIcon`, `trailingIcon`, `href`, native button props |
| `IconButton` | `IconButton.tsx` | Icon-only action with a required accessible name | `label` (required, maps to `aria-label`), `icon`, `variant` (`ghost` default, `ghost-inverse` for dark/photo surfaces, `solid`, `outline`), `size` (`sm` 44 px, `md` 48 px), native button props |
| `SocialIcon` | `SocialIcon.tsx` | Decorative inline brand glyph for verified social profiles, inheriting `currentColor` | `platform` (`instagram`, `facebook`, `tiktok`, `website`), `className` |
| `Container` | `Container.tsx` | Centred max-width wrapper with responsive gutter | `width` (`content` 72 rem default, `wide` 90 rem, `narrow` 48 rem), native div props |
| `SectionHeading` | `SectionHeading.tsx` | Eyebrow, title and optional description as one block | `eyebrow`, `eyebrowTone`, `title`, `description`, `align` (`left` default, `center`), `size` (`sm` → subheading, `md` default → section, `lg` → page), `as` (`h1`/`h2` default/`h3`), `id` |
| `Eyebrow` | `Eyebrow.tsx` | Uppercase label with accessible tones | `tone` (`walnut` default, `muted`, `sand` for charcoal surfaces, `charcoal` for sand/light accents), `as` (`p` default, `span`), `children` |
| `Divider` | `Divider.tsx` | Hairline separator | `orientation` (`horizontal` default, `vertical` with separator role) |
| `Field` | `Field.tsx` | Shared label, helper and error wrapper using a render prop | `id`, `label`, `required`, `helperText`, `error`, `children({ id, invalid, describedBy })`; exports `fieldControlClasses()` |
| `Input` | `Input.tsx` | Single-line text input with built-in label and messages | `id`, `label`, `helperText`, `error`, plus native input props |
| `Textarea` | `Textarea.tsx` | Multi-line input; `rows` defaults to 4 | Same as `Input`, plus native textarea props |
| `Select` | `Select.tsx` | Native select with typed options | `id`, `label`, `options` (`{ value, label, disabled? }[]`), `placeholder`, `helperText`, `error`, plus native select props |
| `FullBleedBand` | `FullBleedBand.tsx` | Full-width editorial image band between chapters: `4/3 → sm:2/1 → lg:21/9` (max 45 rem) figure, manifest photograph with mask reveal and scroll drift, charcoal scrims and a bottom-left ivory serif `figcaption` inside `Container` | `band` (`EditorialBand`: `assetId`, `focalPoint`, `line`), `className` |

Behaviour rules:

- `Button` with `href` renders `next/link`; use it only for navigation. Use the native button form for actions. Default `type` is `button`, never an implicit submit. The component sets Manrope explicitly so buttons stay in the interface typeface in any context.
- `variant="inverse"` exists for charcoal surfaces (ivory fill, charcoal label, ivory focus ring). It is not a light-surface style; use `primary` there. `inverseOutline` is its outlined companion, and `accentOnDark` is the walnut accent action with an ivory focus ring for use over the hero photograph; it exists because the normal accent ring (charcoal) measured only 1.87–2.17:1 against the photograph.
- Do not override a variant's colours through `className`. `cn` joins strings without resolving Tailwind conflicts, so the stylesheet order decides the winner. Add a named variant or tone to the component instead, as `inverse` and `sand` were added in Phase 04.05.
- `loading` disables the control, sets `aria-busy="true"` and shows a 16 px spinner that stops under reduced motion. A loading link also sets `aria-disabled`, blocks pointer interaction and prevents keyboard activation until loading ends.
- `IconButton` cannot be rendered without `label`; the label is the accessible name.
- `Input`, `Textarea` and `Select` require `id` and `label`. The label is associated with `htmlFor`; `error` replaces the helper text and wires `aria-invalid` plus `aria-describedby`; `required` adds the native attribute and a decorative `aria-hidden` asterisk.
- `Select` accepts an optional placeholder rendered as an empty-value option, so native validation works when the control is `required`. Its right padding is widened to 40 px to keep long option text clear of the native arrow.
- Do not wrap these fields in another `<label>` and do not pass raw hex values through `className`; use `className` only for layout or one-off geometry.

---

## 7. Global defaults implemented

In `@layer base`:

- `body`: ivory background, charcoal text, Manrope, 16 px/1.7.
- Headings `h1–h6`: Cormorant Garamond, weight 500, tight leading, balanced wrapping.
- Links: inherit colour, 1 px underline offset support, colour transition to walnut-deep on hover.
- Buttons: inherited font, pointer cursor, disabled state.
- Text inputs/selects/textareas: white surface, 1 px `--color-field-border`, 2 px radius, hover border, inherited font.
- Checkboxes/radios: walnut accent colour.
- Placeholders: ink-muted.
- `:focus-visible`: 2 px walnut-deep outline with offset.
- Selection: walnut background, white text.
- Horizontal rules: `--color-line` hairline.
- Images/videos: responsive max-width, automatic height.
- Smooth scrolling only when reduced motion is not requested; global reduced-motion collapse.
- Page-level `color-scheme: light` and `theme-color` `#F5F1E9`.

Box sizing and margin resets come from Tailwind Preflight and are not duplicated.

---

## 8. Status

| Item | Status |
|------|--------|
| Colour tokens and supporting palette | Implemented |
| Cormorant Garamond + Manrope via `next/font` | Implemented |
| Fluid type scale | Implemented |
| Spacing, gutter, section, container tokens | Implemented |
| Radius, border, shadow, motion, breakpoint tokens | Implemented |
| Global base styles, focus, reduced motion | Implemented |
| Button, IconButton, Container, SectionHeading, Eyebrow, Divider | Implemented |
| Field, Input, Textarea, Select | Implemented |
| Temporary `/design-system` showcase | Implemented — noindex, unlinked, remove before launch |
| Interactive card | Planned |
| Site header, wordmark and desktop navigation | Implemented (Phase 03.01) |
| Overlay header on `/` (fixed, transparent → ivory at 12 px, inverse tones, no-JS fallback) | Implemented (Phase 08.05A) |
| Mobile navigation disclosure | Implemented (Phase 03.01) |
| Site footer | Implemented (Phase 03.02) |
| Homepage hero | Implemented (Phase 04.01); full-bleed recomposition (Phase 08.05A) |
| Featured collections section | Implemented (Phase 04.02) |
| Collection placeholder artwork (SVG, token-only) | Implemented (Phase 04.02) |
| Signature furniture section | Implemented (Phase 04.03) |
| Signature highlight artwork (SVG, token-only) | Implemented (Phase 04.03) |
| Craftsmanship and brand-story section | Implemented (Phase 04.04) |
| Craftsmanship story artwork (SVG, token-only) | Implemented (Phase 04.04) |
| Custom furniture invitation | Implemented (Phase 04.05) |
| Inverse button variant and sand eyebrow tone | Implemented (Phase 04.05) |
| `accentOnDark` button variant for the overlay header | Implemented (Phase 08.05A); the hero eyebrow and its `ivory` tone were removed in the pre-launch copy refinement |
| Full homepage composition (five sections + frame) | Implemented and audited (Phase 04.06) |
| Furniture catalogue landing page | Implemented and audited (Phase 05.01; discovery refined 08.04) |
| Catalogue showroom artwork and a sticky, scroll-aware room strip | Implemented (Phases 05.01, 08.04) |
| Catalogue made-to-order collection (15 pieces, per-piece enquiry) | Implemented (Phase 14.06); replaces the Phase 05.01 empty-catalogue status block |
| Custom furniture page (five sections) | Implemented and audited (Phase 05.02) |
| WhatsApp enquiry action with contact-pending state | Implemented (Phase 05.02); active since Phase 05.04 with the verified number |
| Sand closing band and charcoal eyebrow tone | Implemented (Phase 05.02) |
| Our Craft page (five sections) | Implemented and audited (Phase 05.03) |
| Charcoal perspective band with ruled themes | Implemented (Phase 05.03) |
| Surface spaces band reusing collection figures | Implemented (Phase 05.03) |
| Ivory typographic closing with ruled link rows | Implemented (Phase 05.03) |
| Our Craft interior-study artwork (SVG, token-only) | Implemented (Phase 05.03) |
| Contact page (intro, details, enquiries, conditional social, two-tone close) | Implemented and audited (Phase 05.04) |
| Ruled contact directory with WhatsApp, telephone and address | Implemented (Phase 05.04) |
| Contained two-tone sand/charcoal closing panel | Implemented (Phase 05.04) |
| PhotoFrame primitive and 18-position asset manifest | Implemented (Phase 06.01); all 18 images supplied (Phase 06.02); `parallax` opt-in added (Phase 14.02) |
| `FullBleedBand` editorial bands on `/`, `/custom-furniture`, `/about` | Implemented (Phase 14.02) |
| Mask reveal (`ImageReveal variant="mask"`, `--animate-mask`) | Implemented (Phase 14.02) |
| CSS scroll-driven depth (`.parallax-media`, `.parallax-hero`, `md`+ and no-preference only) | Implemented (Phase 14.02) |
| `underline-draw` / `underline-draw-on` underline utilities | Implemented (Phase 14.03) |
| `.arrow-nudge-right/left/up/down/diag` directional arrow nudges | Implemented (Phase 14.03) |
| Hover/focus/press parity and `active:` press states across nav, rows, cards, footer, contact, social and gallery | Implemented (Phase 14.03) |
| 60 ms item stagger on `CustomFurnitureSteps` and `AboutOffers` | Implemented (Phase 14.03) |
| Homepage photography | Implemented (Phases 04.01–04.04; photographs supplied Phase 06.02) |
| Remaining homepage sections | None — the homepage is complete |
| Hero entrance animation (CSS, reduced-motion safe) | Removed (Phase 08.05A) — the hero photograph and copy now paint immediately |
| Page-intro entrance animations (CSS, reduced-motion safe) | Implemented (Phases 05.01–05.04) |
| Centralised Motion config and `Reveal`/`ImageReveal` scroll reveals | Implemented (Phase 07.01) |
| Opt-in hover image zoom on linked collection/space media | Implemented (Phase 07.01) |
| Mobile-menu opacity/visibility transition and button active feedback | Implemented (Phase 07.01) |
| Component contrast, target-size and responsive audit | Implemented (Phase 02.03) |
| Header, navigation, menu and footer audit | Implemented (Phases 03.01–03.04) |
| Contrast audit of composed pages | Implemented (Phases 04.06, 05.01–05.05); hero re-audited with glyph-masked sampling (Phase 08.05) |
| Full-site navigation, contact, responsive, accessibility and SEO audit | Implemented (Phase 05.05); repeated after the full-bleed hero (Phase 08.05) |
| Brand monogram, `favicon.ico` (16/32/48) and `apple-icon.png` (180) | Implemented (Phase 09.01) |
| Open Graph image (1200×630, hero photograph + brand type) | Implemented (Phase 09.01) |
| Per-route titles, descriptions, canonicals and social metadata | Implemented (Phase 09.01) |
| `sitemap.xml` and `robots.txt` | Implemented (Phase 09.01) |
| Automated component/a11y tests | Not set up — manual browser checks are the current baseline |

---

## 9. Phase 02.03 audit

### Method

The `/design-system` route was rendered in Chrome at **360, 390, 768, 1024 and 1440 px** using DevTools viewport emulation. Measured: horizontal overflow, gutters, heading sizes, interactive target sizes, computed text/background colours, keyboard focus order and ring colours, hover states with a real pointer, and `prefers-reduced-motion: reduce`. Findings were checked against the actual computed styles rather than the class strings alone.

### Findings and refinements

| Finding | Refinement |
|---------|------------|
| Text-variant buttons exposed only a 13 px-high hit area | The text variant now reserves a 44 px-high target (`min-h-11 px-0 py-0`) with unchanged visual appearance |
| Focus rings faded in over 200 ms because `transition-colors` includes `outline-color` | Component transitions now name only `color`, `background-color`, `border-color` (plus `text-decoration-color` on buttons); focus rings appear immediately |
| Long option labels could crowd the native select arrow | Selects reserve 40 px right padding; the native arrow is retained for cross-browser reliability |
| Showcase block descriptions ran up to 1080 px wide at desktop | Descriptions are capped at `max-w-prose` (~65 ch) |
| A loading link could still be activated with the keyboard | Loading links now cancel activation until loading ends |
| Text inside components could inherit a serif parent context | `Button`, `Eyebrow` and field labels set Manrope explicitly |
| Showcase size row bottom-aligned the smaller text button | Rows align items on their centre line |

No changes were made to the palette, type scale, radius, shadows or spacing tokens. The visual direction — warm ivory, charcoal ink, restrained walnut, Cormorant display type — is unchanged.

### Contrast (measured on the rendered components)

| Pair | Ratio | Result |
|------|-------|--------|
| Primary button ivory on charcoal | 14.22:1 | Pass |
| Secondary button charcoal on white panel | 16.01:1 | Pass |
| Accent button white on walnut | 4.77:1 | Pass for normal text |
| Text button walnut-deep on white | 6.68:1 | Pass (5.93:1 on ivory) |
| Solid icon button ivory on charcoal | 14.22:1 | Pass |
| Field label charcoal on white | 16.01:1 | Pass |
| Helper text ink-muted on white | 6.05:1 | Pass (5.37:1 on ivory) |
| Error text error on white | 7.65:1 | Pass (6.79:1 on ivory) |
| Eyebrow walnut-deep on surface | 5.52:1 | Pass |
| Field border vs white | 3.7:1 | Pass for non-text UI |

### Accessibility decisions

- Focus rings: buttons and icon buttons use a charcoal 2 px ring with 2 px offset on ivory/white; fields use walnut-deep, and invalid fields use the error colour. Rings are drawn outside the control, so the charcoal-ring/ivory-page contrast is 14.22:1.
- Disabled controls are removed from keyboard focus by the native `disabled` attribute; loading buttons are disabled. Disabled opacity is 55%.
- Icon-only controls require `label`, which becomes `aria-label`.
- Field labels are persistent and associated with `htmlFor`; helper/error text is linked through `aria-describedby`; invalid controls expose `aria-invalid="true"`.
- Reduced-motion emulation measured animation and transition durations of 0.01 ms and a single iteration. The spinner is additionally marked `motion-reduce:animate-none`, and `aria-busy` communicates the loading state without motion.
- Hover styling is gated to hover-capable pointers; touch users do not get sticky hover colours.

### Responsive verification

| Viewport | Page gutter | H1 size | Horizontal overflow | Targets below 44 px |
|----------|-------------|---------|---------------------|---------------------|
| 360 px | 20 px | 36.6 px | None (`scrollWidth` = 360) | None |
| 390 px | 20.3 px | 37.3 px | None | None |
| 768 px | 25.9 px | 47.2 px | None | None |
| 1024 px | 29.8 px | 53.8 px | None | None |
| 1440 px | 36 px | 60 px | None | None |

Buttons wrap without clipping, labels and error messages wrap naturally, headings balance without awkward single-word lines, form fields collapse to one column below `md`, and the two-column heading/form grids hold at tablet and desktop.

### Remaining limitations

- There is no automated visual-regression or axe test suite; this audit is manual plus computed-style measurement.
- The native select arrow varies in appearance by browser and OS. It is intentionally retained rather than replaced with a custom control, and the 40 px right padding prevents text collision.
- The charcoal focus ring is calibrated for ivory/white surfaces; dark-surface components must name an ivory ring themselves (the `inverse` Button variant and footer links do). Since Phase 04.05 each Button variant owns its outline colour.
- The text button is a standalone action with a 44 px hit area; inline links in prose should keep ordinary link styling instead.
- The Next.js development-tools badge overlays the showcase while `next dev` runs; it is tooling, not page UI, and does not appear in production.
- At viewports below a container's max width, content/wide/narrow converge on the available width; the showcase notes this rather than faking a difference.

---

## 10. Header and navigation (Phase 03.01; overlay on `/` since Phase 08.05A)

### Structure and visual language

- A single `<header>` banner across every route. On `/` it is `fixed` and transparent over the full-bleed hero for the first 12 px of scroll, then transitions (300 ms, colours only) to the same surface used elsewhere. Every other route keeps the sticky `<header>`: Warm Ivory surface, 1 px `border-line` bottom edge, no shadow, no gradient. Fixed height of 5 rem (mobile) and 6 rem (`lg`+), so neither scroll nor the mode switch shifts the page.
- Left: the typographic wordmark. "ABITIM" in Cormorant Garamond, uppercase, `text-section`, `tracking-[0.16em]`, charcoal; beneath it "LUXURY FURNITURE ENTERPRISE" in Manrope, uppercase, `text-label`, `text-ink-muted`. The lockup is type only — no drawn logo or tagline; the separate browser monogram in section 26 is derived from the same letterforms and palette. The lockup is isolated in `Wordmark` so a supplied logo can replace it without changing header layout; it carries `default`, `inverse` and `overlay` tones.
- From `lg`: a three-column grid — wordmark, a flexible centre column holding the five-item primary navigation, and the accent action right-aligned. The links spread evenly across the centre column (`justify-between`), keeping a steady 2 rem clear space from the wordmark and from the action at 1024 px and 53–59 px between links at 1280–1920 px.
- Right (desktop): one accent `Button` — "Enquire" — in the existing accent style. Since Phase 12.05 the primary navigation no longer repeats Contact, because Enquire opens the same page; the CTA is the only filled element in the bar and is deliberately the sole call to action, and no phone, WhatsApp or address details are shown because none have been supplied. Over the hero the action uses `accentOnDark` (walnut fill, ivory focus ring).
- Below `lg`: a single `IconButton` with a lucide Menu/X icon. The header stays one compact row; the wordmark remains at its full readable size. Over the hero it uses `ghost-inverse`.

### Overlay mode (homepage only, Phase 08.05A)

- **State.** `Header` is a client component. A module-level scroll subscription (`subscribeToScroll` buffered through `useSyncExternalStore`, with a server snapshot of "not scrolled") flips `isOverlay` at 12 px; the initial HTML is therefore the transparent state on `/` and the server and client agree, so there is no hydration mismatch and no layout shift.
- **Tones.** From the same boolean, the wordmark switches to `overlay` (ivory both lines), the desktop links and mobile toggle to an inverse (ivory) tone, and the CTA to `accentOnDark`. Solid mode restores charcoal, `ink-muted`, walnut-deep current state and the standard `accent` button. No colour override is applied through `className`.
- **No-JS fallback.** A `<noscript>` rule in the root layout forces `header[data-overlay]` to the ivory surface with `border-line`, repaints its links and toggle charcoal, and sets a charcoal focus outline. Without JavaScript the header is the solid ivory bar, never ivory text on a light photograph.
- **Transition.** Only `background-color`, `border-color` and `color` animate (`transition-colors duration-300`); `motion-reduce:transition-none` removes the transition. Position and height are static within each mode, so the switch cannot shift the page.

### Desktop navigation

- `<nav aria-label="Primary">` → a full-width `<ul>` of five `NavLink`s: Home, Collections, Inspiration, Custom Furniture, Our Craft, spread across the centre column with `justify-between` and kept on one line with `whitespace-nowrap`. Contact was removed in Phase 12.05 because Enquire already opens `/contact`; the footer and sitemap still carry it. Manrope `text-label`, uppercase, charcoal, 44 px minimum height, 20 px gaps (32 px at `xl`).
- Current page: `aria-current="page"` from `usePathname`; styling is keyed to that attribute — walnut-deep text plus a 1 px walnut underline offset 8 px. Because state and styling share one source, they cannot diverge.
- Hover changes text and underline colour only. Focus uses the global charcoal ring at 4 px offset. Transitions name `color` and `text-decoration-color` explicitly.

### Mobile navigation

- The toggle's accessible name changes with state (`Open menu`/`Close menu`) and it exposes `aria-expanded` and `aria-controls`. It is 44 px on touch.
- The panel is an absolute disclosure anchored under the header, capped to the viewport and independently scrollable. Its ivory surface meets the page with the same hairline border and the soft shadow token; it is a full-width sheet, not a floating card.
- Links are five 56 px Cormorant `text-subheading` rows divided by hairlines — an editorial list rather than a compressed app menu. Phase 12.05 removed Contact here too, because Enquire already opens `/contact`, so the menu and desktop primary navigation now list the same destinations. The accent "Enquire" button closes the row with a full-width action.
- Open behaviour: body scroll locks, `#main-content` becomes `inert`, focus stays on the toggle. Close: link selection, the toggle, Escape (focus returns to the toggle) or crossing to `lg` via `matchMedia`. The panel uses the `hidden` attribute when closed, so it is absent from the accessibility tree and cannot receive focus.
- Only colour transitions are used. Under `prefers-reduced-motion` the global reset reduces them to 0.01 ms.

### Accessibility

- One banner landmark; `nav` landmarks are named "Primary" and "Mobile".
- Skip link: visually hidden until focused, 44 px target, jumps to `#main-content` on both existing pages.
- Measured contrast on the solid header: nav link 5.93:1 (charcoal on ivory), accent CTA 4.77:1 (white on walnut), icon button 14.22:1.
- Measured contrast over the hero photograph (Phase 08.05A; re-measured in Phase 08.05): nav 5.63–13.25:1, wordmark 7.20–11.52:1 and the `accentOnDark` label 4.77:1 (white on walnut) across the eight widths; its ivory focus ring measured 6.56–7.5:1 against the photograph.
- All header targets are ≥44 × 44 px at every tested width.

### Responsive behaviour

Verified at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, no overlap between wordmark, nav and action, desktop navigation appears at 1024 px where the five labels measure their natural widths with even 24–28 px gaps (scrollbar-dependent), and the mobile header height stays at 80 px. Details are in the Phase 03.01 audit notes below; the Phase 12.05 measurements are in PROJECT_SPEC §50.

### Phase 03.01 audit summary

The header was rendered in Chrome at the five widths with DevTools viewport emulation and exercised with real keyboard events:

- No horizontal overflow at any width; `scrollWidth` equalled the viewport.
- Desktop nav and CTA did not overlap the wordmark; all five links and the CTA cleared 44 px.
- Mobile toggle: Enter and Space opened the panel, `aria-expanded` flipped to `true`, body overflow was `hidden`, `main` was inert; selecting a link and pressing Escape both closed it, and Escape returned focus to the toggle.
- Tab order entered the panel at "Home" with a visible 2 px walnut-deep ring; only `color` was transitioning, so the ring appeared immediately.
- Reduced motion collapsed transitions to 0.01 ms.
- Sticky behaviour: at 400 px scroll the header top remained 0 with no height change.

---

## 11. Footer (Phase 03.02)

### Surface and type

- **Inverse surface:** full-bleed `bg-charcoal` (`#24211E`) with `text-ivory`. The footer closes the ivory page; since Phase 04.05 the homepage's custom furniture invitation (section 16) uses the same ground directly above it, separated by the footer's `border-line`. No gradient, imagery, shadow or decorative rule is used.
- **Text colours:** body and links are ivory (14.22:1 on charcoal); secondary copy, column labels and the copyright line are sand (10.14:1). Walnut is not used for small text on charcoal (3.36:1) and is reserved for the header accents and light surfaces.
- **Wordmark:** the same `Wordmark` component with `tone="inverse"` — ivory "ABITIM", sand supporting line. The component's default tone is unchanged for the header, so the brand lockup stays a single implementation.
- **Rules:** the footer meets the page with `border-line`; the bottom bar uses a 1 px `border-ivory/15` rule. These are the only lines in the block.

### Layout

- One `Container` with `py-section-sm` (40–72 px) keeps footer content aligned to the header's 72 rem measure.
- Desktop is a 12-column grid: brand 5, navigation 4, enquiries 3, with a 40 px gap. The two navigation groups share the 4-column area at 32 px gaps.
- At `md`, the brand spans the full row and the navigation/enquiry blocks sit side by side. Below `md`, sections stack with 48 px gaps, while the two navigation groups remain side by side in two equal columns to avoid a long single list.
- Brand description is capped at `max-w-sm`; enquiry copy at `max-w-xs`; both wrap naturally without affecting column widths.

### Links and interaction

- Footer links are Manrope `text-small`, ivory, underlined at rest with sand at 30% opacity, and change to solid sand on hover. The persistent underline means hover is never the only affordance.
- Each link is at least 44 × 44 px (`min-h-11 min-w-11`) with 4 px between rows, so short labels such as "Home" still meet the target size.
- Focus uses a 2 px ivory outline at 2 px offset. The global walnut-deep focus colour is overridden because it is only 2.37:1 against charcoal.
- The "Enquire" action is a text link in `text-button` rather than a filled button, keeping the footer quieter than the header while preserving one clear enquiry path.
- "Back to top" links to `#top` on `<body>`. The global smooth scroll is disabled by the reduced-motion reset, and the link is a 44 px target.

### Structure and content rules

- One `<footer>` contentinfo landmark and one `<nav aria-label="Footer">`, split into Explore and Furniture groups; headings are `<h2>` in Manrope `text-label` sand.
- The six links come from the shared navigation list: Home, Inspiration, Our Craft and Contact under Explore; Collections and Custom Furniture under Furniture. No category-level links are shown because no category routes exist.
- Enquiries show a neutral invitation and the `/contact` link. The footer deliberately does not duplicate the phone number or address; those verified details live on the Contact page. Verified social profiles render as a row of 44 px icon-only links beneath the brand description: the Instagram profile (`https://www.instagram.com/abitimluxury/`) is live, and TikTok or Facebook appear automatically when their URLs are configured. Each icon link carries an accessible name ("Abitim on Instagram (opens in a new tab)"), a 20 px `SocialIcon` in ivory, and the `ghost-inverse`-style hover and ivory focus ring; the list's `-ml-3` offset aligns the glyph with the wordmark edge. No unconfigured profile or placeholder icon is shown.
- One imagery disclosure (Phase 12.01) sits above the bottom bar: a single `text-small` sand sentence stating that some imagery is AI-generated for illustration and does not necessarily represent Abitim's workshop, staff or available furniture. It is capped at `max-w-3xl`, wraps naturally at 360 px and stays subordinate to the wordmark, links and enquiry block; it adds no badge, icon, per-image caption or new component. The Inspiration page's conceptual-design disclaimer is unchanged.
- The copyright year is server-rendered from a `"use cache"` + `cacheLife("max")` function, as required by Next.js 16 Cache Components. It is not a client component and ships no extra JavaScript.

### Phase 03.02 audit summary

Rendered in Chrome at 360, 390, 768, 1024 and 1440 px:

- No horizontal overflow; the footer matched the viewport at every width.
- Grid resolved to one column below 768, two columns at 768 with the brand full width, and five/ four/three 12-column spans at 1024 and 1440 with all areas on one row.
- Every interactive target measured at least 44 px on both axes; links were 44 px high and short labels were widened to 44 px.
- Keyboard focus on a footer link drew a 2 px solid ivory ring at 2 px offset; only `color` and `text-decoration-color` transition, so the ring appears instantly.
- Pointer hover confirmed sand text and decoration.
- Back to top moved the document to `scrollY: 0` and set the `#top` hash.
- Under `prefers-reduced-motion: reduce`, transitions collapsed to 0.01 ms and scroll behaviour became `auto`.
- The design-system route renders exactly one footer landmark and no overflow after its internal footer strip became a `<div>`.

---

## 12. Homepage hero (Phase 04.01; full-bleed recomposition 08.05A)

The first implemented page composition and the reference for how future sections use the system. Phase 08.05A replaced the split editorial layout with one full-bleed photographic panel while keeping every word of copy.

**Visual language.** A single photographic panel edge to edge, charcoal scrims for legibility, ivory and sand display type and two inverse actions. No ivory margin, card, shadow or badge; the header floats over the photograph and the rest of the page begins beneath the hero.

**Composition.** The section is `relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-charcoal`, so since Phase 11.02 it occupies the full viewport at every breakpoint instead of the previous 80–86 svh peek at the next section. The media is an `absolute inset-0 -z-10` layer, so it reaches the top of the viewport under the fixed header. Copy sits in the shared `Container`, bottom-left, capped at `max-w-2xl`, with asymmetric padding (`pb-6 pt-28` → `sm:pb-14 sm:pt-36` → `lg:pb-14 lg:pt-32`) so the block clears the header on short phones while staying anchored low on tall ones. The three-line headline is the first element — the "Nigerian furniture workshop" eyebrow and its 40 px ivory hairline were removed in the pre-launch copy refinement — followed by a hairline rule and the supporting paragraph with the two actions.

**Typography.** The headline uses `text-page` (rising to `text-hero` from `sm`) on three deliberate lines: "Furniture for", "the spaces you", "call home." The first two lines are ivory and the last is sand, with no eyebrow above them. Supporting copy is `text-lead` ivory at a `max-w-md` measure; buttons use the existing `text-button` style.

**Readability over the photograph.** Charcoal only, all scrims `aria-hidden`: a header-only top gradient, a multi-stop phone curtain through the copy zone (charcoal 0.88 → 0.71 → 0.59 → 0.16 → transparent), a bottom-to-top gradient at tablet plus a left-weighted `md` scrim over the copy column, and a left-weighted gradient from `lg` so the furniture stays clear. No blur, duotone, heavy black plate or text panel. Glyph-masked production contrast re-measured at eight widths in Phase 08.05: `h1` 3.75–6.78:1 (large text), description 4.90–8.82:1, and the two action labels 5.03–14.22:1; the since-removed eyebrow measured 4.95–8.32:1. The audit deepened the tablet copy-side scrim and the `lg` mid-stop after the 768 px eyebrow and 1920 px description fell below AA; both clear it with the furniture side unaffected, and the scrims are unchanged now that the eyebrow is gone.

**Actions.** One ivory `Button` ("Explore furniture", `inverse`, `/furniture`) and one `inverseOutline` `WhatsAppEnquiryAction` ("Discuss a furniture project", direct WhatsApp), both `size="md"` with `whitespace-nowrap`. Below `sm` both stretch full width and stack; from `sm` they sit inline with a 16 px gap and measure 199 and 285 px (48 px tall) without wrapping. The internal destination remains `/furniture`; the secondary opens the verified number in a new tab.

**Media.** `HeroMedia` renders one `next/image` from the manifest (`hero/home-hero-living-poster.jpeg`) with `fill`, `sizes="100vw"`, `quality={80}`, `object-cover`, eager loading and `fetchPriority="high"`. `object-position` is `62% 50%` on phones, `60% 58%` from `md` and `60% 62%` from `lg`, identical on the still and the film. The still is the opening frame of the installed hero film — a wide 16:9 workshop shot of a craftsman planing a chair at a bench, composed right of centre with the workshop wall calm on the left; the phone band keeps him, the bench and the chair crest in the right-hand focus. Since Phase 14.07 the poster is literally the film's first frame (extracted losslessly at t=0, Lanczos3-resampled to 2560×1440 q90 progressive JPEG), so it carries the film's opening widescreen matte (69–70 px black bands top and bottom of 720, about 9.6%) that the film retracts to full bleed by ~2.05 s: the still and the film's opening frames are identical, and the 700 ms fade-in is invisible. Static visitors (reduced motion, save-data, no-JS) therefore see the letterboxed opening frame, as the film's own first 1.6 s is letterboxed. Since Phase 14.01 `HeroVideo` layers `hero/home-hero-living.mp4` over the still inside the same wrapper: a 10.03 s seamless loop (1280×720, H.264, 4.3 MB, no audio) of workshop footage — planing, sanding and brushing close-ups — after the letterboxed opening shot. The still remains the LCP element and permanent fallback; the client leaf mounts the muted, looping, inline, `aria-hidden`, non-focusable `<video>` only after hydration when motion is welcome and `saveData` is off, fades it in over 700 ms once playing, pauses it when the document is hidden or the hero leaves the viewport, and unmounts on error. Reduced-motion and data-saving loads request zero video bytes. Standing Nigerian representation guidelines are recorded in [PROJECT_SPEC.md](./PROJECT_SPEC.md) section 15.

**Motion.** The headline and photograph still paint in their final state with no entrance. Since Phase 14.01 only the supporting paragraph and action row settle in with CSS `motion-safe:animate-rise` (100 ms and 200 ms delays, no JavaScript; nothing runs under reduced motion), and the hero film fades in over 700 ms once playing. The only other motion around it is the header's 300 ms colour transition, which the reduced-motion reset removes.

**Responsive verification.** Production at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, CLS 0, and since Phase 11.02 the hero measures exactly the viewport height at every width (640/844/932/1024/768/800/900/1080 px), with the WhatsApp action's bottom edge 24–56 px above the fold and fully in view. The same eight-width run was repeated after the eyebrow removal with identical results — full-viewport hero, actions in view, no overflow, no shifts, no console or request errors. The image is served through the optimiser at 640–1920 px and the actions remain ≥44 px and usable. Since Phase 14.07 the hero master is 2560×1440, Lanczos3-resampled from the film's 1280×720 first frame, so it covers the 1920 px slot without browser-side upscaling (the earlier 1790×2240 master, the Phase 11.01A craftsman still and 80–86 svh heights are recorded in PROJECT_SPEC §32/§45/§58). Phase 14.01 repeated the eight-width check with the film playing: hero height still equalled the viewport, CLS stayed 0, the video played muted/looping/inline (1280×720 since the 2026-12-28 film swap) with opacity 1 and `aria-hidden`, both actions stayed in view, reduced-motion and save-data emulation mounted no video and made zero MP4 requests, and the keyboard walk to the hero CTA and the no-JavaScript hero were unchanged (§52).

---

## 13. Featured collections (Phase 04.02)

The second homepage composition and the reference for category showcases without e-commerce chrome.

**Visual language.** Ivory ground, charcoal type, a walnut-deep index and a single full-bleed hairline rule at the section's top edge. Entries are image + text only: no card borders, shadows, gradients, badges, pills, icons or hover lift. The sand placeholder fields match the hero's media treatment, with the same ivory "Image placeholder" chip and 2 px radius.

**Composition.** The intro is a 12-column editorial split: eyebrow and `h2` on the left (six columns at `md`, seven at `lg`), the supporting sentence on the right (columns 9–12 at `lg`), bottom-aligned so the two blocks share a baseline. The entries form one portrait feature in seven columns with two 4:3 entries stacked in five. Below `lg` the feature spans the full width (16:10 at tablet, 4:5 on phones), then the compact entries pair side by side at `md` and stack below that. Spacing is 40–72 px section padding on mobile and 64–120 px from `lg`; gaps are 32 px at `md` and 48 px from `lg`.

**Typography.** `SectionHeading` renders the eyebrow in Manrope `text-label` walnut-deep and the heading in Cormorant `text-section` (28.6 → 44 px). The feature title is `text-section`; compact titles are `text-subheading` (20.2 → 24 px). Descriptions use `text-body` (feature) and `text-small` (compact) in ink-muted. A two-digit index in `text-label` walnut-deep sits beside each title and is hidden from assistive technology.

**Colour and contrast (measured).** Charcoal headings on ivory = 14.22:1. Ink-muted descriptions = 5.37:1. Walnut-deep index, eyebrow and hover link = 5.93:1. Placeholder chip charcoal on ivory = 14.22:1. The hairline uses `--color-line`; hover strengthens the figure border to `--color-line-strong`.

**Links.** Each entry is a single stretched link: the `h3` anchor contains an `aria-hidden` `<span class="absolute inset-0" />` overlay covering the whole entry. It is a real element rather than a `::after` pseudo-element because Chromium's layout-shift tracker reports pseudo boxes as anonymous shifts while scrolling (Phase 12.01); geometry, hover, focus and the whole-card click target are identical. Visible titles carry an `sr-only` "— view this room in the catalogue" suffix. Every entry targets its room anchor in the `/furniture` catalogue (`/furniture#living-room`, `#dining`, `#bedroom-storage`) rather than a fabricated category page. Hover and keyboard focus add an underline (walnut-deep text, line-strong decoration); focus also draws the standard 2 px outline. The link is never colour-only.

**Media.** `CollectionMedia` renders motif-specific line artwork inside fixed-ratio figures: a sofa and side table, a dining table and chairs, or a bed and wardrobe over the shared sand wall/floor line study. All strokes and fills use palette tokens. Each figure is named by its `sr-only` caption, which explains that final photography will show Abitim furniture in a contemporary Nigerian setting. Final asset specifications for the 3:4 feature and 4:3 entries are in [PROJECT_SPEC.md](./PROJECT_SPEC.md) section 16.

**Motion.** No entrance animation and no JavaScript. Only border colour and link colour/underline transition over 200 ms, gated by the global reduced-motion reset.

**Responsive verification.** Inspected at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, no awkward text wrapping, figures 240–813 px tall by breakpoint, and CLS 0.

---

## 14. Signature furniture (Phase 04.03)

The third homepage composition: a furniture highlight list that stays editorial and avoids product-card chrome.

**Visual language.** Ivory ground with a full-bleed hairline rule at the section's top edge, matching the collections transition. Each row is image + type only — no cards, borders around entries, backgrounds behind text, shadows, gradients, badges, prices or icons. Between rows, a single `divide-line` hairline separates the entries. The warm sand artwork fields reuse the hero and collections media treatment, including the ivory chip and 2 px radius.

**Composition.** The intro repeats the collections split: eyebrow and `h2` left (six columns at `md`, seven at `lg`), supporting sentence right (columns 9–12), bottom-aligned. Four rows follow in a `<ul>` separated by hairlines. Below `lg` every row stacks image then copy; from `lg` rows alternate — odd rows put a 4:3 image in columns 1–7 with copy in columns 9–12, even rows put a square image in columns 7–12 with copy in columns 1–4, vertically centred. Section padding is 40–72 px on mobile and 64–120 px from `lg`; row padding is 40 px on mobile and 48 px from `md`; column gap is 48 px at `lg`.

**Typography.** The `SectionHeading` eyebrow is Manrope `text-label` in walnut-deep; the section `h2` is Cormorant `text-section` (28.6 → 44 px). Each row index is `text-label` walnut-deep and hidden from assistive technology. Row titles use `text-section` in charcoal — deliberately larger than the compact collection titles, because these are single-piece highlights rather than a dense grid. Descriptions are `text-body` ink-muted at a 24 rem measure.

**Colour and contrast (measured tokens).** Charcoal headings on ivory = 14.22:1. Ink-muted descriptions = 5.37:1. Walnut-deep index and eyebrow = 5.93:1. "Conceptual artwork" chip charcoal on ivory = 14.22:1. Hairlines use `--color-line`.

**Media.** `SignatureMedia` renders motif-specific line artwork in fixed-ratio figures: a lounge chair with a floor lamp, a dining table under two pendant lights, a four-panel wardrobe with an arched mirror, and an arched sideboard under a large circle. All strokes and fills use palette tokens; the floor tint is walnut at 10%. Each figure carries a visible ivory chip labelled "Conceptual artwork" and is named by an `sr-only` caption stating that final photography will show Abitim furniture in a contemporary Nigerian setting. The label differs from the collections' "Image placeholder" because these are furniture concepts, not category photography. Final asset specifications are in [PROJECT_SPEC.md](./PROJECT_SPEC.md) section 17.

**Non-interaction.** Rows contain no links, buttons or hover behaviour. There is no product, category or highlight detail route yet, so headings stay plain text rather than pointing at fake destinations. When a detail route exists, an optional `href` per data entry can make a row a stretched link using the collections pattern.

**Motion.** None beyond the page's global systems. There is no entrance animation, no client JavaScript and no section-level transition; nothing can shift layout, and there are no focusable elements inside the section.

**Responsive verification.** Inspected at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, section `h2` and row titles 28.6 → 44 px, media 4:3 at every width below `lg` and alternating 4:3 / 1:1 from `lg`, DOM order image → copy at every width, CLS 0, and no console errors.

---

## 15. Craftsmanship story (Phase 04.04)

The fourth homepage composition: a quiet philosophy section that gives the page an emotional pause after the furniture showcase.

**Visual language.** Ivory ground with the same full-bleed hairline top rule as the sections above. The section is carried by one supplied workshop photograph (a Nigerian craftsman sanding a chair crest rail), an editorial heading, two short paragraphs and a closing serif line above a hairline. No cards, badges, icons, shadows or gradients; no CTA or link. The media keeps the sand-bordered 4:5 frame established in the signature section.

**Composition.** From `lg`, a 12-column grid: media in columns 1–6 at 4:5, text in columns 8–12 with column 7 deliberately empty for breathing room, and `items-center` aligning the text group against the image. Below `lg` it stacks as 4:3 media, then eyebrow, heading, paragraphs and closing line. Section padding is 40–72 px on phones and 64–120 px from `lg`; the column gap is 48 px. The composition deliberately differs from the hero (image on the left, no spanning media, no actions) and from the signature list (a single statement, not repeated rows).

**Typography.** `SectionHeading` renders the eyebrow in Manrope `text-label` walnut-deep and the `h2` in Cormorant `text-section` (28.6 → 44 px). Both paragraphs are `text-body` ink-muted with 16 px spacing between them. The closing line is Cormorant `text-subheading` in charcoal, separated by a `border-line` hairline, and acts as a typographic distillation of the paragraphs rather than a new claim. Body remains Manrope.

**Colour and contrast (measured tokens).** Charcoal heading and closing line on ivory = 14.22:1. Ink-muted paragraphs = 5.37:1. Walnut-deep eyebrow = 5.93:1. Hairline and figure border use `--color-line`.

**Media.** Since Phase 06.02 `CraftsmanshipMedia` serves a supplied photograph through `PhotoFrame`; the token-only line study of furniture within architecture remains the pending fallback with its "Conceptual artwork" chip and `sr-only` caption. The photograph, replaced in Phase 11.02B, shows a Nigerian craftsman hand-sanding the crest rail of a wooden dining chair in a workshop. The 4:3 mobile crop keeps the hands, sanding block, crest rail and workbench, with the head crown close to the top edge; the 4:5 desktop crop shows the craftsman, tool wall, clamped frame and timber. Final asset specifications are in [PROJECT_SPEC.md](./PROJECT_SPEC.md) section 26.

**Non-interaction and motion.** The section contains no links, buttons or hover behaviour; there is no entrance animation, client JavaScript or section-level transition. Nothing can shift layout, reduced motion has nothing to collapse, and there are no focusable elements inside the section.

**Responsive verification.** Inspected at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, section heights 753–1030 px, `h2` 28.6 → 44 px, media 4:3 (1.333) below `lg` and 4:5 (0.8) from `lg`, DOM order media → heading at every width, CLS 0, and no console errors.

---

## 16. Custom furniture invitation (Phase 04.05)

The fifth homepage composition and the page's only dark section: a closing invitation on charcoal that hands the visitor to the enquiry route.

**Visual language.** Full-bleed `bg-charcoal` — the first charcoal ground inside the page, matching the footer and making the section read as the end of the ivory narrative. Typography, two ivory/15 hairlines and negative space carry it. No image, card container, gradient, shadow, badge, icon, decorative mark or full-width promo strip; nothing resembles an e-commerce CTA banner. The section deliberately contrasts the ivory sections above and the text-led composition differs from the hero's image-led split.

**Composition.** Inside one `Container` with `py-section` (64–120 px), a 12-column grid from `lg`: eyebrow and `h2` in columns 1–7; supporting paragraph in columns 9–12, bottom-aligned against the headline and separated from it by a vertical `border-ivory/15` hairline with 32 px padding; column 8 stays empty. A full-width `border-t border-ivory/15` rule sits below the copy and carries the action row — inverse button left, note right from `md`, stacked with a 24 px gap below. The two-tier structure (statement, then action) is intentionally different from the hero's single action cluster.

**Typography.** The eyebrow uses `text-label` Manrope with the new `sand` tone (10.14:1); the headline is Cormorant `text-page` (36.6 → 60 px) in ivory; supporting copy is `text-body` sand at a 24 rem measure; the note is `text-small` sand at a 28 rem measure, sized so it holds one line from `md` and two below. All labels stay in Manrope.

**Colour and contrast (measured).** Ivory headline on charcoal = 14.22:1. Sand supporting copy, eyebrow and note = 10.14:1. Inverse button charcoal label on ivory = 14.22:1, and 12.78:1 on the `ivory-hover` surface. Walnut is not used on this ground (3.36:1). Hairlines are ivory at 15% opacity.

**Action and focus.** One `Button variant="inverse"` rendered as a `next/link`. The variant was added in this phase specifically for dark surfaces: ivory fill, charcoal label, ivory hover surface and an ivory 2 px focus outline at 2 px offset, verified visible on charcoal. The destination lives in `src/data/custom-furniture-cta.ts` and was repointed from `/contact` to `/custom-furniture` in Phase 05.02, where that route now opens the WhatsApp enquiry flow. The section fakes no form, modal or WhatsApp link.

**Imagery.** None. The brief preferred a text-led composition while no approved photography exists, so no placeholder or conceptual artwork is rendered and no photography specification applies. Any future image must follow the approved-photography and Nigerian representation rules in [PROJECT_SPEC.md](./PROJECT_SPEC.md) section 15, and conceptual artwork would have to be labelled.

**Motion.** Only the button's colour transition (200 ms) and the global focus system. No entrance animation, no client JavaScript and no layout shift; reduced motion collapses the transition.

**Responsive verification.** Inspected at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, section heights 483–593 px, headline 36.6 → 60 px, button full width on phones and 194 × 48 px from `md`, note one line from `md`, CLS 0, and no console errors.

---

## 17. Homepage composition audit (Phase 04.06; hero superseded 08.05A)

The five sections and the shared frame were judged as one page in Chrome at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px, with full-page screenshots at 390 and 1440. This is a historical record: Phase 08.05A replaced the hero with the full-bleed composition in section 12, so the hero-specific measurements below no longer describe the live page. The section-to-section findings for collections onward still hold.

**What is deliberately identical.** One `Container` (72 rem) and `px-gutter` align every section; measured container x-ranges match exactly at each width. Ivory sections share the same background and 1 px `--color-line` separators; the charcoal invitation and footer share the dark ground and are divided by the footer's hairline. All eyebrows are 12 px Manrope uppercase with 0.14 em tracking; all headings are Cormorant 500 with balanced wrapping. Body copy stays Manrope 16–19 px at 320–448 px measures. Walnut remains an accent for the hero display line, artwork strokes, chip dots, hover rules and focus rings, with `walnut-deep` for small text.

**What is deliberately different.** At the time of this audit the hero used `pb-section-sm` / `pb-16` instead of `py-section` so its media-led opening stayed dense; the measured hero→collections band was ~177 px at 1440 px against ~226–251 px between later sections. (Phase 08.05A has since made the hero full-bleed and the spacing claim above is historical.) Eyebrow-to-heading spacing is 24 px in the hero, 16 px in `SectionHeading` sections and 20 px in the CTA, tracking headline scale. Signature rows alternate placement and switch between 4:3 and 1:1 at `lg`; collections pair a 3:4 feature with 4:3 entries; craftsmanship centres a 4:5 study against its text. These differences are composition, not drift, and must not be "normalised" by a later cleanup.

**Focus and contrast across grounds.** Focus rings are 2 px at 2 px offset: charcoal or walnut-deep on ivory, ivory on charcoal and over the hero photograph. Measured text pairs all pass AA — walnut-deep small text is 5.93:1 and is never placed on charcoal (2.37:1); sand on charcoal is 10.14:1. The hero's own ratios are now recorded in section 12.

**Correction.** The brand name was spelled "Abatim" in site metadata and docs while the wordmark and body copy use "Abitim"; it was unified to "Abitim" in `siteConfig`, the homepage title and the documentation. No token, component or layout value was changed.

**Outstanding.** At the time of this audit the placeholder figures awaited approved photography, the default create-next-app favicon awaited a brand icon and the remaining business details were client dependencies. Photography shipped in Phase 06.02 and the browser icon in Phase 09.01; email, opening hours and TikTok/Facebook profiles remain client dependencies, while the verified Instagram profile is now configured and rendered in the footer and Contact social band. `/contact` shipped in Phase 05.04 and the verified WhatsApp number is configured.

---

## 18. Furniture catalogue page (Phase 05.01; discovery refined 08.04)

The `/furniture` route extends the homepage into browsing while staying inside the established system: same tokens, same `Container`, same header and footer, no new colours, type sizes, radii, shadows or dependencies.

**Visual language.** An editorial showroom rather than a shop. Ivory opening, a surface-tone browsing band, a light invitation band and a charcoal sign-off close the page before the global footer. No product cards, filters, badges, gradients, heavy shadows, pills or promo strips are introduced. Category navigation is set as a typographic index over hairline rules — a stacked list on phones, one row from `md` and a full-bleed sticky strip from `lg` — never as buttons or tiles.

**Section rhythm and grounds.** Introduction on `bg-ivory`; rooms on `bg-ivory` with the hairline strip; browsing on `bg-surface` (`#EFE9DD`) separated by `border-t border-line`; invitation back on `bg-ivory` inside a `border-y` hairline band; closing on `bg-charcoal`. The sequence deliberately differs from the homepage's charcoal-ending CTA and from the footer's own charcoal bar, so the page reads as its own chapter while sharing the frame.

**Typography within the existing scale.** Page `h1` uses `text-page` (36.6 → 60 px); section `h2`s use `text-section` (28.6 → 44 px); room `h3`s use `text-section`; strip labels use `text-subheading`, stepping to `text-body` between `md` and `lg` so "Bedroom & Storage" stays on one line at 768 px; index numerals and eyebrows use `text-label` Manrope uppercase; lead copy uses `text-lead`, body `text-body`, notes `text-small`. No new size is introduced; hierarchy is carried by scale, weight, measure and space.

**Category strip.** A three-cell `<nav aria-label="Furniture categories">` list divided by `divide-y` on phones and `divide-x` from `md`. Each cell is an `<a href="#…">` with a 56 px (64 px from `md`) target, a walnut-deep index numeral, the room name, an `aria-hidden` down arrow and an `sr-only` "jump to this room" suffix. Below `lg` the strip is static inside the container; from `lg` it is full-bleed `sticky top-24` at z-30 below the z-40 header, with an opaque ivory ground and hairline top/bottom borders. The only client behaviour is the scroll-spy: the room crossing the upper third of the viewport receives `aria-current="location"` and a 2 px walnut-deep lower rule, and its index also turns charcoal — never colour alone. Since Phase 12.03 the strip is rendered by the shared `layout/SectionNav`, which also drives the Inspiration category index, so both pages present the same active treatment with page-specific cell geometry. Hover and keyboard focus tint the cell with `bg-surface`; the global 2 px focus outline remains. Anchored chapters carry `scroll-mt-24 lg:scroll-mt-44` so direct hash loads clear both the header and the sticky strip.

**Room chapters.** Three `<article>` blocks with `id`s matching the strip, each an `h3`, description, lead sentence and a reused `CollectionMedia` figure. From `lg` they alternate sides; below `lg` the media precedes the copy. The dining chapter uses a square figure from `lg` to break the vertical repetition without adding a new medium. Each room closes with either a hairline-ruled "No pieces are listed for this room yet." line or — when verified pieces exist — a ruled list showing the name and `type · offering`.

**Empty state as designed content.** The browsing band is not an empty box. It carries an eyebrow, an honest `h2`, two paragraphs, a secondary enquiry `Button` to `/contact`, a text "Back to the rooms" anchor and a `border-t` note that no prices or stock are shown. Typographically it follows the invitation pattern — heading left, prose and actions right — so the absence of products reads as a deliberate editorial statement rather than a broken grid. The per-room empty lines state the same fact where the visitor is looking, without repeating a third call to action. No skeleton, spinner, disabled control or "coming soon" badge is used.

**Imagery.** Since Phase 06.02 `CatalogueMedia` serves a supplied photograph through `PhotoFrame`, and the wide token-only showroom elevation (circle mirror, window grid, console, lounge chair, side table and floor lamp) remains the pending fallback with its "Conceptual artwork" chip and `sr-only` caption. The supplied panorama, replaced in Phase 11.02D, shows a contemporary Nigerian furniture showroom connected to a working workshop: a wooden dining table and chairs left of centre, a craftsperson adjusting a chair, and a bench, clamps, tool wall and timber beyond. Ratios stay fixed (4:3 → 16:9 → 21:9); the 4:3 mobile crop keeps the table, a complete chair, the craftsperson and the workshop bench/tool wall, and the table's far-left end may crop. Room chapters reuse `CollectionMedia`, which serves supplied photographs. The imagery is conceptual brand photography, not a verified Abitim showroom.

**Contrast (measured).** Charcoal on ivory 14.22:1; charcoal on surface 13.25:1; ink-muted on ivory 5.37:1 and on surface 5.0:1 (the lowest ratio on the page, still above 4.5:1); walnut-deep accents 5.93:1; ivory on charcoal 14.22:1; sand on charcoal 10.14:1. Focus outlines are walnut-deep on light grounds and ivory on charcoal.

**Motion.** Two CSS entrance utilities only — `motion-safe:animate-rise` on the intro text and `motion-safe:animate-reveal` on the showroom figure. The strip adds colour/background transitions and an opacity-only active rule; scrolling itself uses the global smooth rule, which is disabled under `prefers-reduced-motion`. No section adds hover animation beyond colour/background tinting.

**Responsive verification.** Chrome at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, containers aligned to the 72 rem grid, the strip 172 px stacked on phones, 66 px from 768 px and sticky at 96 px from 1024 px, room article tops landing 5–15 px below the sticky surfaces (the heading sits further down inside the article padding), invitation action 48 px tall on one line at every width, CLS 0 at every width.

---

## 19. Custom furniture page (Phase 05.02)

The `/custom-furniture` route turns visitors with a custom idea into an enquiry without inventing a form, a number or a process. It stays inside the system: same tokens, type scale, `Container`, header and footer, no new colours, dependencies or client components.

**Visual language.** Ivory opening, an ivory editorial band, a `bg-surface` guidance band, a second ivory band and a sand (`#D9CCBA`) closing invitation before the footer. The sand ending is a deliberate third closing treatment — distinct from the homepage's charcoal CTA and the catalogue's charcoal sign-off — and is the only new ground in this phase. No gradients, cards, badges, WhatsApp-green surfaces, large iconography, excessive rounding or fake testimonials.

**Section rhythm.** Intro `bg-ivory` with `pt-8 pb-section-sm sm:pt-10 lg:pt-16 lg:pb-16`; idea `border-t border-line bg-ivory`; share `border-y border-line bg-surface`; steps `bg-ivory`; closing `border-t border-line bg-sand`. The two tonal bands (surface and sand) frame the middle and end without adding imagery beyond the intro.

**Typography.** Page `h1` uses `text-page`; section `h2`s use `text-section`; share and step titles use `text-subheading`; eyebrows, indices and labels use `text-label` Manrope uppercase; intro copy `text-lead`, body `text-body`, notes `text-small`. Step numerals reuse Cormorant `text-page` at walnut as decorative (aria-hidden) marks. No new size is introduced.

**Sand band contrast.** Walnut-deep on sand is 4.23:1 and ink-muted on sand 3.83:1 — neither passes AA for small text — so the closing band uses charcoal copy (10.14:1) and a new `charcoal` Eyebrow tone instead of the walnut-deep default. The secondary `Button variant="secondary"` border and focus ring remain charcoal and visible on sand.

**WhatsApp action as a designed state.** `WhatsAppEnquiryAction` occupies the primary CTA slot in the intro and closing. When no verified number was configured it rendered a hairline panel (`border-charcoal/25 bg-ivory/70`) containing the intended uppercase label and a discreet note; since Phase 05.04 the verified number is configured and the same slot renders the shared `Button` as an external link with an sr-only new-tab suffix. The fallback remains in the component for safety, adds no focus stop and cannot be mistaken for an active control. The action is always stacked above the secondary catalogue link at every width, preserving its prominence.

**Guidance, not a form.** The share band is a ruled `<ol>` of five prompts with decorative indices and no inputs, selects or submit control. Copy states explicitly that these are prompts, not requirements, and the steps note that a message starts a conversation rather than placing an order or confirming a quotation. No design element implies an automatic quote, acceptance or timeline.

**Imagery.** Since Phase 06.02 `CustomFurnitureMedia` serves a supplied photograph through `PhotoFrame`; the token-only drafting study (console with dimension lines, pendant, stool, material swatches, rolled plan) remains the pending fallback with its "Conceptual artwork" chip and `sr-only` caption. The photograph, replaced in Phase 11.02C, shows a Nigerian furniture maker marking joinery on a console leg with a pencil and steel square beside a full-scale drawing in a workshop. The frame is 4:3 below `lg` and 4:5 from `lg`; the 4:3 crop keeps the hands, pencil, square, clamped leg and drawing inside.

**Motion.** `motion-safe:animate-rise` on the intro text and `motion-safe:animate-reveal` on the figure; reduced motion removes both and the global reset collapses transitions. No client JavaScript beyond the site-wide navigation components.

**Contrast (measured).** Charcoal on ivory 14.22:1; charcoal on surface 13.25:1; ink-muted on ivory 5.37:1 and on surface 5.0:1; walnut-deep accents 5.93:1; charcoal on sand 10.14:1; placeholder-panel note ink-muted on ivory/70 ≥5:1. Focus outlines are walnut-deep on ivory/surface and charcoal on sand.

**Responsive verification.** Chrome at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, one `h1`, five sections, containers aligned to the 72 rem grid, intro figure 4:3 (1.333) below `lg` and 4:5 (0.8) from `lg`, stacked actions at every width, full-page production screenshots at 390 and 1440, CLS 0.

---

## 20. Our Craft page (Phase 05.03)

The `/about` route presents Abitim as an editorial brand chapter rather than a company profile. It stays inside the system: same tokens, type scale, `Container`, `SectionHeading`, `Eyebrow`, `Button` text variant, `CollectionMedia`, header and footer, no new colours, dependencies or client components.

**Visual language.** Ivory opening, a deep-charcoal perspective band, an ivory offers band, a surface `spaces` band and an ivory typographic close. The charcoal band is the page's own mid-page counterpoint — a device not used on the catalogue or custom-furniture pages — and the closing is purely typographic, with no button or figure, so it does not repeat any existing ending.

**Section rhythm and grounds.** Intro `bg-ivory` with `pt-8 pb-section-sm sm:pt-10 lg:pt-16 lg:pb-16`; perspective `bg-charcoal`; offers `border-t border-line bg-ivory`; spaces `border-y border-line bg-surface`; closing `border-t border-line bg-ivory`. The sequence alternates light, dark, light, surface, light, then the footer's charcoal.

**Typography within the existing scale.** Page `h1` uses `text-page`; section `h2`s use `text-section`; theme, offering, room and closing titles use `text-subheading` (the perspective `h2` is `size="md"`); eyebrows, offering indices and labels use `text-label` Manrope uppercase; intro copy uses `text-lead`, body `text-body`, descriptions and notes `text-small`. The closing headline returns to `text-page` so the page ends with the same display scale it opened with. No new size is introduced.

**Charcoal perspective band.** An ivory `SectionHeading` on charcoal with a sand Eyebrow tone, two sand paragraphs bottom-aligned in the right columns, and three themes separated by `border-t border-ivory/15` with ivory titles and sand copy. Measured contrast: ivory 14.22:1, sand 10.14:1. The band is brand philosophy — no process diagram, badge, icon or claim is added.

**Offers as two editorial paths.** A `<ul>` in two ruled columns from `md` (first `md:pr-10`, second `md:border-l md:pl-10`), each with an aria-hidden index, serif title, short description and `Button variant="text"` action. Below `md` the second column gains its own top rule. Not ecommerce cards: no media, price, badge or filled button.

**Spaces band.** The three collection figures at 4:3 with an `h3` each, a visible "Image placeholder" chip from `CollectionMedia`, a stretched link to the catalogue anchor and an sr-only suffix. A top-ruled note explains that each room links into the catalogue. The band reuses the homepage's categories verbatim.

**Closing as ruled rows.** A serif `h2` and description in seven columns beside a `border-y`/`divide-y` stack of two link rows in the final four. Each row pairs a serif label with a short description and an aria-hidden arrow, uses `min-h-16` targets, and shifts to walnut-deep with an underline on hover; explicit `aria-label`s keep the accessible name intelligible. The pattern is new to the system and deliberately smaller in visual weight than a CTA.

**Imagery.** Since Phase 06.02 `AboutMedia` serves a supplied interior photograph through `PhotoFrame`; the token-only "considered home" study (framed wall panel, lounge chair, floor lamp, dining table with two chairs, split-door wardrobe, rug) remains the pending fallback with its "Conceptual artwork" chip and `sr-only` caption. The frame is 4:3 below `lg` and 4:5 from `lg`.

**Motion.** `motion-safe:animate-rise` on the intro text and `motion-safe:animate-reveal` on the figure; reduced motion removes both. No section adds hover animation beyond colour and underline transitions.

**Contrast (measured).** Charcoal on ivory 14.22:1; charcoal on surface 13.25:1; ink-muted on ivory 5.37:1 and on surface 5.0:1; walnut-deep accents 5.93:1; ivory on charcoal 14.22:1; sand on charcoal 10.14:1. Focus outlines are walnut-deep on ivory and surface, ivory on charcoal.

**Responsive verification.** Chrome at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, one `h1`, five sections, containers aligned to the 72 rem grid, intro figure 4:3 (1.333) below `lg` and 4:5 (0.8) from `lg`, perspective themes and offers stacking below `md`, full-page production screenshots at 390 and 1440, CLS 0.

---

## 21. Contact page (Phase 05.04)

The `/contact` route is the verified business contact surface. It stays inside the system — same tokens, type scale, `Container`, `Eyebrow`, `Button`, `SectionHeading` and the shared WhatsApp action — with no new colour, size, dependency or client component.

**Visual language.** Ivory opening, an ivory contact directory separated by a hairline, a surface discussion band, an off-screen potential social band and a contained two-tone closing panel (sand left, charcoal right) before the footer. The two-tone panel is a new closing treatment: unlike the homepage's full-bleed charcoal CTA, the catalogue's light invitation, the custom-furniture sand band and the Our Craft ivory close, it is a bounded diptych that reads as the page's own sign-off. No WhatsApp-green surface, oversized icon, card grid, map, photograph or testimonial is introduced.

**Section rhythm and grounds.** Intro `bg-ivory` with `pt-8 pb-section-sm sm:pt-10 lg:pt-16 lg:pb-16`; details `border-t border-line bg-ivory`; enquiries `border-y border-line bg-surface`; social (when present) `border-t border-line bg-ivory`; closing `border-t border-line bg-ivory` wrapping the sand/charcoal panel.

**Typography within the existing scale.** Page `h1` uses `text-page`; section `h2`s use `text-section` (the business name in details uses `text-section` and is deliberately the page's only business-name heading); the closing serif title uses `text-section`/`text-page` at `lg`; WhatsApp/telephone values use `text-body`–`text-lead`; labels and eyebrows use `text-label` Manrope uppercase; notes use `text-small`. No new size is introduced.

**Ruled contact directory.** A `<dl>` in six columns from `lg` (five-column heading block beside it) with four rows: WhatsApp, Telephone, Address and — only when configured — Email and Opening hours. Labels are `text-label` uppercase in ink-muted; values are charcoal. WhatsApp and Telephone intentionally show the same verified number; their labels and accessible names ("Message Abitim on WhatsApp at…" vs "Call Abitim on…") distinguish them. Address uses `<address className="not-italic">` in ordinary body type, so it stays selectable, readable and free of a map or invented coordinates.

**Discussion topics.** A surface band with `SectionHeading` left and description right, then a `divide-y` list of four topics: serif title in four columns, description in seven. Actions are a secondary `Button` to `/furniture` and a text action to `/custom-furniture`, avoiding a second WhatsApp button repetition.

**Conditional social band.** `ContactSocial` calls `getVerifiedSocialLinks()`; when the list is empty the component returns `null` — no section, no heading, no empty icon row, no placeholder profile. The verified Instagram profile (`https://www.instagram.com/abitimluxury/`) makes the band visible, with the description "Follow Abitim on social media." Each configured profile renders as an underlined external link with a 20 px `SocialIcon` brand glyph, an aria-hidden arrow and an sr-only new-tab suffix. Adding the TikTok or Facebook URL later surfaces its icon and label with no layout change elsewhere.

**Two-tone closing.** A `md:grid-cols-2` panel with `bg-sand` and `bg-charcoal` halves. The sand half carries a charcoal eyebrow, serif `h2`, description and a secondary catalogue `Button`; the charcoal half carries a sand "Direct" eyebrow, serif title, sand description, an inverse `WhatsAppEnquiryAction` and a sand/ivory `tel:` link. Text sizes are stepped down in the dark half so the two panels feel balanced rather than competing.

**Contrast (measured).** Charcoal on ivory 14.22:1; charcoal on surface 13.25:1; ink-muted on ivory 5.37:1 and on surface 5.0:1; walnut-deep accents 5.93:1; charcoal on sand 10.14:1; sand on charcoal 10.14:1; ivory on charcoal 14.22:1. Focus outlines are charcoal on ivory, ivory on charcoal and charcoal on sand.

**Motion.** Two CSS entrance utilities (`motion-safe:animate-rise` on the intro text, `motion-safe:animate-reveal` on the showcase figure), with no client component, state or library beyond the site-wide navigation components; reduced motion removes both and the global reset collapses colour transitions to zero.

**Responsive verification.** Chrome at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, one `h1`, containers aligned to the 72 rem grid, intro actions stacking below the headline until `lg`, the directory rows and address wrapping within the gutter, discussion rows at `sm`, closing halves side by side from `md`, full-page production screenshots at 390 and 1440, CLS 0 at seven widths (0.0006 at 1024 px).

---

## 22. Full website integration audit (Phase 05.05)

The five public routes (`/`, `/furniture`, `/custom-furniture`, `/about`, `/contact`) were audited together in production at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px, alongside the unchanged `/design-system` showcase.

**Consistency confirmed.** Every route shares the same frame, 72 rem container, gutter, type scale, eyebrow/hairline device, focus ring and footer. Across 1,231 automatically sampled text/background pairs there were no WCAG AA failures; every focus stop (21–26 per route) drew the 2 px outline; every figure kept a fixed aspect ratio, so CLS stayed at 0 at all eight widths; no route overflowed horizontally and none introduced a clipped label. Only `MobileNavigation` and `NavLink` ship client JavaScript.

**Intentional differences preserved.** The homepage keeps `text-hero`; interior pages keep `text-page`. Closings remain deliberately distinct: homepage charcoal CTA, catalogue charcoal strip, custom-furniture sand band, Our Craft ivory ruled rows, Contact sand/charcoal diptych. Since the Phase 14.05 headline audit, all five interior page intros share one top alignment: each grid is `lg:items-start`, supporting paragraphs and the Contact action column start level with the `h1` (`lg:mt-10`), and every interior `h1` begins at the same offset below the header (154 px at 360–430 px, 202 px at 1024–1920 px) so the headline reads first, before supporting copy and figures. Intro content columns, media ratios and closing designs were not otherwise flattened.

**Defect fixed.** The mobile menu marked the current page with `walnut-deep` text only, while §5 documents an active underline for the navigation link at every width. The menu now applies the same `underline`/`decoration-walnut`/`underline-offset-8` treatment as the desktop nav, restoring the documented interaction convention and removing a colour-only state (WCAG 1.4.1). No token, size or layout changed.

**Documentation corrected.** §21 previously stated the Contact page had no entrance animation; `ContactIntro` has used `motion-safe:animate-rise`/`animate-reveal` since Phase 05.04, matching the other interior intros.

**Media inventory.** All 51 positions are now photographs resolved from the manifest (36 editorial/Inspiration plus the 15 made-to-order pieces added in Phase 14.06); `PhotoFrame` renders every non-hero figure and the full-bleed hero draws its own absolute `next/image` (since Phase 08.05A the figure's border, radius and caption cannot wrap a background layer). No placeholder chip remains on any route. The labelled states ("Hero image placeholder", "Image placeholder", "Conceptual artwork") still exist in the primitive and reappear if a non-hero asset is set back to `pending`. Phase 06.02 renamed the supplied masters to the manifest paths and switched their status; no visual token, ratio or layout changed (see §23).

---

## 23. Image and media treatment (Phase 06.01; photographs supplied Phase 06.02)

Every editorial figure other than the full-bleed hero is rendered by `src/components/ui/PhotoFrame.tsx`; all 51 positions are defined in `src/data/image-assets.ts`. The 18 original positions have served supplied JPEG masters since Phase 06.02, the 18 Inspiration positions since Phase 09.05, and the 15 made-to-order positions since Phase 14.06; the shell, ratios and focal points are exactly those prepared earlier. Since Phase 08.05A the hero media is an absolute layer (`HeroMedia`) resolved from the same manifest, because a borderless, captionless background cannot use the figure shell.

**Figure shell.** `relative w-full overflow-hidden rounded-xs border border-line bg-sand`, with the aspect ratio supplied by the page (`aspect-[4/3]`, `lg:aspect-[4/5]`, etc.). Media never sets its own width or height, so the container owns the ratio and loaded images cannot shift layout. Collection figures add `transition-[border-color] duration-200 group-hover:border-line-strong`.

**Placeholder state (`status: "pending"`).** Token-only SVG (`aria-hidden`, `focusable="false"`, `preserveAspectRatio="xMidYMid slice"`), the ivory chip at `left-4 top-4` with a walnut dot and uppercase Manrope label, and an sr-only `<figcaption>` that names the final photograph. Chip labels are "Hero image placeholder", "Image placeholder" or "Conceptual artwork". No position currently uses this state; it is the automatic fallback if a file is withdrawn.

**Photograph state (`status: "supplied"`).** The current state of all 51 positions. `next/image` with `fill`, layout-specific `sizes`, `quality={80}`, `object-cover`, and `object-position` from the manifest's focal point. The chip, sr-only caption and SVG disappear; the image's manifest `alt` describes the scene. The hero is the only eager image (`loading="eager"`, `fetchPriority="high"`, `sizes="100vw"`); everything else is lazy. No `<img>`, remote host or client component is involved.

**Alt and caption policy.** Alt text describes what is visible and never claims a product, material, price or person; conceptual designs are not described as confirmed Abitim products, and no AI-generated person is described as staff. Placeholder captions may say "Final photography will show…"; supplied images use the factual manifest alt.

**Photographic direction.** Photorealistic premium editorial furniture photography; contemporary Nigerian luxury interiors; natural daylight and believable architecture; warm neutrals and restrained styling; convincing timber, upholstery and shadow. Human subjects, if used, are authentically Nigerian and never stereotyped.

**Nigerian workshop and showroom photography (Phases 11.02B–D).** Three editorial masters now show Nigerian making and showroom scenes: a craftsman hand-sanding a chair crest rail on the homepage, a furniture maker marking joinery on a console leg on `/custom-furniture`, and a showroom connected to a working workshop on `/furniture`. They are AI-generated concept scenes, not verified photographs of Abitim staff, premises, stock or completed work; the installed masters are 2000×2500, 2000×2500 and 3360×1440 (the last upscaled from a 1584×672 generation). Because they render through the supplied-photograph path, no visible chip appears; the placeholder chip and captions remain the automatic fallback. Manifest alt text names only the visible action and never an Abitim employee or product. The recommended site-level conceptual-imagery disclosure was implemented as one restrained sentence in the footer in Phase 12.01; per-image chips and captions remain absent on the supplied path.

**Made-to-order collection (Phase 14.06; PROJECT_SPEC §57).** Fifteen new furniture studies on `/furniture` — five each for living room, dining, and bedroom & storage — share the Inspiration gallery's studio treatment (warm ivory/sand ground, soft directional daylight, walnut, travertine, bouclé, cane and brass, no text, logo, person or price). Each is a 4:5 portrait, 1024×1280 JPEG master in `public/images/abitim/made-to-order/` (resampled from 895×1120–1024×1280 generations), rendered by `PhotoFrame` in a one/two/three-column grid with `sizes` 100/45/30 vw. Cards are anchored (`#made-to-order-<slug>`) for per-piece enquiries and described as made-to-order designs, not stock. The earlier photographic-direction, alt and caption policies apply unchanged.

**Inspiration gallery identity (Phase 09.05).** The 18 gallery images share one editorial treatment: a warm ivory/sand studio or quiet interior, soft directional daylight from the left, soft natural contact shadows, no harsh flash, HDR glow or edge halos, and matte materials in the established palette (`#F5F1E9`, `#24211E`, `#916B49`, `#D9CCBA`) with walnut, travertine, bouclé, linen and brushed metal. Furniture studies are 4:5 portrait, three-quarter view by default, the whole piece visible with room above and floor below, occupying roughly 70–85% of the frame height. Room studies are 16:9 architectural views with the principal furniture central, composed so the 4:3 mobile crop keeps the furniture band. No text, logo, person or price appears in any image. The files meet the declared frame sizes through local Lanczos3 resampling of the generator's smaller native output, a limitation recorded in PROJECT_SPEC §39 rather than presented as native capture.

**Aspect ratios by context** stay as documented per section: hero 5:4 → 3:2 → 4:5; featured collection 4:5 → 16:10 → 3:4 and entries 4:3; signature 4:3 (square on alternating desktop rows); craftsmanship 4:3 → 4:5; catalogue intro 4:3 → 16:9 → 21:9 and rooms 4:3 (dining square at `lg`); custom and About intros 4:3 → 4:5; About room cards 4:3. Sizes: 50 vw hero/craftsmanship, 58/40 vw featured, 55 vw signature/catalogue rooms, 1152 px catalogue panorama cap, 42 vw custom/About intros, 33 vw About cards, 100 vw below the relevant breakpoints.

**Conceptual media status (Phases 14.04, 14.06, 14.07).** All 51 photographs are AI-generated illustrative brand media, and the hero plays the workshop film swapped in on 2026-12-28 (commit 735e25a), whose opening frame is the manifest poster `hero/home-hero-living-poster.jpeg`; none of it is a verified record of Abitim's actual workshop, staff, premises or finished pieces. The footer AI-imagery disclosure sentence added in Phase 12.01 was removed by client decision on 2026-12-28 (commit 735e25a); the visible conceptual notes on `/inspiration` and the made-to-order note on `/furniture` remain, with no per-image badges or captions. Real client photographs replace the file at the manifest path with the manifest record re-synchronised (alt, dimensions, crops, focal point — no component change), and further workshop footage replaces the hero MP4 under the same filename with a new opening-frame poster and re-synchronised manifest record; the film sits above the still inside `HeroMedia` under the same scrims and shares its `object-position`, so any replacement is judged against them. Pending assets and the replacement contract are tracked in PROJECT_SPEC §55 and §58.

---

## 24. Editorial motion system (Phase 07.01; refined 07.02, 12.02, 14.01, 14.02, 14.03)

A restrained motion layer was added without redesigning any page. Motion is used to *settle* content into view, not to decorate it: opacity plus a single short settle, transform-free clip-path mask reveals on editorial plates, one gentle hover zoom on genuinely linked media, and short state feedback. Nothing bounces, rotates, animates gradients or plays an artificial loader. Three deliberate additions since Phase 14.01/14.02: the hero's seamless workshop film whose poster still is its own opening frame, and two CSS scroll-driven depth layers (`.parallax-media` ±4% inside framed media and full-bleed bands, `.parallax-hero` 0→10% on the hero media) that run only from `md` up and only without a reduced-motion preference. Phase 14.03 adds a purely state-based layer on top — underline draws, arrow nudges and press tones — that never runs unattended.

**Phase 14.03 — tactile micro-interactions.** `globals.css` gained `@utility underline-draw` (1 px `currentColor` background gradient growing from `0% 1px` to `100% 1px` over 300 ms `--ease-out-soft`, `padding-bottom: 0.18em; margin-bottom: -0.18em`, no pseudo-element, no layout shift), `@utility underline-draw-on` (`--underline-draw-size: 100% 1px`) and `.arrow-nudge-right/left/up/down/diag` (3 px hover and focus-visible, 2 px active; diagonal 2 px / −2 px and 1 px / −1 px; 200 ms `translate` and `color`). Hover nudge rules are gated to `prefers-reduced-motion: no-preference` and `(hover: hover)` and precede the `no-preference` focus/active block so `:active` wins while a pointer is down. `PhotoFrame zoomOnHover` and `CollectionMedia` gained `group-focus-within` parity (zoom 1.03, `line-strong` border) and `CollectionMedia` an `active` border; the gallery plate gained `group-focus-visible:scale-[1.02]` and its badge `group-focus-visible:bg-ivory`; `FeaturedCollections`, `AboutSpaces`, `AboutClosing`, `CatalogueRooms`, `CatalogueBrowsing`, `ProductRelated`, `ProductClosing`, `CatalogueClosing`, `SectionNav` and `ContactSocial` adopted the underline-draw/arrow-nudge pattern; `MobileNavigation`, footer, `ContactDetails`, `ContactClosing`, `ProductOverview`, `ProductGallery` and the closing links gained `active:` press tones. `CustomFurnitureSteps` and `AboutOffers` now stagger their items per `Reveal` at `index × 0.06` s, and the `InspirationRooms` caption settles at 60 ms. Every hover state has a focus or press counterpart, so no feedback is hover-only; no copy, token, dependency or client leaf changed.

**Phase 14.02 — pacing, full-bleed moments and mask reveals.** Three editorial bands (`FullBleedBand` + `src/data/editorial-bands.ts`) pause the three longest pages with an existing photograph reframed at `4/3 → 2/1 → 21/9` and one line of existing approved copy; they use `ImageReveal variant="mask"` (`clip-path: inset(7% 4%)` → `0`, 900 ms), the `.parallax-media` drift layer and two soft charcoal scrims (bottom linear + `md`+ bottom-left radial) holding an ivory `text-section` serif caption. `ImageReveal` gained the `mask` variant and `motionDurations.mask` (0.9 s), mirrored by `--animate-mask` on the first-paint `CustomFurnitureIntro`, `AboutIntro` and `CatalogueIntro` figures; `CraftsmanshipStory` and `InspirationRooms` also moved to the mask. `PhotoFrame` gained an opt-in `parallax` prop (image in a 5% bleed inside an `overflow-clip` wrapper) applied to the craftsmanship, catalogue, custom-furniture, About and inspiration room media; `HeroMedia` wraps its still and film in `.parallax-hero`. Section rhythm was tightened (`lg:py-24` on the three homepage middle sections, `lg:mt-14` heading gaps, signature rows `lg:py-10`, catalogue rooms `lg:py-12`, five-column mirrored text columns). No client leaf, dependency, colour token or copy claim was added; reduced motion and no-JS force `clip-path: none` alongside the existing reveal resets.

**Phase 14.01 — hero life.** The hero received a living-photograph film (`HeroVideo`, a client leaf using `useSyncExternalStore` over the motion preference and save-data flag) layered over the unchanged poster image, plus a post-paint CSS-only micro-entrance (`motion-safe:animate-rise`, 100/200 ms delays) for the supporting paragraph and action row; the headline, photograph, scrims, 100 svh height and actions are unchanged. The film mounts only after hydration for visitors without reduced-motion or data-saving, fades in over 700 ms once `playing` fires, pauses when the document is hidden or the hero leaves the viewport, and unmounts on error; reduced-motion and save-data loads request zero video bytes. The hero now contributes one client leaf; the reveal leaves and every other motion rule in this section are unchanged. Section 12 records the measurements.

**Phase 07.02 refinement.** The audit found the system sound but slightly mechanical: every block used the same 16/12 px rise, the CSS large-image reveal carried a 1% scale, and the contact closing split into two staggered pods. Refinements made: the Motion settle is now 12 px (text) / 10 px (media); the reveal trigger is 15% (was 20%) so content is already settling as it enters; the CSS `animate-reveal` became opacity-only, giving a calmer, more immediate first screen; and the contact closing's charcoal column is one reveal, so its information and actions appear together rather than in sequence. No new animation concepts, dependencies, page structure or layouts were introduced.

**Phase 12.02 refinement.** A full motion and interaction audit accepted the existing architecture and corrected eight specific inconsistencies rather than rebuilding it: (1) the CSS intro entrances dropped from 700 ms to 550/650 ms so they match the Motion reveal/image durations; (2) the mobile menu panel now settles 8 px upward while fading, using the `translate` property in its transition list (Tailwind v4 emits `translate`/`scale`, not `transform`); (3) solid-tone desktop navigation gained the hover underline its inverse tone already had — `decoration-line-strong`, 8 px offset, distinct from the walnut current-page underline; (4) the wordmark's two tone spans now fade colour over 300 ms in sync with the header surface rather than snapping; (5) the two secondary homepage collection cards and the three About room cards reveal on a 60 ms cadence instead of simultaneously; (6) the product gallery's main photograph gives hover feedback (`scale-[1.02]`, 700 ms) since its plate opens the viewer; (7) the product viewer now exits with a 180 ms fade-and-settle (`viewer-out`/`viewer-backdrop-out` on `[data-closing]`) instead of cutting to black, with the dialog closed after the animation, and reduced-motion users dismiss instantly; (8) the viewer's Escape key routes through the same animated path via `onCancel`. Nothing was moved into new client components: all changes live in existing files. Deliberately unchanged: the homepage hero has no entrance (first-paint/LCP), non-interactive catalogue and Inspiration imagery gets no decorative zoom, and no new dependency, section-level client boundary or scroll listener was added.

**Architecture.** Configuration lives in [`src/lib/motion.ts`](./src/lib/motion.ts) (`EASE_OUT_SOFT`, `motionDurations`, `buildReveal`, `buildImageReveal`, `buildImageMaskReveal`, `revealViewport`). The motion system's only client components are [`Reveal`](./src/components/motion/Reveal.tsx) and [`ImageReveal`](./src/components/motion/ImageReveal.tsx); they take server-rendered children as props, so every page and section remains a Server Component. Section components import these wrappers instead of re-declaring animation logic. The mask CSS mirror and scroll-driven depth rules live in `globals.css`.

**Where it applies.** Homepage: featured-collections header + each card, signature header + each row, craftsmanship media/text, custom CTA grid + action row. Catalogue: rooms header, anchor bar, each room article, browsing block, invitation and closing. Custom furniture: idea/share/steps headers, grouped list blocks, closing header + actions. About: perspective/offers headers and lists, space cards, closing grid. Contact: details grid, enquiries header + list, and each closing panel as a single coherent block (contact information and its actions reveal together, never delayed). A list reveals as one block — there is no per-item stagger storm; the only cadence is 60 ms across the homepage's secondary collection pair, the About room trio, the custom-furniture steps (since Phase 14.03) and the About offers (since Phase 14.03), with the `InspirationRooms` caption settling at 60 ms.

**Above-the-fold protection.** Page intros keep their original first-paint CSS `animate-rise`/`animate-reveal` entrances with small `motion-safe` delays. These need no JavaScript, so the first screen is complete during hydration. The homepage hero is exempt since Phase 08.05A: it has no entrance, so the photograph and copy are fully visible immediately.

**Hover image zoom.** `PhotoFrame zoomOnHover` adds a `0.7 s` `scale-[1.03]` transform on `group-hover`, matched by `group-focus-within:scale-[1.03]` since Phase 14.03, enabled only on linked collection/space images. Non-linked media — including the Inspiration design studies since Phase 12.03 — does not zoom. The product gallery's main photograph uses the same treatment at `scale-[1.02]` since Phase 12.02 (plus `group-focus-visible:scale-[1.02]` since Phase 14.03) because its plate opens the viewer. Both use the individual `scale` property (not `transform`) and are cancelled by `motion-reduce:group-hover:scale-100` / `motion-reduce:group-focus-within:scale-100` / `motion-reduce:group-focus-visible:scale-100`. Verified: normal hover `scale:1.03`/`1.02`, focus-within/focus-visible parity, reduced-motion `scale:1`.

**Mobile menu.** The panel transitions `opacity`/`visibility`/`translate` over 200 ms with `inert` when closed — fading out while settling 8 px upward and reversing on open. Escape, focus restoration, body scroll lock and `inert` on main/footer are unchanged; animation never delays access.

**Product viewer.** The native modal dialog enters with a 260 ms fade-and-settle and, since Phase 12.02, exits with a 180 ms `viewer-out`/`viewer-backdrop-out` before `dialog.close()`. Escape is intercepted with `onCancel` and routed through the same animated close; the pointer is disabled while closing; focus returns to the opening button on `close`. Under reduced motion the exit animations are not defined and the dialog closes immediately.

**Buttons.** Primary/secondary/inverse buttons and icon buttons add a 1 px `active:translate-y-px` press feedback (transitioning `transform`), cancelled under reduced motion. Focus rings are excluded from transitions and appear instantly.

**Reduced motion.** The global reset collapses CSS durations; `[data-reveal]` is forced to `opacity:1 !important; transform:none !important; clip-path:none !important` under `prefers-reduced-motion: reduce`; a `<noscript>` style in the root layout applies the same when JS is off. The two scroll-driven depth rules sit inside a `prefers-reduced-motion: no-preference` and `min-width: 48rem` block, so they never exist under reduced motion or on phones. Content is never hidden or clipped awaiting animation, and every interaction remains functional. The arrow-nudge rules sit inside `prefers-reduced-motion: no-preference`, so arrows never move under reduced motion, and the global duration collapse makes the underline draw resolve instantly while its colour/underline state remains.

**Audit.** Phase 07's baseline covered 5 routes × 8 widths (360–1920) with `hiddenReveals = 0`, horizontal overflow `0` and CLS `0`. Phase 12.02 re-ran 6 routes × 8 widths (48 visits) in the production build after scrolling every page: horizontal overflow `0`, CLS `0` on every run, `hiddenReveals = 0`, no console errors, exceptions or failed requests, and every route kept a single visible `h1`. Reduced-motion loads show 0 running animations and 0 hidden reveals on all six routes; with JavaScript disabled the homepage still shows its 13 reveals, solid overlay header, hero photograph and headline. Keyboard order (skip link → wordmark → six nav links → Enquire → hero CTA) retains a visible 2 px focus ring at every stop. TypeScript, ESLint and production build pass (all routes static). Phase 14.03 repeated the six-route × eight-width sweep (48 runs) with overflow 0, CLS 0, hidden reveals 0 and no console/exception/network errors, and added 61 targeted real-input checks (mouse, keyboard, touch emulation) with 0 failures: underline draw and arrow nudge on hover/focus/press, press offset beating hover, no hover layout shift, zoom focus-within parity, press tones across nav/footer/contact/social/gallery, no sticky touch hover, reduced-motion suppression and instant underline, and 0/60/120 ms step and offer staggers.

---

## 25. Extending the system

- Add colours, type sizes, spacing and radii in `@theme` in `globals.css`; never scatter raw hex values or one-off font sizes through components.
- Use the token utilities (`text-body`, `text-label`, `py-section`, `px-gutter`, `max-w-content`, `rounded-xs`, `shadow-soft`, `duration-200`).
- Arbitrary values are acceptable only for one-off geometry (e.g. a specific grid column width), not for colour, typography or spacing scales.
- Introduce a new token when a value is reused in two or more places or encodes a decision; do not tokenise every experimental value.
- Keep walnut for accents and large text; use `walnut-deep` for small text and links.
- Verify contrast whenever a new colour pairing is introduced.
- For interactive labels and rows, use `underline-draw` with a matching `underline-draw-on` variant and `arrow-nudge-*` on the arrow inside a `group` link rather than ad-hoc underline toggles; always pair any hover tone with `focus-visible`/`active` (and `focus-within` for media), and keep the arrow-nudge hover block before the focus/active block in `globals.css`.
- Update this document when a token, font or interaction convention changes.

## 26. Brand mark, browser icons and social preview (Phase 09.01)

No official logo file exists, so the browser identity is a restrained typographic monogram derived from the existing system rather than a new logo. It is intentionally easy to replace.

**Monogram.** The source is `src/app/icon.svg`, a 64-unit square: a full-bleed charcoal (`#24211E`) tile, an ivory (`#F5F1E9`) serif `A` set in Cormorant Garamond (falling back to Georgia) at 44 units, and a 22 × 1.5 walnut (`#916B49`) rule beneath the letter. The tile does the work — because the mark sits on its own charcoal field, it stays legible on light and dark browser chrome alike. The letter echoes the wordmark's display face and the rule echoes the walnut accents used throughout the site; no new colours are introduced.

**Sizes and formats.** `src/app/icon.svg` carries the modern vector icon (`sizes="any"`). `src/app/favicon.ico` is a multi-size ICO holding 16, 32 and 48 px PNG entries rasterised from the same SVG, and `src/app/apple-icon.png` is a 180 × 180 full-bleed PNG (iOS masks the corners itself, so no padding is baked in). Both files were generated once from the SVG and committed; Next.js links them automatically through its file conventions. Replacing them means editing the SVG and regenerating the two raster files — no route, component or metadata edit.

**Social preview.** `src/app/opengraph-image.tsx` renders a 1200 × 630 PNG at build time through `next/og`. It fills the frame with the homepage hero poster frame — since Phase 14.07 the opening workshop shot of the hero film, re-read from the image manifest so replacing the still updates the card — oversized and offset upward (1200 × 792 at top −82 px) so the film's baked ~9.6% widescreen matte and its soft edge rows are cropped and the card stays full-bleed. It layers two charcoal linear-gradient scrims (bottom and left-weighted) for legibility without veiling the figure, and sets "ABITIM" in Cormorant Garamond 500 at 104 px with 0.16 em tracking, a walnut hairline rule and "LUXURY FURNITURE ENTERPRISE" in Manrope 600 at 18 px with 0.24 em tracking. It uses the real brand TTFs in `src/assets/fonts/` for the build. The treatment is editorial and text-only — no products, prices, offers, contact details or claims.

**Metadata relationship.** The monogram and social card are brand assets, not page content; titles, descriptions, canonicals and indexing rules live in `src/lib/seo.ts` and are documented in ARCHITECTURE §3. The social image is advertised only once `siteConfig.siteUrl` supplies the production origin, so no placeholder or localhost URL is ever published.

**Verified.** The SVG renders the charcoal tile, ivory serif `A` and walnut rule; the ICO entries decode at 16, 32 and 48 px; the Apple icon resolves at 180 × 180; and the social card measures ≥6.8:1 for the wordmark and ≥6.1:1 for the tagline over the scrim.
