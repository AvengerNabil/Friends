# 7 YEARS. ZERO DISTANCE. — Photo & Personalization Guide

Everything on this website is configured centrally so **Nokib** can update photos or text in minutes.

## 1. Current 10 Real Photographs (`public/memories/`)

1. `memory-01-kochi-sami.webp` — *The Beginning (কচি সামি)*
2. `memory-02-boro-sami.webp` — *বড় হয়ে গেসে সামি ভাই*
3. `memory-03-real.jpg` — *সেই ঐতিহাসিক ভবিষ্যৎবানী*
4. `memory-04-real.webp` — *যখন আমি মোটা ছিলাম*
5. `memory-05-real.jpg` — *জীবনে প্রথম গিফট পাওয়া টি- শার্ট, (থ্যাংক য়্যু)*
6. `memory-06-real.webp` — *পোকোর চিকনা মালিক 👀*
7. `memory-07-real.jpg` — *জার্নি টু ঢাকা*
8. `memory-08-real.webp` — *জার্নি টূ বরিশাল*
9. `memory-09-real.jpg` — *Two Idiot*
10. `memory-10-real.jpg` — *আবার দেখা হবে....*

To swap any photograph, overwrite the exact file above or add a new image file and update its exact `src` path in [`src/data/friendship.ts`](./src/data/friendship.ts).

## 2. Chapter of Nostalgia & Site Images

- `public/memories/badhon-school-building.webp` — *বাধন স্কুল বিল্ডিং*
- `public/images/hero-brothers.webp` — Hero portrait
- `public/images/og-cover.jpg` — 1200×630 Open Graph / social share cover
- `public/images/bangladesh.webp` & `public/images/australia.webp` — Journey visuals
- `public/images/last-wish.jpg` — Dedicated `/last-wish` page image

## 3. Editing Captions, Dates, Funny Stories, Letter & Secret Password

Open [`src/data/friendship.ts`](./src/data/friendship.ts):
- **`meta.friendshipStartDate`**: Add a `YYYY-MM-DD` date (e.g. `"2019-06-15"`) to automatically display the real day count in the Friendship Counter.
- **`timeline.entries`**: Update years and memories for each of the 7 chapters.
- **`funnyMemories.items`**: Edit the Classified #01–#06 stories.
- **`gallery.photos`**: Customize any of the 10 photo captions, `src` paths, or optional notes.
- **`letter`**: Edit any line of the farewell letter.
- **`secretMessage`**: Set your own secret password, hint, and unlocked message.
- **`music.customAudioSrc`**: Optional — drop a copyright-safe MP3 in `public/audio/theme.mp3` and set `customAudioSrc: '/audio/theme.mp3'`. Otherwise, the built-in original ambient Web Audio soundtrack plays gently on demand.

## 4. Deploying to Vercel

1. Push this project (including `public/memories/` and `public/images/`) to GitHub, or run `vercel --prod`.
2. Vercel detects Vite via `vercel.json` (`npm run build` → `dist`).
