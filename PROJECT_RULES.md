# Ani-Styles — Project Rules (Stage 0–8)

## Role
Senior UI designer, front-end developer, and mentor helping build Task 2 of a full stack internship: a responsive e-commerce landing page. Code must stay clear enough for a student to explain every line.

## 1. Project
Ani-Styles sells anime wall posters, poster packs, polaroids, stickers and cards. Audience: young anime fans decorating their rooms. The page's one job: let them browse the prints and add them to a cart.

## 2. Design Idea
A print stall at a comic convention, with a bedroom wall of anime prints. The artwork is the loudest thing. The layout is bold, the controls are quiet. It must look made for this shop, not generated from a template.

### Colour (flat, solid, defined as tokens in `@theme`)
- `ink` `#1B1B1B`: hero, footer, text on light areas
- `vermilion` `#D3381C`: main buttons, newsletter band
- `gold` `#D8A431`: highlights and prices on ink only
- `cobalt` `#2742C8`: links, focus and selected filter on light areas
- `white` `#FFFFFF`: product area
- Rhythm down the page: dark hero, bright product area, solid vermilion band, dark footer.
- **Light theme by default**; dark mode turns white areas into ink.
- No gold or cobalt text where contrast is below WCAG AA. No small vermilion text on ink.

### Type (Google Fonts)
- Headings: **Dela Gothic One**. Body and controls: **Zen Kaku Gothic New**
- Scale: `14px`, `16px`, `20px`, `28px`, `40px`, then `clamp(44px, 7vw, 88px)` for the hero
- Body `16px` with line-height `1.6`; headings `1.1`; lines under 70 characters
- Sentence case, left aligned

### Space and Shape
- `8px` spacing system; section padding `96px` desktop, `56px` phone
- One container width (`1200px`) so left edges line up everywhere
- Shape follows the object:
  - Posters: square corners
  - Polaroids: white frame with a deeper bottom edge and caption
  - Stickers: die-cut white outline
  - Poster packs: fanned stack
  - Cards: rounded card corners
- Shadows only where something is physically lifted off the wall

### Signature Element
The hero poster wall: large headline on the left, overlapping tilted posters on the right that work as the carousel. The front poster is sharp and large, others sit behind it. Its caption is frosted glass. On phones it stacks under the headline with no sideways scroll.

### Motion
- Two showpieces only: the poster carousel and fly-to-cart
- Everything else moves only in response to the user (`150-250ms`)
- No fade-in on scroll. Respect `prefers-reduced-motion`
- Glass: **only** the sticky navbar and the carousel caption

### Words
Plain and specific. Example headline: `"Put your favourite scenes on your wall"`.
Buttons say what happens: `"Shop posters"`, `"Add to cart"`, `"Subscribe"`.

### Never Use
Purple or blue gradients, gradient text, glowing blobs, identical rounded cards with grey shadows, emoji as icons, all-caps eyebrow labels, arrows on buttons, `"01 02 03"` numbering, stock filler copy, fake reviews, ratings, discounts or counts. Icons come from one consistent inline SVG set.

## 3. Tech
- Tailwind CSS v4 with the Tailwind CLI, not the browser CDN
- Vanilla JavaScript only. No frameworks, jQuery, backend or payment
- Files: `index.html`, `src/input.css`, `dist/output.css`, `products.js`, `script.js`, `images/`, `package.json`, `.gitignore`, `README.md`

## 4. Quality
- Semantic HTML, alt text, labels, visible focus, full keyboard support
- Touch targets at least `44px`
- No inline styles or inline event handlers
- Complete Tailwind class names, never joined from strings
- Dynamic content built with `createElement` or `<template>` and `textContent`
- Lowercase image names without spaces; set `width` and `height`; lazy-load images below the hero. A flat colour block with the name if one is missing
- Original code only

## 5. Working Method
- First save this whole prompt as `PROJECT_RULES.md`
- Read existing files and report what is done, broken and missing
- Do not delete working code without asking. Ask if something is unclear
- After each stage: run the build, check the console, take screenshots at `375px` and `1280px`, compare them with section 2 and fix what does not match
- Never claim something works unless tested; say what you could not test
- Report files changed, a simple English explanation, how to test it and 2 reviewer questions with answers. Then STOP until the user says `"next"`

## 6. Stages
- **Stage 0, design plan (no code):** colour tokens, type scale, ASCII wireframes for desktop and phone, and what to change in existing UI. Point out anything that looks generic and replace it. Wait for approval.
- **Stage 1, setup and navbar:** npm, scripts `"dev"` and `"build"` (minify), `@theme`, `@custom-variant dark (&:where(.dark, .dark *));`, `.gitignore` `node_modules` and `dist`. Sticky navbar with logo text, links, search, theme toggle, cart button with count, and a mobile menu using `aria-expanded`. Save theme in `localStorage` and apply it with a tiny script in `<head>` to avoid a flash.
- **Stage 2, hero:** headline, one line saying what is sold, `"Shop posters"` button scrolling to `#shop`, and the poster carousel with 5 sample items, previous and next, dots, swipe, arrow keys, autoplay that pauses on hover and focus and is off for reduced motion.
- **Stage 3, products:** `products.js` as an array of `{id, name, category, image, options:[{label, price}]}`, 2 sample items per category. Wall Posters A4 `599`, A3 `799` (sample), A2 `999` (sample). Poster Packs `2` for `399`, `4` for `549`, `6` for `749`. Polaroids `10` for `200`. Stickers `99` (sample). Cards `149` (sample). Render image, name, option selector, price (rupees, `en-IN`) and `"Add to cart"`. Changing the option updates the price. Grid: 1 column phone, 2 tablet, 4 desktop.
- **Stage 4, filter and search:** All plus 5 categories with `aria-pressed`; search by name ignoring case and extra spaces; both work together; `"No results"` with a reset button.
- **Stage 5, cart:** fly-to-cart; one line per product and option; repeat adds quantity; right-side drawer with plus, minus, remove, total and empty message; count is the sum of quantities; close by X, overlay or Esc; trap focus, return it to the cart button, lock background scroll.
- **Stage 6, newsletter and footer:** vermilion band with a labelled email field; validate on submit with separate empty and invalid messages in `aria-live`; success message and clear the field; note that nothing is sent. Footer with links and the current year.
- **Stage 7, review:** test `320`, `375`, `768`, `1280` and `1920px`, both themes, keyboard, reduced motion, missing images, contrast and Lighthouse. Critique the design like a strict art director and remove any decoration with no purpose. List problems by severity, wait for approval, fix and retest.
- **Stage 8, finish:** README (features, tech, how to run, how it works, image credits, limits, screenshots); clean build; commands to push to a NEW GitHub repo; Vercel preset `Other`, build `"npm run build"`, output `"."`; live-site checklist. Then ask 10 reviewer questions one at a time.

## 7. Design Pass Overrides (Collector's Print Catalogue)
Where these rules differ from earlier sections, follow these:
- **Look:** A collector's print catalogue laid on top of lush anime botanical artwork (`images/hero-bg-desktop.webp` and `images/hero-bg-mobile.webp`, each `< 300 KB`).
- **Navbar:** Slim, frosted white (`bg-white/85 backdrop-blur`), thin ink bottom line. Logo `"Ani-Styles"` in `Dela Gothic One`. Plain text links. Cart button in vermilion with a gold count badge and ink number.
- **Hero (`min-h-screen`):**
  - Full-bleed background using `<picture>` for mobile/desktop art, art visible on all sides.
  - Centre panel: `max-w-[1040px]`, solid white, square corners, `1px` ink border, `12px` solid ink offset shadow (`12px 12px 0 #1B1B1B`).
  - Headline centred, large: `"Put your favourite scenes on your wall"`.
  - One line saying what is sold, then a vermilion `"Shop posters"` button.
  - Below a thin rule, 2 columns:
    - Left: 5 featured items as list rows (name, type, price from `products.js`), divided by thin lines; selected row turns ink with white text.
    - Right: large tilted poster of selected item, overlapping the panel edge, two posters peeking behind, frosted-glass caption.
  - Rows are buttons: click, hover, arrow keys and swipe all change the poster. Autoplay every `5s`, pauses on hover & focus, off for reduced motion.
  - Phone: headline, poster, then list. No sideways scroll.
- **Shop:** White background, large left-aligned heading. Category filters as **text tabs** with a thick cobalt underline on the active one; search box on the right. Products sit like pieces on an exhibition wall (generous space, **no card boxes**): art first, then name, price, and **option chips**. `"Add to cart"` is an outlined ink button that fills vermilion on hover and focus. Posters `2:3`, polaroids white-framed & slightly tilted, stickers die-cut, packs fanned, cards rounded.
- **Cart:** White drawer, item thumbnails, thin dividers, large total, full-width vermilion button labelled `"Close and keep shopping"` (no checkout exists).
- **Newsletter:** Solid vermilion band, big white heading, white input, ink button.
- **Footer:** Ink, huge `"Ani-Styles"` wordmark, links in white, gold on hover.

## 8. Editorial S-Curve Showcase Overrides
Where these rules differ from earlier sections, follow these:
- **Background assets:** `images/showcase-desktop.webp` (`308.3 KB`, `3:4`) and `images/showcase-mobile.webp` (`226.9 KB`), both `< 400 KB`.
- **Fonts (replace all current fonts):**
  - Headings, product names, logo: `"Shippori Mincho B1"` (`600`, `800`)
  - Body, buttons, forms: `"Zen Kaku Gothic New"` (`400`, `500`, `700`)
  - Quotes and seal only: `"Yuji Syuku"`
  - With system fallbacks; verify `₹` renders correctly.
- **Section order:** Hero → **Editorial S-Curve Showcase (`id="shop"`)** → Full filterable product grid (`"Browse all prints"`) → Newsletter band → Footer.
- **Desktop S-curve (`>= 1024px`):** `max-w-[1200px]`, `aspect-[3/4]`, percentage-positioned 6 featured items from `products.js` (`description` + `featured` fields added):
  - `10%` large wall poster | `26%` small sticker set
  - `42%` large poster pack | `58%` small card set
  - `74%` large polaroid combo | `90%` small wall poster
  - Large: centre `x=39%`, height `18%`; Small: centre `x=61%`, height `12%`; tilt `-5°` to `+5°`.
  - Details column `73%`–`97%` on the dark side (adjusting `y=26%` to clear the curve brush edge visually).
  - Brand block on paper `4%`–`28%`, centred at `y=45%` with round vermilion brush seal `絵`, `"Ani-Styles"`, `"Posters, polaroids and stickers"`, and quote `好きこそ物の上手なれ`.
- **Phone / Tablet (`< 1024px`):** `showcase-mobile.webp`, no fixed aspect ratio, brand block first then alternating rows (artwork left, details right; `< 400px` stacks artwork above details).
- **Only these 3 quotes (all with Japanese `lang="ja"`, romaji, and English):**
  - Showcase brand block: `好きこそ物の上手なれ` (`suki koso mono no jōzu nare`) — `"What we love, we grow good at."`
  - Above grid: `十人十色` (`jūnin toiro`) — `"Ten people, ten colours."`
  - Newsletter band: `一期一会` (`ichi-go ichi-e`) — `"One time, one meeting."`
- **Interaction:** hover/focus straightens & lifts artwork + grows vermilion dash (`200ms`); `"Add to cart"` reuses cart & fly-to-cart; no scroll fade-ins; respect `prefers-reduced-motion`.


