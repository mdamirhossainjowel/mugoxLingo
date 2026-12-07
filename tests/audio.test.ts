import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { baseLang, clipKey, clipPath, normalizeForClip } from "@/features/speech/clip-key";
import { speechItems } from "@/content/speech-items";
import { locales } from "@/i18n/config";
import { learnStrings } from "@/i18n/learnUi";

const dir = "public/audio";
const manifest = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as { v: number; ext: string; clips: Record<string, string[]> };

describe("clip names", () => {
  it("are stable (changing them would orphan every recorded clip)", () => {
    expect(clipKey("es", "Hola")).toBe("18fe37ab527c79");
    expect(clipPath("zh-CN", "你好")).toBe("/audio/zh/056d4c0d2a399b.mp3");
  });
  it("ignore the region of the language and extra spaces", () => {
    expect(clipKey("es-ES", "Hola")).toBe(clipKey("es", "  Hola ")); expect(baseLang("pt_BR")).toBe("pt"); expect(normalizeForClip("a   b\n c")).toBe("a b c");
  });
  it("differ for different languages and texts", () => { expect(clipKey("es", "Hola")).not.toBe(clipKey("en", "Hola")); expect(clipKey("es", "Hola")).not.toBe(clipKey("es", "Hola!")); });
});

describe("recorded clips", () => {
  const items = speechItems();
  it("every text the app can speak has a clip (run `bash scripts/audio/build.sh` after adding content)", () => {
    const missing = items.filter((i) => !manifest.clips[i.lang]?.includes(i.key));
    expect(missing.map((m) => `${m.lang}: ${m.text} (${m.from})`)).toEqual([]);
  });
  it("every listed clip exists as a small, non-empty MP3 file, and nothing unlisted is left behind", () => {
    let total = 0;
    for (const [lang, keys] of Object.entries(manifest.clips)) {
      for (const k of keys) { const p = join(dir, lang, `${k}.mp3`); expect(existsSync(p), p).toBe(true); const size = statSync(p).size; total += size; expect(size, p).toBeGreaterThan(800); expect(size, p).toBeLessThan(60_000); }
      const onDisk = readdirSync(join(dir, lang)).filter((f) => f.endsWith(".mp3")).map((f) => f.replace(".mp3", ""));
      expect(onDisk.sort(), lang).toEqual([...keys].sort());
    }
    expect(total).toBeLessThan(6_000_000);
  });
  it("covers the languages the courses teach, and the sound check has its test sound", () => {
    for (const lang of ["es", "zh", "ja", "ko", "bn", "en"]) expect(manifest.clips[lang]?.length, lang).toBeGreaterThan(20);
    expect(existsSync(join(dir, "test.mp3"))).toBe(true);
    expect(manifest.v).toBe(1); expect(manifest.ext).toBe("mp3");
  });
  it("the sound check can play a recorded English word", () => { const hello = items.find((i) => i.lang === "en" && i.text === "Hello"); expect(hello).toBeDefined(); expect(manifest.clips.en).toContain(hello!.key); });
});

describe("sound check texts", () => {
  it("exist in every language", () => {
    for (const code of locales) { const t = learnStrings[code]; for (const k of ["scTitle", "scIntro", "scPlayTone", "scPlayDevice", "scPlayClip", "scHeard", "scNotHeard", "scModeTitle", "scModeAuto", "scModeClips", "scModeDevice", "scSaved", "scResultClips", "scResultAuto", "scResultNone"] as const) expect(t[k].length, `${code}.${k}`).toBeGreaterThan(2); }
  });
});
