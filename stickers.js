// Ani-Styles — Decorative Sticker Placements
// One array controls every sticker across the site.
// All Tailwind class names are written out in full so Tailwind CLI picks them up.
// All stickers are decorative: alt="", aria-hidden="true", pointer-events-none.
// If a file is missing, its error handler removes it silently.
// Note: width/height match each WebP image's natural pixel dimensions to avoid aspect-ratio distortion.

const STICKERS = [
  // ---------- Navbar (1 tiny sticker beside logo) ----------
  {
    file: "images/stickers/kakashi-chibi.webp",
    section: "nav-brand",
    width: 181,
    height: 320,
    eager: true,
    classes:
      "sticker-shadow pointer-events-none ml-1.5 inline-block h-7 w-auto -rotate-6 select-none sm:h-8",
  },

  // ---------- Hero (3 overlapping outer corners of catalogue panel) ----------
  {
    file: "images/stickers/tanjiro-nezuko.webp",
    section: "hero-panel",
    width: 271,
    height: 359,
    eager: true,
    classes:
      "sticker-shadow pointer-events-none absolute -top-7 -left-4 z-30 h-14 w-auto -rotate-10 select-none sm:-top-10 sm:-left-10 sm:h-28",
  },
  {
    file: "images/stickers/zenitsu-lightning.webp",
    section: "hero-panel",
    width: 360,
    height: 348,
    eager: true,
    classes:
      "sticker-shadow pointer-events-none absolute -bottom-10 -left-9 z-30 hidden h-26 w-auto rotate-8 select-none sm:block",
  },
  {
    file: "images/stickers/ichigo-hollow.webp",
    section: "hero-panel",
    width: 242,
    height: 359,
    eager: true,
    classes:
      "sticker-diecut pointer-events-none absolute -top-8 -right-4 z-30 h-14 w-auto rotate-9 select-none sm:-top-11 sm:-right-10 sm:h-29",
  },

  // ---------- Product Showcase #shop (2 on empty paper corners; Ichigo removed to keep detail column clear) ----------
  {
    file: "images/stickers/sasuke-sword.webp",
    section: "showcase-stickers",
    width: 224,
    height: 360,
    eager: false,
    classes:
      "sticker-shadow pointer-events-none absolute top-[26%] left-[5%] z-10 hidden h-26 w-auto -rotate-8 select-none lg:block",
  },
  {
    file: "images/stickers/zenitsu-lightning.webp",
    section: "showcase-stickers",
    width: 360,
    height: 348,
    eager: false,
    classes:
      "sticker-shadow pointer-events-none absolute top-[62%] left-[5%] z-10 hidden h-24 w-auto rotate-11 select-none lg:block",
  },

  // ---------- Product Grid #browse (2: beside heading + near end) ----------
  {
    file: "images/stickers/tanjiro-nezuko.webp",
    section: "browse-heading-sticker",
    width: 271,
    height: 359,
    eager: false,
    classes:
      "sticker-shadow pointer-events-none ml-3 inline-block h-12 w-auto rotate-7 select-none sm:h-20",
  },
  {
    file: "images/stickers/kakashi-chibi.webp",
    section: "browse-section",
    width: 181,
    height: 320,
    eager: false,
    classes:
      "sticker-shadow pointer-events-none absolute right-5 bottom-4 z-10 hidden h-23 w-auto -rotate-9 select-none sm:block",
  },

  // ---------- Cart Drawer (1 inside empty-cart message only) ----------
  {
    file: "images/stickers/kakashi-chibi.webp",
    section: "cart-empty-sticker",
    width: 181,
    height: 320,
    eager: false,
    classes:
      "sticker-shadow pointer-events-none mb-4 block h-20 w-auto -rotate-5 select-none sm:h-24",
  },

  // ---------- Newsletter Band (2 at opposite corners) ----------
  {
    file: "images/stickers/ichigo-eyes.webp",
    section: "newsletter-section",
    width: 420,
    height: 230,
    eager: false,
    classes:
      "sticker-diecut pointer-events-none absolute top-3 left-3 z-10 h-auto w-16 -rotate-6 select-none sm:top-4 sm:left-6 sm:w-32",
  },
  {
    file: "images/stickers/sasuke-sword.webp",
    section: "newsletter-section",
    width: 224,
    height: 360,
    eager: false,
    classes:
      "sticker-shadow pointer-events-none absolute right-6 bottom-3 z-10 hidden h-27 w-auto rotate-10 select-none sm:block",
  },

  // ---------- Footer (3 sitting on top edge of large wordmark) ----------
  {
    file: "images/stickers/zenitsu-lightning.webp",
    section: "footer-wordmark-stickers",
    width: 360,
    height: 348,
    eager: false,
    classes:
      "sticker-shadow pointer-events-none absolute -top-9 left-2 z-10 h-13 w-auto -rotate-11 select-none sm:-top-14 sm:left-6 sm:h-23",
  },
  {
    file: "images/stickers/tanjiro-nezuko.webp",
    section: "footer-wordmark-stickers",
    width: 271,
    height: 359,
    eager: false,
    classes:
      "sticker-shadow pointer-events-none absolute -top-14 left-[42%] z-10 hidden h-24 w-auto rotate-6 select-none sm:block",
  },
  {
    file: "images/stickers/ichigo-hollow.webp",
    section: "footer-wordmark-stickers",
    width: 242,
    height: 359,
    eager: false,
    classes:
      "sticker-diecut pointer-events-none absolute -top-10 right-2 z-10 h-14 w-auto rotate-9 select-none sm:-top-16 sm:right-4 sm:h-27",
  },
];

function mountStickers() {
  if (!Array.isArray(STICKERS)) return;

  STICKERS.forEach((item) => {
    const target = document.getElementById(item.section);
    if (!target) return;

    const img = document.createElement("img");
    img.src = item.file;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    img.width = item.width;
    img.height = item.height;
    img.loading = item.eager ? "eager" : "lazy";
    img.decoding = "async";
    img.className = item.classes;

    // Silently skip any missing sticker file (no broken image icon)
    img.addEventListener("error", () => {
      img.remove();
    });

    target.appendChild(img);
  });
}

mountStickers();
