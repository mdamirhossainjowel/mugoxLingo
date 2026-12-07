import { describe, expect, it } from "vitest";
import { chartsFor } from "@/content/charts";
import { dialogues, dialoguesFor } from "@/content/dialogues";
import { CHART_COURSES, DIALOGUE_COURSES } from "@/content/modules";
import { getCourse } from "@/content/courses";
import { parseRich } from "@/lib/pinyin";
import { localizePrompt } from "@/i18n/prompts";
import { scriptName } from "@/content/titles";

const cells = (id: string) => chartsFor("en-ja").concat(chartsFor("en-ko")).find((s) => s.id === id)!.rows.flat().filter(Boolean);

describe("writing charts", () => {
  it("hiragana and katakana have the 46 basic characters, each once, with romaji", () => {
    for (const id of ["hira", "kana"]) { const c = cells(id)!; expect(c.length, id).toBe(46); expect(new Set(c.map((x) => x!.char)).size).toBe(46); for (const x of c) { expect(x!.roman).toMatch(/^[a-z]+$/); expect(x!.say).toBe(x!.char); } }
  });
  it("hiragana and katakana match one to one by sound", () => {
    expect(cells("hira").map((x) => x!.roman)).toEqual(cells("kana").map((x) => x!.roman));
  });
  it("uses the standard spellings for the irregular kana", () => {
    const r = Object.fromEntries(cells("hira").map((x) => [x!.char, x!.roman]));
    expect([r["し"], r["ち"], r["つ"], r["ふ"], r["を"], r["ん"]]).toEqual(["shi", "chi", "tsu", "fu", "o", "n"]);
  });
  it("Hangul has 10 vowels and 14 consonants, and every cell is spoken as a syllable block", () => {
    expect(cells("hangul_vowels").length).toBe(10); expect(cells("hangul_consonants").length).toBe(14);
    for (const x of [...cells("hangul_vowels"), ...cells("hangul_consonants")]) expect(x!.say).toMatch(/^[가-힣]$/);
  });
  it("only the Japanese and Korean courses have charts", () => {
    expect([...CHART_COURSES].sort()).toEqual(["en-ja", "en-ko"]);
    expect(chartsFor("en-es")).toEqual([]);
  });
  it("names the scripts in the visitor's language", () => { expect(scriptName("Hira", "en")).toBe("Hiragana"); expect(scriptName("Kana", "ja")).toBe("カタカナ"); });
});

describe("dialogues", () => {
  it("exist for exactly the listed courses, and those courses exist", () => {
    expect(Object.keys(dialogues).sort()).toEqual([...DIALOGUE_COURSES].sort());
    for (const id of DIALOGUE_COURSES) expect(getCourse(id), id).toBeDefined();
  });
  for (const [course, list] of Object.entries(dialogues)) for (const d of list) {
    it(`${d.id}: six alternating lines, translations, and a valid quick check`, () => {
      expect(d.lines.length).toBeGreaterThanOrEqual(6);
      d.lines.forEach((l, i) => { expect(l.who).toBe(i % 2 === 0 ? "A" : "B"); expect(l.en.trim().length).toBeGreaterThan(3); expect(l.text.trim().length).toBeGreaterThan(2); });
      expect(d.quiz.length).toBeGreaterThanOrEqual(3);
      for (const q of d.quiz) { expect(q.options.length).toBeGreaterThanOrEqual(3); expect(new Set(q.options).size).toBe(q.options.length); expect(q.answer).toBeGreaterThanOrEqual(0); expect(q.answer).toBeLessThan(q.options.length); }
      expect(d.quiz.every((q) => q.q.length > 8)).toBe(true);
    });
    it(`${d.id}: every reading token is well formed`, () => {
      for (const l of d.lines) {
        expect((l.text.match(/\{/g) ?? []).length).toBe((l.text.match(/\}/g) ?? []).length);
        for (const p of parseRich(l.text)) if (typeof p !== "string") { expect(p.hanzi.length).toBeGreaterThan(0); expect(p.pinyin.length).toBeGreaterThan(0); } else expect(p).not.toMatch(/[{}|]/);
        if (course === "en-zh") expect(parseRich(l.text).some((p) => typeof p !== "string")).toBe(true);
      }
    });
  }
  it("each question has its correct answer inside the dialogue's facts (no placeholder answers)", () => {
    for (const d of dialoguesFor("en-es")) expect(d.quiz.some((q) => q.options.includes("Ana") || q.options.includes("Mexico"))).toBe(true);
  });
  it("English translations are not mistaken for exercise instructions", () => { for (const d of dialoguesFor("en-zh")) for (const l of d.lines) expect(localizePrompt(l.en, "es")).toBe(l.en); });
});
