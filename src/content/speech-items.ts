import { courses, allLessons } from "./courses";
import { dialogues } from "./dialogues";
import { chartsFor } from "./charts";
import { parseRich, speakable } from "@/lib/pinyin";
import { baseLang, clipKey, normalizeForClip } from "@/features/speech/clip-key";

export interface SpeechItem { lang: string; text: string; key: string; from: string; /** Japanese text with {kanji|romaji|ja} readings, so the clip can be spoken from the reading */ reading?: string }

/** Every text the app can speak aloud, one entry per language and text. The audio build and a test both use this list. */
export function speechItems(): SpeechItem[] {
  const items = new Map<string, SpeechItem>();
  const add = (lang: string, raw: string, from: string) => {
    const text = normalizeForClip(speakable(raw)); if (!text) return;
    const b = baseLang(lang); const key = clipKey(b, text);
    const hasReading = b === "ja" && parseRich(raw).some((p) => typeof p !== "string");
    if (!items.has(key)) items.set(key, { lang: b, text, key, from, ...(hasReading ? { reading: raw } : {}) });
  };
  for (const c of courses) {
    const lang = c.ttsLang ?? c.to;
    for (const l of allLessons(c)) {
      for (const v of l.vocab ?? []) add(lang, v.term, `${c.id}/vocab`);
      for (const e of l.exercises) { if (e.type === "listen") add(e.lang ?? lang, e.say, `${c.id}/listen`); else if (e.type === "mcq" && e.say) add(lang, e.say, `${c.id}/mcq`); }
    }
  }
  for (const [cid, list] of Object.entries(dialogues)) { const c = courses.find((x) => x.id === cid)!; for (const d of list) for (const l of d.lines) add(c.ttsLang ?? c.to, l.text, `${cid}/dialogue`); }
  for (const cid of ["en-ja", "en-ko"]) { const c = courses.find((x) => x.id === cid)!; for (const s of chartsFor(cid)) for (const row of s.rows) for (const cell of row) if (cell) add(c.ttsLang ?? c.to, cell.say, `${cid}/chart`); }
  for (const h of ["妈", "麻", "马", "骂", "吗"]) add("zh-CN", h, "en-zh/tones");
  add("en-US", "Hello", "soundcheck");
  return [...items.values()];
}
