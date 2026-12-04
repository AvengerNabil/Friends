# 7 YEARS. ZERO DISTANCE. — Photo & Personalization Guide

Everything on this website is designed so **Nokib** can personalize it in minutes without touching complex code.

## 1. Adding Your 10 Real Photographs

Copy your 10 photos into:
```
public/memories/
```

Name them:
1. `memory-01.jpg` *(The Beginning)*
2. `memory-02.jpg` *(The Early Days)*
3. `memory-03.jpg` *(Another Crazy Memory)*
4. `memory-04.jpg` *(College Days)*
5. `memory-05.jpg` *(The Unforgettable Moments)*
6. `memory-06.jpg` *(Our Random Adventures)*
7. `memory-07.jpg` *(The Brotherhood)*
8. `memory-08.jpg` *(The Laughs)*
9. `memory-09.jpg` *(Seven Years of Memories)*
10. `memory-10.jpg` *(Until We Meet Again)*

**Different file extension?** `.jpeg`, `.png`, and `.webp` are also supported automatically—no extra configuration needed.

## 2. Optional Photo for সরকারি আব্দুল জব্বার কলেজের কর্ণার

Drop your real photo into:
```
public/memories/college-corner.jpg
```
*(Or preview any photo directly in the browser on the "Our Forever Place" section!)*

## 3. Editing Captions, Dates, Funny Stories, Letter & Secret Password

Open [`src/data/friendship.ts`](./src/data/friendship.ts):
- **`meta.friendshipStartDate`**: Add a `YYYY-MM-DD` date (e.g. `"2019-06-15"`) to automatically display the real day count in the Friendship Counter.
- **`timeline.entries`**: Update years and memories for each of the 7 chapters.
- **`funnyMemories.items`**: Replace the placeholders with your real inside jokes and stories.
- **`gallery.photos`**: Customize any of the 10 photo captions or short notes.
- **`letter`**: Edit any line of the farewell letter.
- **`secretMessage`**: Set your own secret password, hint, and unlocked message.
- **`music.customAudioSrc`**: Optional — drop a copyright-safe MP3 in `public/audio/theme.mp3` and set `customAudioSrc: '/audio/theme.mp3'`. Otherwise, the built-in original ambient Web Audio soundtrack plays gently on demand.

## 4. Deploying to Vercel

1. Push this project (including your `public/memories/` photos) to GitHub, or run `npx vercel`.
2. Vercel automatically detects Vite via `vercel.json` (`npm run build` → `dist`).
3. Share the live link with Sami!
