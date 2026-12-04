# 7 YEARS. ZERO DISTANCE.

> **Two brothers. One unforgettable journey.**
> From **সরকারি আব্দুল জব্বার কলেজের কর্ণার** to Australia — brotherhood has no borders.

An interactive, cinematic farewell tribute website crafted by **Nokib** for his closest friend **Sami**, celebrating seven years of brotherhood as Sami begins his new chapter in Australia.

**Live Site:** https://seven-years-zero-distance.vercel.app

---

## Highlights

- **Cinematic Opening & Starry Sky** — Animated starfield canvas, shooting stars, drifting atmosphere, and gliding airplane leading into the title reveal.
- **Seven Years of Brotherhood Timeline** — Scroll-progress animated timeline highlighting **সরকারি আব্দুল জব্বার কলেজের কর্ণার**.
- **Our Forever Place** — Dedicated nostalgic section with optional real photo slot and in-browser photo preview.
- **Things Only We Understand 😂** — Interactive reveal-on-click brotherhood memory cards.
- **Our 10 Real Photographs** — Polaroid & Masonry gallery views with a keyboard-navigable fullscreen lightbox (`←`, `→`, `ESC`) and automatic multi-extension photo loading (`.jpg`, `.jpeg`, `.png`, `.webp`).
- **Bangladesh 🇧🇩 → Australia 🇦🇺 Journey** — Dual-country twilight/night showcase paired with an animated glowing globe and flight path.
- **Personal Farewell Letter & Friendship Counter** — Midnight stationery layout with handwritten signature and animated statistics (with live day calculation when `friendshipStartDate` is set).
- **Final Surprise & Brotherhood Vault** — Fullscreen starry dedication overlay, playful password-protected secret note, and an original copyright-safe Web Audio ambient music player.

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 3**
- **Framer Motion**
- **Lucide React**
- **Vercel** (production deployment)

---

## Project Structure

```text
├── public/
│   ├── images/              # Bangladesh & Australia scenic destination visuals
│   └── memories/            # 10 real photographs (memory-01.jpg .. memory-10.jpg)
├── src/
│   ├── components/          # Modular section components
│   ├── data/
│   │   └── friendship.ts    # Centralized configuration for all copy, dates, photos & letter
│   ├── styles/
│   │   └── globals.css      # Theme tokens, glassmorphism, Bengali typography & reduced-motion
│   └── utils/               # Web Audio ambient soundscape & multi-extension image loader
├── HOW_TO_ADD_PHOTOS.md     # Step-by-step guide for adding remaining photographs
└── vercel.json              # Vercel build & cache header configuration
```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Personalization

All personal content—photo captions, timeline dates, funny memories, farewell letter, secret password, and optional background audio—is managed in one file:

- `src/data/friendship.ts`

See [HOW_TO_ADD_PHOTOS.md](./HOW_TO_ADD_PHOTOS.md) for instructions on adding or replacing the 10 memory photographs.
