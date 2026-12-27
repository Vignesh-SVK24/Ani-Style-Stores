// Ani-Styles — Real Product Catalogue
// Values marked "UNCONFIRMED" are starting placeholders (marked * in your notes).
// No invented claims (no waterproof, official, licensed, limited edition, ratings, or discounts).

const FEATURED_POSTERS = [
  {
    id: "gojo-wall-poster",
    name: "Gojo Satoru wall poster",
    category: "Wall Poster",
    price: 599,
    image: "images/gojo-wall-poster.webp",
    alt: "Black-and-white ink illustration of Satoru Gojo in a blindfold raising two fingers in front of a vertical red bar with black Japanese calligraphy.",
    fallbackClass: "fallback-vermilion",
  },
  {
    id: "anime-poster-pack",
    name: "Mixed anime poster pack",
    category: "Poster Pack",
    price: 399,
    image: "images/anime-poster-pack.webp",
    alt: "Grid of 12 minimalist anime posters with off-white borders, including Attack on Titan, Death Note, Blue Lock, Haikyuu!!, Solo Leveling, Tokyo Revengers, Chainsaw Man, Spy x Family, Tokyo Ghoul, Your Name., Jujutsu Kaisen, and One Piece.",
    fallbackClass: "fallback-gold",
  },
  {
    id: "attack-on-titan-polaroid",
    name: "Attack on Titan polaroid set",
    category: "Polaroids",
    price: 200,
    image: "images/attack-on-titan-polaroid.webp",
    alt: "Attack on Titan polaroid-style print showing Eren, Mikasa, Armin, and Levi mid-air in Scout Regiment jackets above tiled rooftops with bright clouds.",
    fallbackClass: "fallback-cobalt",
  },
  {
    id: "one-piece-luffy-polaroid",
    name: "Luffy Gear 5 polaroid set",
    category: "Polaroids",
    price: 200,
    image: "images/one-piece-luffy-polaroid.webp",
    alt: "Cream Wanted bounty poster polaroid showing laughing Gear 5 Monkey D. Luffy with a smaller leaping Luffy figure perched on the top-right edge.",
    fallbackClass: "fallback-gold",
  },
  {
    id: "anime-sticker-pack",
    name: "Anime character sticker",
    category: "Stickers",
    price: 99, // UNCONFIRMED
    image: "images/anime-sticker-pack.webp",
    alt: "Sheet of assorted anime character stickers on a grey background, including Goku, Gojo, Ichigo, Itachi, Luffy, Zoro, Eren, Dabi, Tanjiro's squad, Nobara, Shinobu, Kurapika, Killua, and Solo Leveling.",
    fallbackClass: "fallback-charcoal",
  },
];

const PRODUCTS = [
  {
    id: "gojo-wall-poster",
    name: "Gojo Satoru wall poster",
    character: "Gojo Satoru",
    series: "Jujutsu Kaisen",
    category: "Wall Posters",
    description:
      "Black-and-white ink portrait of Gojo wearing a blindfold, holding up two fingers beside a bold red calligraphy bar. Sharp contrast with swirling black energy on white.",
    material: "300 GSM matte art paper", // UNCONFIRMED
    alt: "Black-and-white ink illustration of Satoru Gojo in a blindfold raising two fingers in front of a vertical red bar with black Japanese calligraphy.",
    featured: { order: 1, size: "large", topPct: 10 },
    image: "images/gojo-wall-poster.webp",
    fallbackClass: "fallback-vermilion",
    options: [
      { label: "A4 (21 x 29.7 cm)", price: 599 },
      { label: "A3 (29.7 x 42 cm)", price: 799 }, // UNCONFIRMED
      { label: "A2 (42 x 59.4 cm)", price: 999 }, // UNCONFIRMED
    ],
  },
  {
    id: "anime-sticker-pack",
    name: "Anime character sticker",
    character: "Goku, Gojo, Ichigo, Itachi, Luffy, Zoro, Eren, Dabi, Tanjiro, Nobara, Shinobu, Kurapika, Killua",
    series: "Dragon Ball, Jujutsu Kaisen, Demon Slayer, Bleach, Naruto, One Piece, Attack on Titan, Hunter x Hunter, My Hero Academia, Solo Leveling, Black Clover",
    category: "Stickers",
    description:
      "Assorted eye-strip and full-body anime character designs in bright colours on a grey overview sheet.",
    material: "5-7 cm, matte vinyl", // UNCONFIRMED
    alt: "Sheet of assorted anime character stickers on a grey background, including Goku, Gojo, Ichigo, Itachi, Luffy, Zoro, Eren, Dabi, Tanjiro's squad, Nobara, Shinobu, Kurapika, Killua, and Solo Leveling.",
    featured: { order: 2, size: "small", topPct: 26 },
    image: "images/anime-sticker-pack.webp",
    showcaseImage: "images/stickers/tanjiro-nezuko.webp",
    showcaseAlt: "Die-cut anime sticker of Tanjiro and Nezuko inside a round red emblem with white outline.",
    fallbackClass: "fallback-charcoal",
    options: [
      { label: "Single sticker (5-7 cm)", price: 99 }, // UNCONFIRMED
    ],
  },
  {
    id: "anime-poster-pack",
    name: "Mixed anime poster pack",
    character: "Multiple characters",
    series: "Attack on Titan, Death Note, Blue Lock, Haikyuu!!, Solo Leveling, Tokyo Revengers, Chainsaw Man, Spy x Family, Tokyo Ghoul, Your Name., Jujutsu Kaisen, One Piece",
    category: "Poster Packs",
    description:
      "Minimal movie-style anime posters featuring clean off-white borders, title text, and full-colour key scenes. Shown as a 12-design selection sheet.",
    material: "300 GSM matte art paper", // UNCONFIRMED
    alt: "Grid of 12 minimalist anime posters with off-white borders, including Attack on Titan, Death Note, Blue Lock, Haikyuu!!, Solo Leveling, Tokyo Revengers, Chainsaw Man, Spy x Family, Tokyo Ghoul, Your Name., Jujutsu Kaisen, and One Piece.",
    featured: { order: 3, size: "large", topPct: 42 },
    image: "images/anime-poster-pack.webp",
    fallbackClass: "fallback-gold",
    options: [
      { label: "Pack of 2", price: 399 },
      { label: "Pack of 4", price: 549 },
      { label: "Pack of 6", price: 749 },
    ],
  },
  {
    id: "attack-on-titan-polaroid",
    name: "Attack on Titan polaroid set",
    character: "Eren Yeager, Mikasa Ackerman, Armin Arlert, Levi Ackerman",
    series: "Attack on Titan",
    category: "Polaroids",
    description:
      "Four Scout Regiment members soaring across a bright sky with rooftops below, framed in a minimalist off-white print border with series title below.",
    material: "7.6 x 10 cm, 300 GSM glossy card", // UNCONFIRMED
    alt: "Attack on Titan polaroid-style print showing Eren, Mikasa, Armin, and Levi mid-air in Scout Regiment jackets above tiled rooftops with bright clouds.",
    featured: { order: 4, size: "small", topPct: 58 },
    image: "images/attack-on-titan-polaroid.webp",
    fallbackClass: "fallback-cobalt",
    options: [
      { label: "Set of 10", price: 200 },
    ],
  },
  {
    id: "one-piece-luffy-polaroid",
    name: "Luffy Gear 5 polaroid set",
    character: "Monkey D. Luffy (Gear 5)",
    series: "One Piece",
    category: "Polaroids",
    description:
      "Laughing Gear 5 Luffy framed in a vintage cream Wanted bounty poster with bold dark-brown lettering and a small leaping Luffy figure on the top-right corner.",
    material: "7.6 x 10 cm, 300 GSM glossy card", // UNCONFIRMED
    alt: "Cream Wanted bounty poster polaroid showing laughing Gear 5 Monkey D. Luffy with a smaller leaping Luffy figure perched on the top-right edge.",
    featured: { order: 5, size: "large", topPct: 74 },
    image: "images/one-piece-luffy-polaroid.webp",
    fallbackClass: "fallback-gold",
    options: [
      { label: "Set of 10", price: 200 },
    ],
  },
  {
    id: "tokyo-revengers-polaroid",
    name: "Tokyo Revengers polaroid set",
    character: "Takemichi Hanagaki, Mikey, Draken, Chifuyu, Baji, Mitsuya, Smiley, Pah-chin",
    series: "Tokyo Revengers",
    category: "Polaroids",
    description:
      "Eight Tokyo Manji Gang members standing in black uniforms with long dark shadows across a clean white ground, paired with bold block title lettering below.",
    material: "7.6 x 10 cm, 300 GSM glossy card", // UNCONFIRMED
    alt: "Tokyo Revengers polaroid-style print showing eight uniformed characters standing in formation with long shadows beneath bold black title text.",
    featured: { order: 6, size: "small", topPct: 90 },
    image: "images/tokyo-revengers-polaroid.webp",
    fallbackClass: "fallback-ink",
    options: [
      { label: "Set of 10", price: 200 },
    ],
  },
];
