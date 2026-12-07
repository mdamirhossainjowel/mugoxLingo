# MugoX Lingo (mugox-language)
Independent from the existing MugoX site. Phases 1-5: guest learning, accounts (Neon Postgres), SEO, tests.

    npm install
    npm run dev        # http://localhost:3000 -> /en (also /bn)
    npm run typecheck
    npm test
    npm run build

Requires Node 20+. Put your Neon connection string in .env.local as DATABASE_URL (see .env.example). `npm run dev` applies the database migrations automatically.

Key places: src/content (typed courses), src/features/exercises (engine + renderers),
src/features/gamification/rules.ts (XP/streak/hearts rules), src/features/progress/guest.ts (local progress).

See SETUP.md (Neon database and accounts) and DEPLOY.md (Vercel preview, domain migration).
Scripts: `npm run lint`, `npm test`, `npm run e2e`.

See LANGUAGES.md (adding interface languages) and SEO_ANALYTICS.md (SEO, Google Analytics, avoiding clashes with other MugoX sites).

## Updating from an older zip
Best: extract the new zip into a NEW empty folder, copy your `.env.local` over, run `npm install`, then `npm run dev`.
If you extract over an old folder, files that were removed in the new version stay behind (for example the old Supabase code). `npm run dev` and `npm run build` now delete the known leftovers automatically (`scripts/clean-stale.mjs`), but a fresh folder is cleaner.

AdSense, Google Analytics and the cookie banner are described in SEO_ANALYTICS.md. Translations of every screen live in src/i18n; course titles come from src/i18n/catalog.ts.

## Sound on phones
Lesson audio uses the phone's own text-to-speech voices (not recorded audio). If a learner hears nothing, the app shows what to check: silent mode, media volume, and an installed voice for the language. Android: Settings > System > Language > Text-to-speech. iPhone: Settings > Accessibility > Spoken Content > Voices. Recorded native-speaker audio files would work on every phone and are the better long-term answer.

See AUDIT.md for what the checks cover and the open questions, and SEO_ANALYTICS.md for sitemap, robots, guides, AdSense and analytics details.

## Study modules (practice only, no XP)
- Flashcards, Speed Round, daily quests and unit exams (all courses).
- Writing charts (Japanese and Korean): hiragana, katakana, Hangul vowels and consonants. Tap a character to hear it. Data: `src/content/charts.ts`.
- Dialogues (Spanish, Chinese, Japanese, Korean): short conversations with reading help, an English toggle, line-by-line audio and a three-question quick check. Data: `src/content/dialogues.ts`.
- Chinese tone chart and pinyin tools.
To add a module for another course, add its id to `src/content/modules.ts` and its data to the content file; the practice hub shows the tile automatically. These screens are `noindex` (they are interactive study screens; the public guides under `/en/guides` are the indexable content).

## Sound (how audio works)
- **Recorded clips** (`public/audio`, 387 short MP3 files, about 2 MB): every word, sentence, chart character and dialogue line the app can speak. They play on every phone through a normal audio element, also in iPhone silent mode, and need no voice installed on the phone.
- **Phone voice** (browser text-to-speech): used when the phone has a voice for the language. In the default "Automatic" mode a recorded clip is used when the phone has no voice, and as the backup when the phone's voice stays silent for 2.5 seconds.
- **Sound check** (`/<language>/sound`, linked in the footer and in the "no sound" message): plays a test sound, a phone-voice word and a recorded word, and saves the best choice on that phone ("Automatic", "Recorded clips" or "Phone voice").
- **Quality, honestly:** English, Spanish and Chinese clips use the Piper neural voices (Spanish is the lowest-quality one available offline). Japanese, Korean and Bengali clips use eSpeak NG, which sounds robotic and has no real pitch accent. They are a reliable backup, not a replacement for native recordings. To improve a language, record or generate better audio and replace the files with the same names: names are made by `src/features/speech/clip-key.ts`.
- **After adding or changing lessons, words, dialogues or charts** run `bash scripts/audio/build.sh` (Linux, macOS or WSL; needs python3, ffmpeg, espeak-ng and internet for the voices). A unit test fails if a spoken text has no clip.

## Grammar units (added at the end of four courses)
- Spanish: articles (el, la, los, las), the verb ser, shopping. Chinese: questions with 吗, negation with 不 and 没. Japanese: です, は and か. Korean: 이에요/예요 and 은/는.
- They work like every other lesson: server-checked answers, XP, streak, badges, and a unit exam. Content is in `src/content/grammar.ts`; lesson names are in `src/i18n/catalog.ts`.
- A test (`tests/lessons-perfect.test.ts`) finishes every lesson of every course with the server's own scoring, so a wrong answer key cannot slip in.
- The explanations and exercises were written by us and have not been reviewed by native speakers.
