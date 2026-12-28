# Abitim Luxury Furniture Enterprise

Premium digital showroom for Abitim Luxury Furniture Enterprise — a Nigerian furniture workshop producing ready-made and custom furniture. The site is a mobile-first Next.js application built for high-quality product photography, smooth browsing and quotation enquiries.

> **Phase 14.07 — Hero poster matched to the hero film.** The homepage hero still (`home.hero`) is now the opening frame of the installed workshop film (`hero/home-hero-living.mp4`), ending the mismatch where the old craftsman still showed first and a different scene dissolved over it once the film began. The film's first frame was extracted losslessly at t=0 from the 1280×720 MP4 and Lanczos3-resampled to a 2560×1440 progressive JPEG (q90, 189 KB) at the new path `hero/home-hero-living-poster.jpeg` (renamed rather than overwritten, so no cache can serve the old still); `home-hero-editorial.jpeg` was deleted. `HeroMedia`'s `object-position` was aligned with `HeroVideo`'s (`62% 50%` phones, `60% 58%` `md`, `60% 62%` `lg`), and the `home.hero` manifest record was re-synchronised (filename, subject, crops, focal point, alt). The film opens with baked widescreen matte bands (69–70 px, about 9.6% top and bottom of 720) that retract to full bleed by about 2.05 s; the poster carries the same bands, so the still and the film's opening frames are identical and the 700 ms fade-in is invisible. Reduced-motion, save-data and no-JS visitors see only that poster frame, letterboxed as the film's own opening is. The `next/og` social card now oversizes the poster to crop the matte, so the card stays full-bleed. Browser-verified at 1440, 1920, 768 and 390 px: the film's first frame and the poster differ by under 1/255 on average (no ghosted dissolve), computed `object-position` matches on both layers, CLS 0, no overflow, no console errors, reduced-motion and blocked-MP4 loads keep the poster. Typecheck, lint and production build pass; ARCHITECTURE, DESIGN_SYSTEM §12/§23/§26 and PROJECT_SPEC §58 are synced.

> **Phase 14.06 — Made-to-order collection and catalogue reframe.** The `/furniture` empty-catalogue status block ("The online catalogue is not published yet…") was removed, together with every "not published yet" phrase in the catalogue intro, room chapters, WhatsApp prefill, invitation and 404 copy. In its place the page now carries `CatalogueMadeToOrder`, a made-to-order collection of 15 new conceptual studio photographs grouped by room (living room, dining, bedroom & storage — five pieces each) in a one/two/three-column card grid, each card with a name, one-line description and a per-piece WhatsApp enquiry built by `src/lib/catalogue-enquiry.ts`; cards are anchored (`#made-to-order-<slug>`) and described as made-to-order designs, not stock. The 15 images are 4:5 JPEG masters (1024×1280, resampled from 895×1120–1024×1280 generations) in the new `public/images/abitim/made-to-order/` directory, registered in the manifest as `catalogue.made.*` (51 positions in total, all supplied). `CatalogueBrowsing` now renders only when verified products exist, `catalogueProducts` remains empty, and no product detail route was created. The Our Craft "Ready-made furniture" line was aligned with the made-to-order wording. Typecheck, lint and production build pass. ARCHITECTURE, DESIGN_SYSTEM §23 and PROJECT_SPEC §57 are synced.

> **Phase 14.05 — Headline hierarchy and intro alignment audit.** Every public `h1` was checked across 320–1920 px: all use Cormorant Garamond 500 and stay above the fold. The five interior intros (`CatalogueIntro`, `InspirationIntro`, `ContactIntro`, `AboutIntro`, `CustomFurnitureIntro`) now share `lg:items-start`, with supporting copy and the Contact action column at `lg:mt-10`, so every interior headline begins at the same position (154 px from the document top below `lg`, 202 px from `lg`) and is read before the supporting copy; previously bottom/centre alignment pushed the catalogue `h1` below its paragraph. The Inspiration `h1` and closing title were normalised to sentence case ("Find your next favourite piece.", "Have something different in mind?"). ARCHITECTURE, DESIGN_SYSTEM and PROJECT_SPEC §56 are synced.

> **Phase 14.04 — Immersive motion, Phase D: authenticity layer and final verification.** The closing phase integrated the hero living-photograph film as the site's first living-media slot — a self-generated loop derived from the approved still, covered by the existing footer AI-imagery disclosure (wording reviewed and left unchanged) and replaceable by real workshop footage at the same path with no component change — and recorded the authenticity assets still pending from the client: verified catalogue inventory and real product photography (`catalogueProducts` stays empty; the product components are already built and typechecked), and real photographs of the Abitim workshop, staff, premises and finished work to replace the 36 AI-generated conceptual masters (manifest-path swap plus record re-sync). No code, motion, token, copy or dependency changed. Documentation was synchronised across README, PROJECT_SPEC §55, DESIGN_SYSTEM, ARCHITECTURE and DEVELOPMENT_RULES (the §11 motion rule rewritten to the current Phase 14.03 system and a new illustrative-media/replacement rule added to §9). A final whole-stack production audit reported 61 checks with 0 failures: the hero fills the viewport with the film playing at 360–1920 px, overflow 0, CLS 0, footer disclosure on every route, reduced-motion and no-JS passes clean (no video element, zero MP4 requests, all 15 reveals visible), a 10-stop keyboard walk with visible 2 px outlines, and zero runtime errors; typecheck, lint and build pass, and the Phase 14.03 61-check and 48-run sweep results stand on the same build. Nothing was deployed.

> **Phase 14.03 — Immersive motion, Phase C: tactile micro-interactions.** Hover and press feedback was made consistent across the site with zero new dependencies. `globals.css` adds two composable utilities — `underline-draw` (a 1 px currentColor background gradient that grows from the left over 300 ms `--ease-out-soft`, no pseudo-element and no layout shift) and `underline-draw-on` — plus directional `.arrow-nudge-right/left/up/down/diag` classes that ease arrows 3 px on hover and `focus-visible` and 2 px on press (`active`), gated to hover-capable pointers and `prefers-reduced-motion: no-preference`, with the hover block declared before focus/active so the shorter press offset wins while a pointer is down. `PhotoFrame zoomOnHover` and `CollectionMedia` now match hover with `group-focus-within` (zoom 1.03, `line-strong` border) and add an `active` border; featured-collection, About-spaces and closing link rows draw the underline and arrow; catalogue and product rows gained `focus-visible`/`active` surface states; `SectionNav`, mobile navigation, footer, contact, social and gallery controls gained `active:` press tones; `CustomFurnitureSteps` and `AboutOffers` reveal their items on a 60 ms stagger (the `InspirationRooms` caption now settles at 60 ms too). No hover-only feedback exists anywhere — every hover state has a keyboard-focus or press counterpart — and no copy, token, image, route or dependency changed. Production audit: 61 targeted checks (real mouse, keyboard and touch input) with 0 failures; 48-run sweep (6 routes × 8 widths 360–1920 px) with overflow 0, CLS 0, hidden reveals 0 and 0 console/exception/network errors; reduced-motion and touch-emulation passes clean; typecheck, lint and build pass. Nothing was deployed.

> **Phase 14.02 — Immersive motion, Phase B: pacing, full-bleed moments and mask reveals.** Page rhythm was tightened (`FeaturedCollections`, `SignatureFurniture` and `CraftsmanshipStory` at `py-section-sm lg:py-24`; tighter heading gaps, signature rows `lg:py-10`, catalogue rooms `lg:py-12`; mirrored rows corrected to five-column text columns for symmetric desktop gutters). Three full-bleed editorial bands — one each on `/`, `/custom-furniture` and `/about` — were inserted between chapters via the new Server component `FullBleedBand` and typed `src/data/editorial-bands.ts`; each reuses an existing manifest photograph and one line of existing approved copy, with `4/3 → 2/1 → 21/9` (cap 45 rem) framing, soft charcoal scrims and an ivory serif caption. `ImageReveal` gained a transform-free `mask` variant (`clip-path` inset reveal, 900 ms) used by the bands, craftsmanship story and inspiration rooms, plus the matching `motion-safe:animate-mask` CSS entrance on page-intro figures; reduced-motion and no-JS force `clip-path: none`. Two zero-JavaScript CSS scroll-driven animations add subtle depth from 768 px up (and never under reduced motion): `.parallax-media` drifts ±4% inside a 5% bleed on `PhotoFrame parallax` media and bands, and `.parallax-hero` drifts the hero photograph and film 0→10% behind the static copy; clippers use `overflow-clip` so `view()` timelines are not frozen by a scroll container. Production audit at eight widths × five routes (40 runs): overflow 0, CLS 0, hidden/clipped reveals 0, broken images 0, console/network errors 0; parallax active at ≥768 px and `none` below; reduced-motion and no-JS passes clean; a follow-up post-scroll pass confirmed band images lazy-load and decode on every band route; typecheck, lint and build pass. Nothing was deployed.

> **Phase 14.01 — Immersive motion, Phase A: living hero photograph.** The homepage hero now plays a self-generated, seamless 14-second living-photograph film (`public/images/abitim/hero/home-hero-living.mp4`, 1920×1080, H.264, 3.3 MB, no audio) rendered from the approved still: a slow camera push/pull and lateral drift, window light shafts that brighten and dim, a breathing window bloom and dust motes drifting in the beams. `HeroVideo` is a new client leaf layered over the still inside `HeroMedia`. The poster `next/image` remains the LCP element and permanent fallback; the video mounts only after hydration when `prefers-reduced-motion` is not set and `saveData` is off, fades in over 700 ms once frames are playing, pauses when hidden or offscreen, and unmounts on error. The headline and photograph still paint in their final state with no entrance; only the supporting paragraph and action row settle in with CSS `motion-safe:animate-rise` at 100/200 ms. Production audit at eight widths (360–1920 px): hero equals the viewport height, CLS 0, no overflow, video playing muted/looping/inline and out of the tab order at every width, both actions in view; reduced-motion and save-data loads mounted no video and requested zero video bytes; no-JS left the still-based hero intact; keyboard and focus unchanged. Typecheck, lint and production build pass; nothing was deployed.

> **Phase 13.01 — Final technical quality and production integration review.** A read-only pre-deployment audit of the six public routes, the dynamic product route and the production configuration found no reproducible code, routing, metadata, security, image or business-information defect, and no source file was changed. The production `next start` build was exercised over 48 route/width runs (6 routes × 360/390/430/768/1024/1280/1440/1920 px) with zero horizontal overflow, CLS 0, console errors 0, exceptions 0 and failed requests 0. All 36 manifest photographs exist exactly once, meet their declared minimum dimensions and aspects, render through `next/image` as AVIF with truthful non-empty alt text, and only the hero is eager with `fetchPriority="high"`. `/furniture/<unknown>` and unknown top-level paths return a genuine 404 with `noindex` through `src/proxy.ts` and the branded page, with no fixtures or product links rendered while `catalogueProducts` is empty. Every route ships a relative canonical, distinct title and description, Open Graph/Twitter fields and the shared 1200×630 OG image file; absolute canonicals, `og:url`, `og:image`, sitemap entries and the robots `Sitemap:` line stay withheld while `siteConfig.siteUrl` is `null`, which is also the only build warning. Security headers (nosniff, DENY framing, strict-origin-when-cross-origin, Permissions-Policy and the restricted CSP) apply in production with no `X-Powered-By`; there are no third-party scripts, environment reads or unsafe HTML. All 25 WhatsApp links across the six routes use `2348068857176`, decode to the expected prefilled messages and open `_blank` with `noopener noreferrer`; the two contact `tel:` links resolve to `+2348068857176`, the address is the supplied Hilltop Estate line, and no email, hours or social profile is invented. `npm audit` reports zero vulnerabilities in production and development, the lockfile is in sync and every direct dependency is used. Launch still requires the verified domain in `siteConfig.siteUrl` (then the sitemap, absolute canonicals, `og:url`, the social image and the robots `Sitemap:` line activate automatically), the verified product inventory, and optional email/hours/social/legal/analytics decisions; the build also needs network access to Google Fonts, and the 33 untouched `vibe_images/` generation masters should be excluded from the repository. Nothing was deployed.

> **Phase 12.05 — Header navigation refinement.** The desktop header is now a three-column grid: the wordmark holds the left column, the five primary links (Home, Collections, Inspiration, Custom Furniture, Our Craft) spread evenly across the flexible centre with `justify-between` and no wrapping, and Enquire stays right-aligned. Contact was removed from both primary navigations because Enquire already opens `/contact`; the mobile menu now lists the same five destinations, and the footer and sitemap source list keep Contact. The Contact page, metadata, business details, WhatsApp and telephone links are untouched. The old six-link bar over-subscribed the 1024 px layout — "Custom Furniture" and "Our Craft" measured 109/61 px against natural 145/81 px — while the five links now render at natural width with even 24–28 px gaps (scrollbar-dependent) and 32 px clear space to each neighbouring zone; at 1280–1920 px the gaps settle at 53–59 px. Header heights (81/97 px), typography, tones, hover/active/focus styles and the overlay scroll behaviour are unchanged. The 48-run production audit reported zero overflow and no collisions at 360–1920 px, `/contact` still returns 200, the 390 px menu opens with five 56 px rows plus Enquire and closes on Escape with focus returned, keyboard focus rings and reduced-motion behaviour are intact, and typecheck, lint and a fresh production build pass; nothing was deployed.

> **Phase 12.03 — Final interaction and visual experience refinement.** Every public route was audited as one interaction system, and three evidence-backed defects were fixed. The Inspiration category index now uses the catalogue's scroll-spy: `CatalogueRoomNav` became the shared `layout/SectionNav`, so both strips mark the section in view with `aria-current="location"`, a 2 px walnut rule and charcoal index/arrow, while still working as plain anchors without JavaScript. The non-linked Inspiration design studies no longer zoom on hover, leaving zoom only on genuinely linked media, and the custom-furniture closing's secondary action grew from 48 px to 56 px to match its paired WhatsApp action. Active navigation, SPA back/forward, anchor landings, header scroll states, all 25 WhatsApp messages (editable, correct business, no invented stock or prices), image loading/alt/crops, the mobile menu, keyboard focus, reduced motion and no-JS rendering were re-verified in the production build at six routes × eight widths (360–1920 px): zero horizontal overflow, zero CLS, zero hidden reveals, zero console/exception/request errors and one `h1` per route. Underline-opacity, indentation, breadcrumb-target and strip-height differences were examined and deliberately left unchanged because they encode intended emphasis or have no rendered effect. No dependency, route, token, image, copy or business detail changed. Typecheck, lint and build pass; nothing was deployed.

> **Phase 12.02 — Advanced motion, interaction and experience refinement.** The Phase 07 motion foundation was audited and refined in place: CSS intro entrances now run 550/650 ms to match the Motion reveals; the mobile menu settles 8 px while fading instead of only fading; the solid-tone desktop navigation gained the inverse tone's hover underline; the wordmark fades between tones with the header surface; homepage secondary collection cards and About room cards stagger on a 60 ms cadence; the product gallery's main photograph gives `scale-[1.02]` hover feedback; and the full-screen viewer now fades out over 180 ms before closing, with Escape routed through the same path and immediate dismissal under reduced motion. No animation library, dependency, token, section-level client component or scroll listener was added — the seven client leaves are unchanged, and the homepage hero deliberately keeps no entrance. Verified with a temporary catalogue fixture (removed before building): hover scale, viewer open/arrow/close/Escape/focus-return, reduced-motion dismissal, the menu transition sampled mid-animation and the nav hover underline all behave as specified. The production build then passed 6 routes × 8 widths (360/390/430/768/1024/1280/1440/1920, 48 visits) with zero horizontal overflow, zero CLS, zero hidden reveals, zero console/exception/request errors; reduced motion showed no running animations, and with JavaScript disabled the homepage still renders every reveal, its solid header, hero photograph and headline. Typecheck, lint and build pass; nothing was deployed.

> **Phase 12.01 — Pre-launch readiness audit and final refinements.** The footer now carries the approved AI-imagery disclosure as one small sand sentence above the copyright row — existing `text-small` token, `max-w-3xl`, natural wrapping on phones, no badge, icon, per-image caption or new component, and the Inspiration conceptual-design disclaimer untouched. The launch audit re-verified metadata, relative canonicals, Open Graph/Twitter withholding, the empty sitemap and `Sitemap:`-less robots file, icons, security headers and CSP, image priorities, reduced motion, the seven justified client leaves and all six public routes at 360–1920 px. Two defects were fixed: `src/app/opengraph-image.tsx` still described the pre-11.01A living-room hero and now describes the installed craftsman photograph, and the stretched-link card overlays in `FeaturedCollections` and `AboutSpaces` moved from `::after` pseudo-elements to a real `aria-hidden` absolute span — Chromium reported the pseudo boxes as anonymous layout shifts (0.25–0.57) while scrolling the homepage, and the audit now records zero CLS with identical geometry, hover/focus styling and click behaviour. `siteUrl` stays `null`; the verified domain, official brand assets, business email, opening hours, social URLs, catalogue inventory and analytics decision remain launch dependencies, while email/hours/social and legal pages are optional. No image, route layout, inventory or dependency changed. A later copy refinement removed the hero's "Nigerian furniture workshop" eyebrow and its hairline so the headline opens the composition; the `Eyebrow` `ivory` tone, unused everywhere else, was removed with it. Typecheck, lint and build pass; nothing was deployed.

> **Phase 11.03 — Nigerian image metadata and documentation synchronization.** The three manifest records whose photographs were replaced in Phases 11.02B–D now describe their installed files exactly. `home.craftsmanship` (craftsman hand-sanding a chair crest rail), `catalogue.intro` (showroom table, maker and workshop bench) and `custom-furniture.intro` (maker marking joinery on a clamped console leg) carry corrected alt text, intended subject, aspect, minimum dimensions, desktop/mobile crop guidance and focal notes. Minimums now equal the installed masters — 2000×2500 for the two portraits, 3360×1440 for the panorama — with no minimum exceeding a file; the documentation still records the smaller native generations (928×1152 and 1584×672) that were Lanczos3-resampled, so the upscale is not passed off as native detail. Aspect contracts (4:3→4:5, 4:3→4:5, 4:3/16:9/21:9) and focal points are unchanged, and `PhotoFrame` was not touched. PROJECT_SPEC §26, ARCHITECTURE, DESIGN_SYSTEM §23 and DEVELOPMENT_RULES now match. The disclosure audit found visible conceptual wording only on `/inspiration`; supplied photographs on the homepage, catalogue, custom-furniture and about pages carry no visible AI/conceptual note, and the smallest improvement — one restrained site-level line — is recommended but not implemented. No image bytes, component, layout, navigation, copy or dependency changed; typecheck, lint and build pass; nothing was deployed.

> **Phase 11.02 — Full-viewport homepage hero.** The hero now fills the viewport at every breakpoint: `min-h-[100svh]` replaces the 80–86 svh band, so the first screen is entirely photographic with no sliver of the next section at the fold. Only one Tailwind class changed; the image, scrims, copy, actions, header overlay and layout are untouched. `svh` keeps the height stable while mobile browser toolbars show or hide. At 360–1920 px the section measures exactly the viewport (640/844/932/1024/768/800/900/1080 px) with zero horizontal overflow and both actions fully visible. Typecheck, lint and build pass; nothing was deployed.

> **Phase 11.01B — Hero image metadata and documentation synchronization.** The `home.hero` manifest record and every document that describes the homepage hero now match the approved Phase 11.01A photograph: a wide 16:9 editorial scene of a Black Nigerian furniture craftsman shaping a wooden dining chair with a hand plane in a professional Nigerian workshop, composed toward the right with calm left-side space for the copy. The manifest was updated (intended subject, 16:9 aspect, 2400×1350 minimum, desktop/mobile crop notes, focal note `55% 50% phones · 50% 58% md · 50% 62% lg`, and the alt text "A Nigerian furniture craftsman shaping the crest rail of a wooden dining chair in his workshop."); the placeholder fields are unchanged because they describe the fallback artwork. The documentation keeps the distinction between AI-generated conceptual brand imagery and verified business photography: the hero is not a photograph of an Abitim employee or the actual workshop. No image was generated or replaced, and no layout, navigation, copy, CTA, manifest schema, dependency or other asset changed. Typecheck, lint and build pass; nothing was deployed.

> **Phase 11.01A — Nigerian furniture-maker hero image.** The homepage hero photograph was regenerated as a single 16:9 editorial scene: a Black Nigerian craftsman (30–45) actively shaping a wooden dining chair with a hand plane, set toward the right of a neat professional Nigerian workshop — painted block walls, louvred daylight windows, organised hand tools, timber storage and a workbench — with calm negative space on the left for the hero copy. Premium natural daylight, restrained warm wood tones, no text, logos, watermarks or non-African models. The native 1376×768 output was Lanczos3-resampled to a 2560×1440 master with no stretching and installed at `public/images/abitim/hero/home-hero-editorial.jpeg` (399 KB baseline JPEG). Seven QC checks passed after rejecting several weaker generations; eight-width production review found no overflow, console errors or failed requests. Website source files, layout, navigation, copy, buttons and other images were untouched, and nothing was deployed. The manifest and documentation were synchronized in Phase 11.01B.

> **Phase 10.02.02 — Homepage hero conversion enhancement.** The hero's secondary action is now a direct WhatsApp path: "Discuss a furniture project" sits beside the unchanged "Explore furniture" primary and opens the verified number with the shared custom-enquiry message in a new tab. Both actions are 48 px, stay on one line at every width, stack full width on phones and share one row from 768 px (199 + 285 px). The full-bleed photograph, overlay header, scrims, copy and crop are untouched, and no floating button, dependency, token or variant was added. At eight widths (360–1920 px) there is zero overflow, CLS 0, no console or failed-request errors; the action is the fourth Tab stop with a visible focus ring and is reduced-motion safe. All 25 WhatsApp links across the six public routes validate against `2348068857176`. Typecheck, lint and build pass; nothing was deployed.

> **Phase 10.02.01 — Conversion coverage completion.** Every public route now offers a direct WhatsApp path. Our Craft's closing section gained a primary "Discuss a furniture project" action above its three links, with "Contact Abitim" kept as a secondary option, bringing the site to 24 WhatsApp actions (1 on `/`, 2 on `/furniture`, 15 on `/inspiration`, 2 on `/custom-furniture`, 1 on `/about`, 3 on `/contact`). A persistent mobile button was prototyped as a 52 px probe at 360/390/430 px and rejected: it covered photographs in 19 of 90 scroll states, covered real controls in 3 and floated over the open menu, so no floating action — mobile or desktop — was added. All 24 messages validate with zero failures, the 36-run regression has no overflow, console errors or failed requests, and typecheck, lint and build pass. The verified number `2348068857176` is unchanged and nothing was deployed.

> **Phase 10.02 — Customer journey and conversion experience audit.** The enquiry journey was mapped across all six public routes and every WhatsApp handoff was decoded and read. The refinements stay within the existing design: the homepage closing invitation now offers "Enquire on WhatsApp" beside "Discuss your idea", the catalogue introduction and empty state start a catalogue-specific message directly (previously the nearest enquiry was roughly 3,650 px down the page at 390 px), and Our Craft's closing list gained "Contact Abitim". Every message now names Abitim Luxury Furniture Enterprise in full; the 15 Inspiration messages are unique, ask about a similar or adapted piece, cite their `#slug`, and run 317–345 characters; the page note explains the message can be reviewed before sending. `about` kept zero WhatsApp actions at the time and routed to `/contact` (Phase 10.02.01 has since added a direct closing action). The verified number `2348068857176` is unchanged. No popup, floating element, form, account, payment, database or dependency was added. Typecheck, lint, build and the 36-run regression pass; nothing was deployed.

> **Phase 10.01 — Full website visual quality assurance.** All six public routes and the internal `/design-system` showcase were inspected in production at eight widths (360–1920 px) with viewport and full-page screenshots, CLS observers, image-decode checks, link inventories, keyboard walks and reduced-motion emulation. The site reads as one coherent editorial showroom; one visual defect was confirmed and fixed — the Inspiration category index now becomes the divided, sticky five-column strip from `lg` (not `md`) and keeps 16 px body labels with balanced wrapping, so it measures 78 px with two-line long names instead of 105–121 px with a three-line "Consoles & Occasional". Nothing was redesigned, no token, font, image, copy string, contact detail or dependency changed; typecheck, lint, build and the 56-run regression pass.

> **Phase 09.05 — Inspiration gallery photography.** All 18 conceptual Inspiration images were generated with the environment's native image-generation tool, inspected individually, resampled and integrated: 15 furniture studies at 1600 × 2000 (4:5) and 3 room scenes at 2400 × 1350 (16:9), each a 300–528 KB JPEG. Every file was generated separately for its exact subject — no collage, stock image, SVG substitute or remote URL is used. The generator's native output was 928 × 1152 to 1024 × 1280 for furniture and 1376 × 768 to 1792 × 1024 for rooms, so the delivered pictures are Lanczos3 resamples to the declared minimum frame, not native captures at those dimensions. All 18 manifest entries are now `supplied`; the pending placeholder remains only as a fallback. Verified in production at 390–1920 px: 18/18 images decoded, no broken or non-200 image responses, CLS 0, no overflow, all 15 WhatsApp actions intact. No dependency was added; typecheck, lint and build pass.

> **Phase 09.04 — Inspiration gallery architecture and experience.** A new `/inspiration` route presents conceptual furniture design ideas (`Chairs`, `Tables`, `Sofas`, `Wardrobes and Storage`, `Consoles and Occasional Furniture`) and conceptual room scenes (`Living Room`, `Dining Room`, `Bedroom`) as an editorial gallery, not an e-commerce catalogue. It adds 15 typed design entries and 3 room entries in `src/data/inspiration.ts`, zero-JS anchor category navigation, and a per-design "Enquire About a Similar Design" WhatsApp action built by `src/lib/inspiration-enquiry.ts` that states the design is a conceptual reference, not existing inventory. All 18 new image positions were declared in the manifest with exact filenames, aspect ratios, resolutions, crops and alt text; no photograph existed yet, no price/material/dimension claim is made, the catalogue remains empty and no existing page, hero or contact detail changed. The photography arrived separately in Phase 09.05 (above). Typecheck, lint, build and the eight-width regression passed.

> **Phase 09.03 — JavaScript bundle and performance deep audit.** The production bundle was mapped route by route and every `"use client"` boundary was audited; no code change was warranted. The homepage loads 595,102 B of modern JavaScript initially (188,631 B gzip, 163,244 B Brotli), plus a 112,594 B legacy `noModule` polyfill that modern browsers never fetch. Of that modern total, 482,068 B (145,120 B gzip) is the Next.js/React framework and shared shell, 92,160 B (35,667 B gzip, about 19%) is Motion serving the approved editorial reveals, and roughly 21 KB raw is homepage application code. Motion's drag, layout and projection features are already code-split into chunks the browser never requests, and the product gallery's chunk loads only on product routes (none published). The 707,696 B / 11-chunk figure quoted in Phase 09.02 counted the legacy polyfill; it is corrected here. A controlled LazyMotion experiment moved Motion's 52.9 KB feature chunk off the initial payload (about 22.5 KB gzip), but total bytes were unchanged, the chunk was still fetched immediately after hydration in competition with the hero image, and it required per-instance feature providers — rejected as a numerical shift rather than a real saving. The shipped build is byte-identical to the approved Phase 09.02 output; typecheck, lint, build and the eight-width regression pass. All measurements are local lab data, not field Core Web Vitals.

> **Phase 09.02 — production readiness and deployment preparation.** The site was audited and hardened for a Vercel production deployment without deploying it. `next.config.ts` sends baseline security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and a conservative CSP limited to framing, base-URI, form-action and plugin content) and stops advertising `X-Powered-By`. The production build was exercised route by route: all pages, icons, `sitemap.xml`, `robots.txt` and the Open Graph image resolve, unknown products return a genuine 404 through `src/proxy.ts`, image optimisation serves AVIF/WebP, and no localhost URL leaks into metadata. `siteConfig.siteUrl` remains `null` until the verified domain is supplied. The audit summary is superseded by Phase 09.03 only where noted above; the deployment guidance and limitations below remain current.

## Tech stack

| Layer      | Choice                            | Version |
| ---------- | --------------------------------- | ------- |
| Framework  | Next.js (App Router)              | 16.5.0  |
| UI runtime | React / React DOM                 | 19.3.1  |
| Language   | TypeScript                        | 5.9.3   |
| Styling    | Tailwind CSS (v4, Turbopack)      | 4.3.3   |
| Fonts      | Cormorant Garamond + Manrope      | via `next/font` |
| Animation  | Motion for React (`motion`)       | 15.0.1  |
| Icons      | Lucide (`lucide-react`)           | 1.88.0  |
| Linting    | ESLint + `eslint-config-next`     | 10.16.0 |

Requires **Node.js 20.9+**. Developed on Node 24 with npm.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command             | Description                                |
| ------------------- | ------------------------------------------ |
| `npm run dev`       | Start the development server (Turbopack)   |
| `npm run build`     | Create a production build                  |
| `npm run start`     | Serve the production build                 |
| `npm run lint`      | Run ESLint                                 |
| `npm run typecheck` | Run TypeScript without emitting output     |

## Design system

The visual system is implemented in [`src/app/globals.css`](src/app/globals.css) and documented in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): brand palette and supporting colours, Cormorant Garamond display type with Manrope interface type, a fluid type scale, spacing/gutter/section tokens, containers, radii, warm shadows, motion tokens and responsive breakpoints.

Reusable primitives live in `src/components/ui/`: `Button`, `IconButton`, `Container`, `SectionHeading`, `Eyebrow`, `Divider`, `Field`, `Input`, `Textarea`, `Select` and `PhotoFrame`. They are Server Components, use the design tokens only and add no dependencies. `PhotoFrame` is the single renderer for editorial imagery: given a resolved asset it draws the `next/image` figure, and given no file it keeps the labelled conceptual placeholder. A temporary showcase at `/design-system` renders every variant and state; it is `noindex`, unlinked and will be removed before launch.

The site header and navigation live in `src/components/layout/`: `Header`, `Wordmark`, `DesktopNavigation`, `MobileNavigation`, `NavLink` and the shared `SectionNav` category strip, with navigation items in `src/lib/navigation.ts`. `Header` is a small client component: on `/` it is fixed and transparent over the full-bleed hero and becomes the solid ivory bar after 12 px of scroll (with inverse tones and an `accentOnDark` action while transparent, plus a no-JS fallback); every other route keeps the sticky ivory header. The `Footer` in the same folder closes every route on a charcoal surface. `src/app/layout.tsx` owns the shared frame — skip link, header, single `<main id="main-content">` and footer — plus global metadata defaults; route files compose only the content inside `<main>`.

The homepage hero lives in `src/components/home/` (`Hero`, `HeroMedia`) with its typed copy in `src/data/home.ts`, including the hero's direct WhatsApp label and shared custom message. Since Phase 08.05A it is a full-bleed photograph with the copy overlaid bottom-left; since Phase 10.02.02 its second action opens WhatsApp directly beside the catalogue primary. `HeroMedia` is the isolated absolute media layer (eager `next/image` plus charcoal scrims) whose still is the opening frame of the hero film, and since Phase 14.01 `HeroVideo` layers the film over that still only when motion is welcome and data-saving is off, sharing its crop and `object-position` so the handoff is invisible; the headline and photograph still have no entrance, while only the supporting copy and actions settle in with CSS. The featured collections section follows it in the same folder (`FeaturedCollections`, `CollectionMedia`), with typed category content in `src/data/collections.ts`. The signature furniture section follows that (`SignatureFurniture`, `SignatureMedia`), with typed highlight content in `src/data/signature-furniture.ts`. The craftsmanship story follows (`CraftsmanshipStory`, `CraftsmanshipMedia`), with typed philosophy copy in `src/data/craftsmanship.ts`. The custom furniture invitation closes the page (`CustomFurnitureCTA`), with typed copy and action target in `src/data/custom-furniture-cta.ts`. The homepage is complete. The furniture catalogue page lives in `src/components/catalogue/` (`CatalogueIntro`, `CatalogueMedia`, `CatalogueRooms`, `CatalogueBrowsing`, `CatalogueMadeToOrder`, `CatalogueInvitation`, `CatalogueClosing`) with its category strip rendered by the shared `SectionNav` in `src/components/layout/`; copy, 15 made-to-order pieces and an empty typed product list live in `src/data/catalogue.ts`, and `src/lib/catalogue-enquiry.ts` builds each made-to-order piece's WhatsApp message. The custom furniture page lives in `src/components/custom-furniture/` (`CustomFurnitureIntro`, `CustomFurnitureMedia`, `CustomFurnitureIdea`, `CustomFurnitureShare`, `CustomFurnitureSteps`, `CustomFurnitureClosing`), with typed copy in `src/data/custom-furniture.ts`; its CTAs use `WhatsAppEnquiryAction` in `src/components/whatsapp/`, which reads `whatsappNumber` from `src/lib/site.ts` through `buildWhatsAppUrl` in `src/lib/whatsapp.ts`. The Our Craft page lives in `src/components/about/` (`AboutIntro`, `AboutMedia`, `AboutPerspective`, `AboutOffers`, `AboutSpaces`, `AboutClosing`), with typed copy in `src/data/about.ts`; its room section reuses `homeCollections` from `src/data/collections.ts`. The Contact page lives in `src/components/contact/` (`ContactIntro`, `ContactDetails`, `ContactEnquiries`, `ContactSocial`, `ContactClosing`), with typed copy in `src/data/contact.ts`; verified business values come from `SiteConfig` in `src/lib/site.ts`, and `src/lib/contact.ts` derives `tel:` and social links. Product detail sections live in `src/components/product/` (`ProductOverview`, `ProductGallery`, `ProductDetails`, `ProductRelated`, `ProductClosing`), composed by `src/app/furniture/[slug]/page.tsx` from the `CatalogueProduct` model in `src/data/catalogue.ts`; `src/lib/product-enquiry.ts` builds the product WhatsApp message and `src/proxy.ts` guards unknown slugs. The Inspiration gallery lives in `src/components/inspiration/` (`InspirationIntro`, `InspirationCollection`, `InspirationRooms`, `InspirationInvitation`, plus the abstract `InspirationPlaceholder` retained as the fallback for any withdrawn photograph), with typed design, category and room content in `src/data/inspiration.ts`; category navigation is the shared `SectionNav` strip (the same active-state scroll-spy as the catalogue, with plain anchors as the no-JS fallback), and `src/lib/inspiration-enquiry.ts` builds a per-design "similar design, not an existing product" WhatsApp message. Structured quotation forms and a published product inventory are **not** built yet; the catalogue remains intentionally empty.

Editorial imagery is defined by a single manifest in `src/data/image-assets.ts`. It records all 51 image positions — page, component, file, aspect ratio, minimum pixel dimensions, crops, focal point and alt text — and every domain `*Media` component and `CatalogueMadeToOrder` resolves its own entry there before handing it to `PhotoFrame` (the full-bleed hero renders its entry through its own absolute `next/image`, since a background layer cannot use the figure shell). All 51 positions — the 18 original editorial photographs, the 18 Inspiration images (15 furniture concepts and 3 room scenes) and the 15 made-to-order pieces — are `status: "supplied"` JPEG masters and render as photographs. Setting any entry back to `pending` restores its labelled conceptual placeholder and stops the image request. Withdrawing or replacing a photograph is therefore a manifest change plus the file; no component edits are required.

## Project structure

```
Abitim/
├── public/
│   └── images/
│       └── abitim/              # Editorial photography: 51 supplied masters
│           ├── brand/           # Brand and identity imagery
│           ├── craftsmanship/   # Workshop and benchtop studies
│           ├── furniture/       # Furniture and room-set photography
│           ├── hero/            # Homepage hero
│           ├── made-to-order/   # 15 made-to-order pieces (/furniture)
│           ├── inspiration-furniture/  # 15 conceptual furniture designs (/inspiration)
│           ├── inspiration-rooms/      # 3 conceptual room scenes (/inspiration)
│           └── interiors/       # Interior and showroom studies
├── src/
│   ├── app/                     # App Router routes, layout and global styles
│   │   ├── about/               # Our Craft route
│   │   ├── contact/             # Contact route
│   │   ├── custom-furniture/    # Custom furniture route
│   │   ├── design-system/       # Temporary internal component showcase (noindex)
│   │   ├── furniture/           # Furniture catalogue route and product detail
│   │   ├── inspiration/         # Inspiration gallery route
│   │   ├── apple-icon.png       # 180×180 Apple touch icon (generated from icon.svg)
│   │   ├── favicon.ico          # 16/32/48 browser icon (generated from icon.svg)
│   │   ├── globals.css          # Design tokens, Tailwind entry, base styles
│   │   ├── icon.svg             # Single vector source for browser icons
│   │   ├── layout.tsx           # Shared frame, metadata defaults, fonts
│   │   ├── not-found.tsx        # 404 page with explicit noindex
│   │   ├── opengraph-image.tsx  # 1200×630 social image built from the hero
│   │   ├── page.tsx             # Home route: hero + collections + signature + craftsmanship + custom CTA
│   │   ├── robots.ts            # robots.txt generation
│   │   └── sitemap.ts           # sitemap.xml generation
│   ├── assets/
│   │   └── fonts/               # TTFs used only for build-time OG rendering
│   ├── components/
│   │   ├── about/               # Our Craft sections (intro, perspective, offers, spaces, closing)
│   │   ├── catalogue/           # Catalogue page sections (intro, rooms, browsing, made-to-order, invitation, closing)
│   │   ├── contact/             # Contact sections (intro, details, enquiries, social, closing)
│   │   ├── custom-furniture/    # Custom furniture sections (intro, idea, share, steps, closing)
│   │   ├── home/                # Homepage sections (hero, collections, signature, craftsmanship, custom CTA)
│   │   ├── inspiration/         # Inspiration gallery (intro, collection, rooms, invitation, placeholder)
│   │   ├── layout/              # Header, footer, wordmark, navigation and shared SectionNav strip
│   │   ├── product/             # Product cards, grids, galleries
│   │   ├── ui/                  # Buttons, containers, headings, form controls, PhotoFrame
│   │   └── whatsapp/            # WhatsApp enquiry action (active link or pending state)
│   ├── data/                    # Static content definitions (home copy, products)
│   │   ├── image-assets.ts      # 51-position photography manifest (all supplied) and resolver
│   │   ├── home.ts              # Provisional homepage hero copy
│   │   ├── collections.ts       # Provisional homepage categories and links
│   │   ├── signature-furniture.ts  # Provisional signature furniture highlights
│   │   ├── craftsmanship.ts     # Provisional craftsmanship story copy
│   │   ├── custom-furniture-cta.ts # Provisional invitation copy and action target
│   │   ├── custom-furniture.ts  # Custom furniture page copy, prompts, steps and message
│   │   ├── about.ts             # Our Craft page copy, themes, offerings and closing links
│   │   ├── contact.ts           # Contact page copy, detail labels, topics and closing messages
│   │   ├── inspiration.ts       # Inspiration categories, 15 conceptual designs and 3 room scenes
│   │   └── catalogue.ts         # Catalogue copy, room leads, 15 made-to-order pieces and empty product list
│   └── lib/                     # Shared utilities and site configuration
│       ├── cn.ts                # Conditional class name joiner
│       ├── catalogue-enquiry.ts # Per-piece made-to-order WhatsApp message builder
│       ├── contact.ts           # tel: URL builder and verified social-link derivation
│       ├── inspiration-enquiry.ts  # Per-design "similar design" WhatsApp message builder
│       ├── navigation.ts        # Shared primary navigation items
│       ├── seo.ts               # Canonical/social metadata helpers and absolute-URL resolver
│       ├── site.ts              # Verified name, WhatsApp/telephone, address and contact slots
│       └── whatsapp.ts          # Number normalisation and wa.me URL builder
├── ARCHITECTURE.md
├── DESIGN_SYSTEM.md
├── DEVELOPMENT_RULES.md
├── PROJECT_SPEC.md
├── eslint.config.mjs
├── next.config.ts
├── tsconfig.json
└── package.json
```

Empty directories carry a `.gitkeep` so the intended structure stays visible until the relevant phase adds files.

## Configuration decisions

- **App Router with `src/`** — routes live in `src/app`; components are grouped by responsibility (`layout`, `catalogue`, `home`, `inspiration`, `product`, `ui`) rather than by page.
- **Tailwind CSS v4** — configured through the `@tailwindcss/turbopack` loader in `next.config.ts`. There is no `tailwind.config.js`; design tokens are declared in CSS with `@theme` inside `src/app/globals.css`.
- **Fonts** — Cormorant Garamond (display) and Manrope (body/UI) are self-hosted through `next/font/google`, exposed as `--font-cormorant` / `--font-manrope` and mapped to `font-serif` / `font-sans`. Details in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
- **Images** — all 51 image positions are declared in `src/data/image-assets.ts` with their target file, aspect ratio, minimum dimensions, crops, focal point and alt text, and all 51 are supplied photographs: the 18 core editorial figures, the 15 made-to-order pieces in `made-to-order/` and the 18 Inspiration studies (15 furniture, 3 room scenes) in `inspiration-furniture/` and `inspiration-rooms/`. `PhotoFrame` renders every non-hero figure, wrapping `next/image` with `fill`, explicit `sizes` and a positioned figure; the full-bleed hero draws its own absolute `next/image` from the same manifest (`sizes="100vw"`). Supplied masters render with `object-cover` at their manifest focal points; replacing one means adding the file under `public/images/abitim/<directory>/` and updating that entry's filename and status. Formats are limited to AVIF/WebP with qualities 75 and 80, hero media loads eagerly, everything else lazily. No remote image hosts are configured.
- **WhatsApp enquiry** — contact details are configuration, not literals: `SiteConfig` in `src/lib/site.ts` holds the verified business name, digits-only WhatsApp number (`2348068857176`), display telephone and address; the verified Instagram profile is configured (`instagramUrl`), while email, opening hours and TikTok/Facebook URLs remain `null`/empty until supplied. `src/lib/whatsapp.ts` normalises the number to digits and builds encoded `https://wa.me/` deep links, and `src/lib/contact.ts` builds `tel:` URLs and filters verified social profiles. `WhatsAppEnquiryAction` renders live links for every CTA; its contact-pending panel remains as a safe fallback if the number is ever unset. No number, email or social profile is invented.
- **Motion and Lucide** are installed. `motion` 15.0.1 (imported from `motion/react`) now powers the scroll-reveal system through two small client leaves (`Reveal`, `ImageReveal`) and central config in `src/lib/motion.ts`; above-the-fold intros still use pure CSS `motion-safe:` tokens so the first screen needs no JS. Lucide icons are used in the `/design-system` showcase and the mobile menu. No second animation library is used.
- **No database, authentication or API routes** exist at this stage. Site data will be defined statically in `src/data`.
- **Caching** — the scaffold enables Next.js `cacheComponents` and partial prefetching. Revisit these flags once real content and data fetching land.

## Environment

No environment variables are required for the foundation. `.env*.local` files are git-ignored.

## Launch configuration

- **Production domain** — the verified domain is configured in exactly one place: `siteUrl` in `siteConfig` in [`src/lib/site.ts`](src/lib/site.ts). While it is `null` nothing claims an origin: canonical links stay relative (valid same-origin references), `og:url` and the social image are omitted rather than pointing at localhost, the sitemap serialises as an empty `<urlset>` and `robots.txt` carries no `Sitemap:` line. Set it to the bare origin (`"https://example.com"`, no trailing slash) once confirmed and `layout.tsx` derives `metadataBase` from it, every `pageMetadata` call emits an absolute canonical plus `og:url`, the file-based Open Graph image is advertised under the real origin, and the sitemap and `robots.txt` reference complete absolute URLs — no code change required.
- **Favicon and icons** — `src/app/icon.svg` is the single source: a charcoal tile with an ivory Cormorant serif `A` and a walnut hairline. `favicon.ico` (16/32/48) and `apple-icon.png` (180×180) were rasterised from it once. Replace the SVG when an official logo arrives, regenerate the two raster files from the same source, and the metadata references keep working; no route or layout edits are needed.
- **Open Graph image** — `src/app/opengraph-image.tsx` renders 1200×630 at build time from the approved homepage hero (`src/data/image-assets.ts` → `home.hero`) with the brand wordmark and scrims. It re-reads the same hero file, so it updates automatically if the photograph is replaced; it is never emitted while `siteUrl` is unset.
- **Analytics** — none installed; no third-party scripts, cookies or tracking exist. When a provider is approved, add its `<Script>`/`<Analytics />` component inside `<body>` in `src/app/layout.tsx` and any measurement ID as an environment variable, keeping the privacy and consent decision explicit.

## Production deployment

The site is a standard static-first Next.js 16 application and is prepared for Vercel. Nothing is deployed by this repository; the steps below are the deployment instructions for when launch is approved.

**Prerequisites**

- Node.js 20.9 or newer (Next.js 16 engine requirement); the audited build ran on Node 24.
- No environment variables are required. `.env*` files remain git-ignored, and no secret, API key or provider ID is read by the application.
- `siteConfig.siteUrl` in [`src/lib/site.ts`](src/lib/site.ts) must still be set to the verified production origin before public launch (see "Launch configuration"). Until then the site builds and serves correctly, but canonicals stay relative, `og:url`/`og:image` are withheld and the sitemap is empty.

**Vercel deployment**

1. Import the repository into Vercel and let the framework preset detect Next.js. Do not add a `vercel.json`; the default build (`npm run build`) and output are correct, and `src/proxy.ts` uses Node.js middleware conventions supported by the Next.js adapter.
2. Optionally select Node.js 22 in project settings; any version ≥ 20.9 satisfies the engine requirement.
3. Set the production domain, then set `siteConfig.siteUrl` to that bare origin (`"https://example.com"`, no trailing slash) and redeploy. Canonicals, `og:url`, the Open Graph image URL, the sitemap and the `robots.txt` `Sitemap:` line resolve from that single switch with no other code change.
4. If the framework build locally warns that `metadataBase` is not set, that warning appears only while `siteUrl` is `null` and is suppressed on Vercel; it never places a localhost URL in the emitted HTML.

**Security configuration**

- Baseline headers are defined once in `next.config.ts` `headers()` and apply to every path: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()` and `Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`. The CSP intentionally omits `default-src`, `script-src` and `style-src`: a nonce-based script policy would force dynamic rendering and could break Next.js bootstrap scripts, while the image optimiser already serves its own stricter CSP. `poweredByHeader: false` removes `X-Powered-By`.
- No third-party scripts, remote image hosts, API routes or wildcard redirects exist. External links (WhatsApp) use `target="_blank"` with `rel="noopener noreferrer"`.
- `npm audit --omit=dev` reports zero known vulnerabilities at the time of the audit. This is not a penetration test.

**JavaScript and CSS footprint (local production build, Phase 09.03)**

Initial modern JavaScript in the served HTML, plus the single stylesheet. The 112,594 B legacy `noModule` polyfill is excluded because modern browsers do not request it.

| Route | Modern JS files | Raw | gzip | Brotli |
| --- | --- | --- | --- | --- |
| `/` | 10 | 595,102 B | 188,631 B | 163,244 B |
| `/furniture` | 10 | 596,694 B | 189,237 B | 163,755 B |
| `/contact` | 10 | 580,177 B | 183,117 B | 158,365 B |
| `/custom-furniture`, `/about` | 10 | 594,805 B | 188,489 B | 163,122 B |
| `/design-system`, 404 | 7 | 482,068 B | 145,120 B | 124,035 B |

(Compression measured with Node `zlib`: gzip level 9, Brotli quality 11, per file and summed. Route totals vary by a few hundred bytes from a single-stream recompression.) CSS is one 62,702 B file (11,439 B gzip, 9,634 B Brotli). The two self-hosted font files requested per viewport total 63,358 B at both 390 px and 1440 px. The homepage HTML is 83,933 B raw (12,264 B gzip). At runtime the homepage transfers about 459 KB of photography, dominated by the hero LCP image; the other audited routes transfer none to about 112 KB. `/inspiration` shares the same framework shell and Motion reveal leaves as the other animated routes; its category navigation is plain in-page anchors, so it adds no client leaf beyond those already counted. Since Phase 09.05 it also serves its 18 gallery photographs (300–528 KB masters) through the optimiser at request-time widths, lazy-loaded as each figure enters view.

Framework and React account for 482,068 B raw / 145,120 B gzip of every route: `react-dom-client` plus the App Router (229,413 B), the RSC client and segment cache (171,512 B), React (29,497 B), the shared shell (20,273 B + 14,024 B), Turbopack bootstrap (11,776 B) and the app bootstrap (5,573 B). Motion adds 92,160 B raw / 35,667 B gzip on the five animated routes: the animation core (50,960 B) and the motion runtime with `Reveal`, `ImageReveal` and `src/lib/motion.ts` (41,200 B). The homepage page chunk is 20,874 B raw. Motion's drag, layout and projection code is split into separate chunks that are never requested; the 34,305 B gallery chunk is part of the dynamic product route only.

In the browser, reveal markup renders hidden and settles to opacity 1 after scrolling, all 13 homepage reveals included; under `prefers-reduced-motion: reduce` all 13 end visible with no transform. Desktop navigation sets `aria-current="page"`, the catalogue category strip navigates and updates `aria-current="location"`, the mobile menu traps state through `inert` and returns focus on Escape, and the verified WhatsApp and `tel:` links are intact. The avatar-free 404 returns a real 404 status.

Local lab timings were 2.5 s LCP on the homepage (hero image bound) and 0.18–0.49 s on the other routes, with CLS 0. These are single-machine headless Chrome measurements, not field data, and they are not a claim that Core Web Vitals pass in production.

Local `next start` does compress when the browser negotiates it: Chrome received gzip-sized responses (the `encodedDataLength` matched the gzip figures above), so the gzip and Brotli columns describe what a local browser actually downloads. Vercel compresses at the edge as well. Earlier documentation claimed local `next start` served identity encoding; that was wrong and is corrected here. Next's partial prefetching also fetches other routes' chunks after load — the runtime union across routes was 14 chunks / 228,315 B gzip — which is intentional framework behaviour, not part of a route's initial payload.

**Known deployment limitations**

- The homepage social card is emitted only once `siteUrl` is set; this is deliberate, not a failure.
- No verified product inventory is published (`catalogueProducts` stays empty), so `/furniture` shows the made-to-order collection and the sitemap lists only the fixed pages.
- There is no analytics, error monitoring or backend. Adding any of them is a separate, approved change.
- Vercel's image optimisation is used through the default `/_next/image` loader; local assets only, AVIF/WebP at qualities 75 and 80.

**Verification**

Run `npm run typecheck`, `npm run lint` and `npm run build`. To exercise the exact production output, run `npm run start` after a build and check `/`, `/furniture`, `/inspiration`, `/custom-furniture`, `/about`, `/contact`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image` and a deliberately unknown product URL (which must return 404). Do not run a build while the development server is running.

## Roadmap

1. Phase 01.01 — Project foundation (done)
2. Phase 01.02 — Technical documentation (done)
3. Phase 02.01 — Design system foundation (done)
4. Phase 02.02 — Reusable UI component library (done)
5. Phase 02.03 — Design system visual audit and refinement (done)
6. Phase 03.01 — Header and navigation (done)
7. Phase 03.02 — Footer (done)
8. Phase 03.03 — Shared page layout (done)
9. Phase 03.04 — Responsive and functional layout audit (done)
10. Phase 04.01 — Homepage hero (done)
11. Phase 04.02 — Featured furniture collections (done)
12. Phase 04.03 — Signature furniture (done)
13. Phase 04.04 — Craftsmanship and brand storytelling (done)
14. Phase 04.05 — Custom furniture invitation (done)
15. Phase 04.06 — Homepage integration and final visual audit (done)
16. Phase 05.01 — Furniture catalogue page (done)
17. Phase 05.02 — Custom furniture page and WhatsApp architecture (done)
18. Phase 05.03 — Our Craft page (done)
19. Phase 05.04 — Contact page and verified contact details (done)
20. Phase 05.05 — Full website integration and quality audit (done)
21. Phase 06.01 — AI visual asset architecture and image integration preparation (done)
22. Phase 06.02 — Supplied photography integration (done)
23. Phase 07.01 — Editorial motion foundation and animation system (done)
24. Phase 07.02 — Motion refinement and visual quality audit (done)
25. Phase 08.01 — Furniture discovery and product detail architecture (done)
26. Phase 08.02 — Premium product detail page (done)
27. Phase 08.03 — Immersive product image viewer (done)
28. Phase 08.04 — Catalogue browsing and furniture discovery refinement (done)
29. Phase 08.05A — Full-bleed immersive homepage hero and overlay header (done)
30. Phase 08.05 — Full-site integration and experience audit (done)
31. Phase 09.01 — Brand identity assets and SEO foundation (done)
32. Phase 09.02 — Production readiness and deployment preparation (done)
33. Phase 09.03 — JavaScript bundle and performance deep audit (done)
34. Phase 09.04 — Inspiration gallery architecture and experience (done)
35. Phase 09.05 — Inspiration gallery photography (done)
36. Phase 10.01 — Full website visual quality assurance (done)
37. Phase 10.02 — Customer journey and conversion experience audit (done)
38. Phase 10.02.01 — Conversion coverage completion (done)
39. Phase 10.02.02 — Homepage hero conversion enhancement (done)
40. Phase 11.01A — Nigerian furniture-maker hero image (done)
41. Phase 11.01B — Hero image metadata and documentation synchronization (done)
42. Phase 11.02 — Full-viewport homepage hero (done)
43. Phase 11.02B — Nigerian craftsman image replacement (done)
44. Phase 11.02C — Custom-furniture joinery image replacement (done)
45. Phase 11.02D — Showroom panorama image replacement (done)
46. Phase 11.03 — Nigerian image metadata and documentation synchronization (done)
47. Phase 12.01 — Pre-launch readiness audit and final refinements (done)
48. Phase 12.02 — Advanced motion, interaction and experience refinement (done)
49. Phase 12.03 — Final interaction and visual experience refinement (done)
50. Phase 12.04 — Mobile-first experience and responsive art direction (done)
51. Phase 12.05 — Header navigation refinement (done)
52. Phase 13.01 — Final technical quality and production integration review (done)
53. Verified product inventory, details and photography
54. Production domain, deployment and analytics decision
55. Optional custom quotation flow, if approved
