# Project memory

## Product intent & audience

- VASTRA: Indian heritage clothing brand (Khadi/handloom, Ponduru-inspired) building a mobile-first e-commerce homepage in Vite + React.
- Homepage is the current, self-contained deliverable; other pages come only after it's complete. Must be tested at 390px, 768px, and 1440px.
- Ordering model (future, not faked): Product Details → Add to Bag → Review Multiple Products → WhatsApp Order.
- Homepage introduces (but does not implement) a virtual try-on feature (upload photo, preview garments).

## Brand personality & voice

- Authentic, elegant, minimal, premium; "modern but traditional."
- Tagline: "Rooted in Heritage. Woven for Today." Tone is warm, editorial, craft-focused — not corporate or generic e-commerce.
- Avoid anything that reads as a generic AI-generated template.

## Visual design & UX direction

- Editorial heritage palette: navy, warm cream/parchment, muted antique gold; refined typography, minimal borders/shadows, no gradients or glow.
- Typography: Cormorant Garamond for wordmark, headings, taglines, product names; Manrope for nav, labels, body, buttons — applied page-wide.
- Homepage sections in fixed order: header → hero ("THE ART OF TRADITION" / "VASTRA") → Featured Collections (Men/Women) → Our Heritage ("Rooted in Ponduru") → Featured Products → Virtual Try-On intro → The Craft → Instagram → footer.
- Header: VASTRA wordmark, nav (Home, Collections, Our Story, The Craft, Journal, Contact), search, bag with count, English/తెలుగు toggle. Mobile: compact bar + hamburger panel; desktop: horizontal nav, wordmark light-on-dark over hero.
- Collections section (implemented): Men/Women simple elegant tabs, Men selected by default, tab switch dynamically swaps cards. Cards in a horizontally scrollable row (touch swipe on mobile with snap alignment, desktop horizontal scroll) — explicitly not a grid, section kept vertically compact on mobile. Each card: large rectangular image, collection name (+ detail line), subtle "Explore →" label, links to its collection page route.
- Product cards: photo, name, price, Add to Bag, Try On where supported; placeholders clearly replaceable; no invented fabric-origin/certification claims.
- Photography: authentic Indian textile/khadi/weaving/village imagery, natural light; avoid generic stock, AI-looking models, Western luxury aesthetics. Organized, replaceable image paths optimized for mobile.
- Implemented interactions: mobile menu, search panel, bag count/add-to-bag feedback, language toggle, configurable Instagram link (no fabricated username/URL).

## Decisions, constraints & rationale

- Homepage uses its own editorial CSS rather than Tailwind classes throughout (Tailwind warning in build is expected/harmless).
- Section components modular/reusable in existing Vite React setup; no extra UI/icon dependencies; Lucide icons only; `@/` path alias.
- No fake payment or AI try-on integration built — only prepared UI entry points.
- Collection cards deliberately tabbed + horizontal scroll per user direction: swipe-friendly mobile UX, avoids long vertical sections on mobile.
- Accessibility and semantic HTML required; no horizontal overflow beyond intended scroll rows.

## Open questions & assumptions

- Real brand photography, product data, and Instagram handle/URL not yet supplied — placeholders must be easy to swap.
- Collection/product routes are placeholders pending later pages; card links target future Men/Women collection paths.
- Live visual verification at exact breakpoints couldn't be done in the build environment; assume manual check needed (including new tabbed collections row behavior).
- Telugu translation content for the language toggle needs real copy eventually.