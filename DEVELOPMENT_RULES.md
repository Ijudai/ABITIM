# Development Rules

**Document status:** Phase 14.04 — immersive motion, authenticity layer and final verification
**Last updated:** 2026-12-19

These rules apply to every change in this repository. They exist to keep the site fast, accessible, maintainable and honest about what the client has actually provided. If a rule needs an exception, record the reason in the pull request or task notes rather than silently breaking it.

---

## 1. Mobile-first responsive development

Write base styles for the smallest supported viewport, then add enhancements with Tailwind breakpoints (`sm:`, `md:`, `lg:`). Never start from desktop and patch downward.

- Minimum supported width: **360 px**. Test at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px.
- Use fluid layouts (flex/grid, `min-w-0`, wrapping) rather than fixed widths.
- Touch targets ≥ 44 × 44 px; spacing between adjacent targets must prevent mis-taps.
- In-page anchors must clear sticky chrome with CSS scroll margins (`scroll-mt-24` plus a larger desktop value), not JavaScript scroll offsets. The catalogue uses `lg:scroll-mt-44` under its scroll-aware room strip; the Inspiration category index sits deeper and uses `lg:scroll-mt-60`.
- Test on a real mobile viewport, not only by narrowing the browser window.
- Hover treatments must never be the only affordance for an action.

## 2. Reusable components

- Build UI from the existing groups: `components/layout`, `components/catalogue`, `components/inspiration`, `components/product`, `components/ui` (plus the per-page groups `home`, `about`, `contact`, `custom-furniture` and `whatsapp`).
- Domain-agnostic primitives belong in `ui/`; furniture-specific components in `product/`; page chrome in `layout/`.
- A component receives data through typed props; it must not import page files or hard-code catalogue content.
- Create a component only when it is used, or will be used in the same phase. Do not pre-build speculative abstractions.
- Follow the one-way dependency rule: `app` → `layout` / `product` / `ui` → `ui` and `lib`. Lower layers never import higher ones.
- The root layout owns the document frame: one header, one `<main id="main-content">` and one footer for every route. Route files render composition inside `<main>` only; they never declare their own `<main>`, `<header>` or `<footer>`. Do not add a page-layout wrapper that duplicates `Container` or forces one internal structure on every page.
- Editorial imagery renders through `PhotoFrame` (`src/components/ui/PhotoFrame.tsx`) with an entry in `src/data/image-assets.ts`. The one exception is the full-bleed hero, whose background layer (`HeroMedia`) renders its manifest entry as a direct `next/image` because the figure's border, radius and caption cannot wrap it. Never use a raw `<img>`, a remote URL or a hard-coded image path; activate or withdraw a supplied asset by changing its manifest `status` and placing/removing the file, not by editing the media component. Keep each manifest `alt` truthful to the actual photograph — correct it if the supplied image differs from the generation brief. A `pending` entry must show the established labelled placeholder, never a fabricated image, CSS illustration posing as a photograph, an unrelated existing photograph or an external stock URL; the 18 Inspiration positions were the model of a fully specified pending set until Phase 09.05 supplied them, and the same rule governs any future position. Generated photography must be produced for its exact subject, one file per image — never a collage — and a delivered master must be validated at its actual dimensions; if it was resampled from smaller output, say so rather than describing it as a native capture. AI-generated editorial photography is conceptual brand imagery, not documentary photography of Abitim's actual employees, workshop, products or projects: `alt` text, captions and prose must describe the scene without presenting the person, place or piece as verified Abitim property, and no future visible conceptual or AI disclosure may be removed or weakened without a separate decision. The site-level AI-imagery disclosure was removed from the footer by client decision on 2026-12-28 (commit 735e25a) and the footer no longer renders one; do not reintroduce it without a separate decision, and do not add per-image badges or captions. The visible conceptual notes that remain — on `/inspiration` and the made-to-order note on `/furniture` — must stay in place.

## 3. TypeScript type safety

- `strict` mode stays enabled; do not weaken `tsconfig.json` to make errors disappear.
- No `any`. Use precise types, generics or `unknown` with narrowing.
- No non-null assertions (`!`) unless the invariant is provable and documented in one short line.
- Props are typed explicitly; avoid `React.FC`.
- Use union string literals instead of `enum`.
- Types that describe content belong with the data module; move a type to a shared location only when it is reused.
- Route files export default functions (framework requirement); reusable components use named exports.
- Never silence a type error with `@ts-ignore`. If truly unavoidable, `@ts-expect-error` with a reason.

## 4. Consistent naming conventions

| Kind | Convention | Example |
|------|------------|---------|
| React components / files | PascalCase | `ProductCard.tsx` |
| Component folders | lowercase, plural where it groups many | `components/product` |
| Route folders and files | lowercase kebab-case | `app/custom-furniture/page.tsx` |
| Dynamic segments | bracketed slug | `app/furniture/[slug]/page.tsx` |
| Utilities / hooks files | camelCase | `formatPrice.ts`, `useMediaQuery.ts` |
| Functions and variables | camelCase | `getProductBySlug` |
| Types, interfaces, components | PascalCase, no `I`/`T` prefix | `Product`, `ProductCardProps` |
| Module-level constants | camelCase by default; SCREAMING_SNAKE only for true primitives | `siteConfig`, `MAX_GALLERY_IMAGES` |
| Boolean props | `is` / `has` prefix | `isFeatured`, `hasVideo` |
| Event props / handlers | `onX` / `handleX` | `onSelect`, `handleSubmit` |
| CSS theme tokens | kebab-case custom properties | `--font-sans`, `--color-brand` |
| Data slugs | lowercase kebab-case, stable forever | `walnut-dining-table` |

Routes and slugs are part of public URLs. Renaming them requires a redirect plan.

The business name has one source of truth: `siteConfig.name` in `src/lib/site.ts`. Metadata defaults, the footer and future pages read from it; do not retype the brand into page files or docs-from-memory. The Phase 04.06 audit found "Abatim" had been typed into metadata and docs while the brief, wordmark and body copy use "Abitim"; the spelling is now unified to "Abitim" and must not drift again.

## 5. Accessible interface components

Target **WCAG 2.2 AA** on every page.

- Use semantic HTML first; ARIA is a last resort, not a substitute for a real `button`, `nav`, `label` or heading.
- One `<h1>` per page; headings must not skip levels for styling convenience.
- Every route inherits exactly one banner, main and contentinfo landmark from the root layout. Keep the page `h1` inside `<main>`; do not render landmark elements from page files.
- Site metadata defaults (title template, description, theme colour, robots) live in the root layout. Public routes compose their title, description, canonical and social fields through `pageMetadata` in `src/lib/seo.ts` rather than hand-writing an `openGraph` object; never invent URLs, addresses, contact details or social handles to fill defaults.
- Every image needs purposeful `alt` text; decorative images use `alt=""`.
- Icon-only controls need an `aria-label` or visually hidden text.
- Forms: persistent visible labels, programmatic label association, inline errors tied via `aria-describedby`, and an error summary for long forms.
- All interactive elements are keyboard reachable, in logical order, with a visible `focus-visible` style.
- Menus, dialogs and galleries must manage focus correctly (trap where modal, return focus on close, `Esc` to dismiss).
- Contrast: ≥ 4.5:1 for body text, ≥ 3:1 for large text and UI boundaries.
- Respect `prefers-reduced-motion`; Motion animations must degrade to no/low motion. A scroll reveal must never leave content invisible when JS is off or reduced motion is on.
- Transparent chrome over photography must remain readable with JavaScript off and under reduced motion: the overlay header has a `<noscript>` rule that restores the solid ivory surface, and its scroll switch animates colour only (never height or position), so it cannot cause layout shift.
- Set `lang="en"` on the document (already done in the root layout).

## 6. No unnecessary dependencies

- Every package must solve a present problem. "Might be useful later" is not a reason.
- Before adding one, check: is it maintained, is it tree-shakeable, what does it add to the client bundle, can the platform (Next.js/React/Tailwind) already do it?
- Client-side dependencies are the most expensive; prefer server-side or native solutions.
- Do not install Three.js or GSAP (client instruction). Motion and Lucide are approved; do not add a second animation or icon library.
- Removing a dependency requires checking every import and confirming the build.

## 7. No duplicated implementations

- Before writing a helper, button, section wrapper, WhatsApp link builder or formatted-price function, search the codebase.
- One canonical implementation per concern: one WhatsApp URL builder, one currency formatter, one set of UI primitives.
- Copy-pasting a component is acceptable only briefly to compare variants; the final change must consolidate or clearly justify both.
- Similar markup with different content is usually a prop, not a new component.
- If duplication already exists, do not spread it further — fix it in the change that touches it.

## 8. No unnecessary modifications to completed features

- Stay inside the requested scope. Do not refactor, rename, restyle or "clean up" unrelated files in the same change.
- The Phase 01.01 foundation is considered complete: package versions, scripts, folder layout and root layout are only changed when a task explicitly requires it.
- Do not upgrade dependencies opportunistically; upgrades are separate, reviewable tasks.
- Do not disable lint rules or add ignores to make a change pass.
- Formatting-only churn in files the task does not concern is a defect, not diligence.
- If an unrelated problem blocks the task, report it and ask before fixing it.

## 9. No fabricated business information

The client has supplied the business name, the Nigerian context, the fact that ready-made and custom furniture are produced, the official telephone/WhatsApp number, the Lagos address and the Instagram profile (`https://www.instagram.com/abitimluxury/`). Email, opening hours and the TikTok/Facebook profiles remain unsupplied.

- Never invent products, prices, dimensions, materials, testimonials, reviews, founding dates, staff, alternate addresses or phone numbers, email addresses, delivery areas, awards or opening hours.
- Never present placeholder content as real. Use clearly marked placeholders (e.g. `TODO(client): workshop address`) and keep them out of production.
- Contact details come from the central client-supplied configuration in `src/lib/site.ts`, never from a component literal or a guess. Missing slots stay `null`/empty and their UI stays hidden.
- Copy must be factual and attributable to the brief. Marketing tone is fine; invented specifics are not.
- When content is blocked pending the client, build the layout with explicit empty states rather than lorem ipsum that looks final.
- **Conceptual inspiration is not inventory.** Gallery designs and room scenes are references, not products: they carry no price, dimension, material, stock or availability field, are labelled conceptual, and any related enquiry must say it is a similar design rather than an existing Abitim product. Do not promote an inspiration entry into `catalogueProducts` until the piece and its details are verified.
- **Every WhatsApp message identifies the business and the subject.** Messages open with the full legal name "Abitim Luxury Furniture Enterprise", name the exact design or catalogue context, include the relevant route or `#slug` reference, and describe a conceptual design as a reference while asking about something "similar or adapted". They make no stock, price, availability, delivery or timing claim. Message builders live with their page's data or in `src/lib/`, never inline in a component.
- **Illustrative media is conceptual brand imagery, never verified Abitim property.** All 51 editorial, Inspiration and made-to-order photographs and the hero living-photograph film are AI-generated or AI-derived conceptual brand imagery, not photographs or recordings of Abitim's actual employees, workshop, stock or completed work. The site-level AI-imagery disclosure that lived in the footer (Phase 12.01) was removed by client decision on 2026-12-28 (commit 735e25a); the footer no longer renders it — do not reintroduce it without a separate decision, never remove or weaken the visible conceptual notes that remain (the `/inspiration` conceptual-reference notes and the made-to-order note on `/furniture`), and never add per-image badges or captions. Alt text, captions, band lines and prose describe the scene only — never a verified employee, workshop, product or completed project. The hero film (`public/images/abitim/hero/home-hero-living.mp4`) is illustrative imagery, not a recording of a real Abitim workshop, and follows the same rules. Real client-supplied assets replace conceptual media in place without component changes: a real photograph replaces the file at the manifest path with its manifest record re-synchronised (alt, dimensions, crops — as the three Nigerian-scene replacements did in Phases 11.02B–D and 11.03), a real workshop clip replaces the MP4 under the same filename (H.264 MP4, no audio; `HeroVideo` mounts it unchanged) together with a new opening-frame poster for the manifest still and a re-synchronised `home.hero` record — since Phase 14.07 the poster is the film's own first frame, so the handoff stays invisible — and `catalogueProducts` stays empty until the client verifies actual pieces and their details (PROJECT_SPEC §55, §58).

## 10. Testing after meaningful implementation changes

A change is not done because it compiles. Before handing off:

1. `npm run typecheck` — must pass.
2. `npm run lint` — must pass with no new warnings.
3. `npm run build` — must pass; check the route table and new warnings. Do not run a production build while the dev server is running.
4. `npm run dev` — load every affected route and exercise the golden path plus at least one edge case in a browser.
5. Check mobile (360 px) and desktop viewports; inspect the console and failed network requests.
6. Verify keyboard navigation and visible focus on anything interactive.
7. Confirm no fabricated content, no console errors and no broken images.

There is currently **no automated test framework** (no unit, component or end-to-end tests). The checks above plus production build are the baseline. Introducing Vitest, Testing Library or Playwright is an open decision for a later phase and must not be assumed available.

Documentation-only changes do not require a build, but must remain consistent with the code.

## 11. Design tokens and visual consistency

The design foundation in `src/app/globals.css` is the single source of truth for visual decisions. See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for the token tables, contrast measurements and interaction recipes.

- Use tokens instead of raw values: `bg-ivory`, `text-charcoal`, `text-page`, `text-body`, `px-gutter`, `py-section`, `max-w-content`, `rounded-xs`, `shadow-soft`, `ease-out-soft`, `duration-200`.
- No hard-coded hex colours, ad-hoc font sizes, arbitrary spacing scales or black-based shadows in components.
- Walnut (`#916B49`) is an accent for large display text, rules and icons. Small text and links use `--color-walnut-deep` (`#77553A`) for AA contrast. Never place small ivory text on a walnut background (4.23:1).
- Use the default focus-visible outline. On charcoal surfaces or over photography, use a variant that names an ivory outline (`Button variant="inverse"` or `accentOnDark`, `IconButton variant="ghost-inverse"`) or set `focus-visible:outline-ivory`; walnut-deep is only 2.37:1 against charcoal, and the charcoal accent ring measured 1.87–2.17:1 over the hero photograph.
- Text over the hero photograph is judged against the rendered background at each glyph (visible versus text-hidden screenshots), not a single sample point. The only permitted correction is a charcoal scrim adjustment; no text plates, blur, drop shadows or type-colour changes. Phase 08.05 tuned the tablet copy-side scrim and the `lg` mid-stop this way.
- Do not override a component variant's colours through `className`: `cn()` joins classes without resolving Tailwind conflicts, so stylesheet order decides. Add a named variant or tone instead (`accentOnDark`, `ghost-inverse` and the `ivory`/`overlay` tones were added this way in Phase 08.05A).
- Use the fluid type tokens rather than fixed responsive font sizes. Labels and buttons are uppercased at the component level, not baked into the size tokens.
- Use 2 px radii by default; larger radii are reserved for pills and avatars. Elevation uses the warm `shadow-soft` / `shadow-lifted` tokens.
- Motion uses the documented durations and easing and must respect `prefers-reduced-motion`. As of Phase 14.03 the motion system is: centralised config in `src/lib/motion.ts` (`EASE_OUT_SOFT`, `motionDurations`, `buildReveal`, `buildImageReveal`, `buildImageMaskReveal`, `revealViewport`); the `Reveal`/`ImageReveal` client leaves for below-the-fold scroll reveals (12/10 px settle, or the transform-free `mask` clip-path over 900 ms); first-paint CSS `motion-safe:` entrances at the same 550 ms text / 650 ms media rhythm plus the 900 ms `mask-reveal` on page-intro plates (the homepage hero headline and photograph have none and paint immediately — only its supporting copy and action row rise at 100/200 ms); the overlay header's colour-only scroll transition with a matching 300 ms wordmark tone fade; opt-in `PhotoFrame zoomOnHover` (linked media only, ≤1.03; the gallery's main plate uses 1.02 because it opens the viewer), each with a `focus`/`focus-within` counterpart; the hero's living-photograph film (`HeroVideo`, a client leaf that mounts only after hydration without reduced motion or save-data, fades in over 700 ms once playing, pauses when hidden or offscreen and unmounts to the still on error); two zero-JavaScript CSS scroll-driven depth layers (`.parallax-media` ±4 % inside a 5 % bleed, `.parallax-hero` 0→10 % behind the static copy) gated to `prefers-reduced-motion: no-preference` and `min-width: 48rem`; the tactile utilities (`underline-draw`/`underline-draw-on`, `.arrow-nudge-right/left/up/down/diag` gated to `(hover: hover)` and `no-preference`, hover block declared before the focus/active block so press wins) with press tones on every interactive surface; a 60 ms cadence on side-by-side card groups, `CustomFurnitureSteps` and `AboutOffers` (one documented cadence — no per-item stagger storms); a directional mobile-menu settle; and the product viewer's guarded 180 ms exit. Name `translate`/`scale` — not just `transform` — in custom transition lists, because Tailwind v4 emits the individual properties. Do not add a new animation library, a second scroll listener, parallax/looping/decorative motion beyond the single approved hero film, or a hover effect without a focus or press counterpart. Keep animation config out of section files and keep pages as Server Components.
- Add a new token only when a value is reused in two or more places or encodes a product decision. Add it in `@theme`, verify contrast, and update `DESIGN_SYSTEM.md` in the same change.
- Do not restyle the design system locally to suit one page. A visual change goes through the tokens and the documentation.

## 12. Metadata, canonical URLs and brand assets

The production domain is not yet verified. Metadata must never guess it.

- **One origin, one switch.** `siteUrl` in `siteConfig` (`src/lib/site.ts`) is the only place the production domain is configured. Never hard-code a host, an absolute canonical, an `og:url` or a sitemap base anywhere else. While `siteUrl` is `null`, nothing may publish an absolute URL or the localhost fallback.
- **Use `pageMetadata`.** Every public route passes `{ title, description, path }` to `pageMetadata` in `src/lib/seo.ts`; it derives the canonical, `og:url` presence, Open Graph fields and Twitter card. Exceptions (a `noindex` internal page, the 404) set their own metadata but must still set `openGraph: { images: [] }` so no fallback social image is emitted while the origin is unset.
- **No placeholder metadata in production.** Do not add a canonical host, `og:url`, social image URL, verification token or analytics tag until the corresponding value is supplied. Relative canonicals are intentional, not unfinished.
- **Indexing rules.** Public routes stay `index, follow`. `/design-system`, unknown products and 404s stay `noindex, nofollow`; do not disallow `/design-system` in `robots.ts`, because a crawler must fetch it for `noindex` to apply. Keep `/design-system` out of the sitemap and out of navigation.
- **Sitemap contents.** `src/app/sitemap.ts` derives entries from `navigationItems` plus published `catalogueProducts` only; never add a route that does not exist or an unknown product slug. It intentionally returns an empty `<urlset>` while no origin is set.
- **Brand assets.** `src/app/icon.svg` is the single icon source; `favicon.ico` and `apple-icon.png` are generated from it and committed. Do not draw a new logo or a different monogram without an approved brand file; when one arrives, replace the SVG and regenerate the raster files rather than editing metadata. `src/app/opengraph-image.tsx` must keep using the approved hero and brand typography — no product shots, offers, prices or contact details.
- **Analytics.** Do not install analytics, tracking pixels or consent tooling until a provider and privacy approach are approved. When approved, the single integration point is a `<Script>`/analytics component inside `<body>` in `src/app/layout.tsx`, with its ID from environment configuration.
- **Verify before hand-off.** Check the emitted `<head>` of every route in a production build with the origin unset (relative canonicals, no `og:image`) and, if the domain has been supplied, absolute URLs and a populated sitemap. Never leave a temporary test origin in `siteConfig`.

## 13. Production configuration and deployment

The site targets Vercel but is not deployed from this phase. Treat production configuration as part of the product, not an afterthought.

- **Test the production build.** `npm run typecheck`, `npm run lint` and `npm run build` must pass, and meaningful changes must be exercised with `npm run start` (not only the development server). Never run a build while the development server is running.
- **Headers live in one place.** Security headers are defined once in `next.config.ts` `headers()`. Do not add a `vercel.json` for headers, redirects or build settings, and do not add Vercel-specific dependencies; the framework preset is sufficient.
- **Keep the CSP conservative.** The current policy restricts only `frame-ancestors`, `base-uri`, `form-action` and `object-src` so it cannot break Next.js chunks, inline flight data, the image optimiser or self-hosted fonts. Do not add `default-src`, `script-src` or `style-src` without confirming static rendering survives; a nonce policy implies dynamic rendering and is not acceptable for this static-first site.
- **No secrets, no invented environment variables.** The application reads no environment variables today. Do not add one unless a real provider requires it, document it in README/ARCHITECTURE, and keep `.env*` git-ignored. Never commit credentials or measurement IDs.
- **Local assets only.** Images stay under `public/images/abitim/` and render through `next/image`. Do not add remote image hosts or loosen `images` configuration without approval.
- **Proxy stays minimal.** `src/proxy.ts` exists only to turn unknown product slugs into a genuine 404 under Cache Components. Keep its matcher narrow; do not add redirect logic, geo logic or authentication there without a documented requirement.
- **Domain switch unchanged.** `siteConfig.siteUrl` remains `null` until the verified origin is supplied; never substitute localhost or a test origin. A production build may warn about `metadataBase` while unset — confirm no localhost URL reaches the HTML rather than inventing a domain.
- **Honest deployment claims.** Do not describe the site as penetration-tested, launch-ready or deployed. Report the tests actually run, and the ones that could not be run, in the completion report.

## 14. JavaScript budget and bundle discipline

The framework sets the floor; do not chase a smaller number by moving bytes around.

- **Measure what ships.** Read the `<script>` tags in the prerendered HTML and the bytes on disk. Do not quote `next analyze` part sizes as output sizes — they are unminified source. Separate modern scripts from the `noModule` legacy polyfill, and do not include post-load prefetch traffic in a route's initial payload.
- **State the baseline honestly.** The current baseline is 482,068–596,694 B raw per route; the framework and shared shell are 482,068 B and Motion adds 92,160 B on animated routes. Document that split in any performance report rather than implying application code is the cost.
- **Justify every client boundary.** `"use client"` requires state, an event handler, a browser API or an approved animation. Keep pages as Server Components; the shared `SectionNav` (category strips) is the model for optional client behaviour that still works without JavaScript.
- **Do not reimplement approved motion to save bytes.** The reveal language is a product decision, not an optimisation target. Do not replace it with ad-hoc CSS/`IntersectionObserver` code, remove it, or add an animation library.
- **Deferral must remove total work.** A lazy or async chunk that is fetched immediately after hydration shifts bytes and can compete with the LCP image; it is not a real saving. If `LazyMotion` is ever adopted, use one provider near the root — never one per component — and keep `m` components inside it.
- **No bundle-driven rewrites.** Do not rewrite the architecture, change image quality, add dependencies or restructure routes to reduce a score. Route-scoped chunks (the product gallery) stay route-scoped.
- **Lab data is not field data.** Report local `next start` and headless-browser figures as lab measurements. Local `next start` gzip-compresses negotiated responses; it does not serve identity encoding. Never claim Core Web Vitals pass without real-user measurement.

---

## Definition of done

- [ ] Scope matches the task; no drive-by changes.
- [ ] Mobile-first layout verified at 360 px and desktop.
- [ ] Components placed in the correct group and typed.
- [ ] Typecheck, lint and build pass.
- [ ] Runtime-affecting changes are exercised against `next start`, not only the dev server.
- [ ] Keyboard, focus, labels, alt text and contrast checked.
- [ ] No new dependency without justification.
- [ ] No duplicated logic and no fabricated content.
- [ ] Implemented vs planned is accurately reflected in the docs when behaviour changes.

## Documentation upkeep

[PROJECT_SPEC.md](./PROJECT_SPEC.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) and this file are the source of truth for scope, structure, design and process. When a decision marked **[Open]** is resolved, update the relevant document in the same change. Do not let the docs describe features that do not exist, or omit features that do.
