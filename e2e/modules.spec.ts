import { expect, test, type Page } from "@playwright/test";

/** A fake speech engine, so the tests can see exactly what the page asks to be spoken. */
async function fakeSpeech(page: Page) {
  await page.addInitScript(() => {
    try { localStorage.setItem("mugoxlingo:audio-mode", "device"); } catch { /* storage blocked */ }
    const w = window as unknown as Record<string, unknown>; w.__spoken = [];
    w.SpeechSynthesisUtterance = class { text: string; voice: unknown = null; lang = ""; rate = 1; volume = 1; onstart?: () => void; onend?: () => void; constructor(t: string) { this.text = t; } };
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: {
      speaking: false, pending: false, getVoices: () => [], addEventListener() {}, removeEventListener() {}, cancel() {}, resume() {},
      speak(u: { text: string; lang: string; onstart?: () => void; onend?: () => void }) { (w.__spoken as unknown[]).push({ text: u.text, lang: u.lang }); setTimeout(() => u.onstart?.(), 5); setTimeout(() => u.onend?.(), 20); },
    } });
  });
}
const spoken = (page: Page) => page.evaluate(() => (window as unknown as { __spoken: { text: string; lang: string }[] }).__spoken);
const cellButtons = (page: Page) => page.locator('[role="gridcell"] button');

test("Japanese charts: 46 hiragana and 46 katakana, and a tap speaks the character", async ({ page }) => {
  await fakeSpeech(page);
  await page.goto("/en/learn/en-ja/charts");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Writing charts");
  await expect(cellButtons(page)).toHaveCount(46);
  await page.getByRole("button", { name: "あ, a" }).click();
  await page.getByRole("button", { name: "し, shi" }).click();
  await expect.poll(async () => (await spoken(page)).map((s) => s.text).join("")).toBe("あし");
  expect((await spoken(page))[0].lang).toBe("ja-JP");
  await page.getByRole("button", { name: "Katakana", exact: true }).click();
  await expect(cellButtons(page)).toHaveCount(46);
  await page.getByRole("button", { name: "ア, a" }).click();
  await expect.poll(async () => (await spoken(page)).at(-1)?.text).toBe("ア");
});

test("Korean charts: 10 vowels and 14 consonants, spoken as syllable blocks", async ({ page }) => {
  await fakeSpeech(page);
  await page.goto("/en/learn/en-ko/charts");
  await expect(cellButtons(page)).toHaveCount(10);
  await page.getByRole("button", { name: "Hangul consonants" }).click();
  await expect(cellButtons(page)).toHaveCount(14);
  await page.getByRole("button", { name: "ㄱ, g / k" }).click();
  await expect.poll(async () => (await spoken(page)).at(-1)).toEqual({ text: "가", lang: "ko-KR" });
});

test("the charts follow the interface language", async ({ page }) => {
  await page.goto("/ja/learn/en-ja/charts");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("文字表");
  await expect(page.getByRole("button", { name: "ひらがな", exact: true })).toBeVisible();
  await page.goto("/bn/learn/en-ko/charts");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("লিপির চার্ট");
  await page.goto("/ar/learn/en-ja/charts");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("Spanish dialogue: speak a line, hide the English, answer the quick check, switch dialogue", async ({ page }) => {
  await fakeSpeech(page);
  await page.goto("/en/learn/en-es/dialogues");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dialogues");
  await expect(page.locator("ol").first().locator("> li")).toHaveCount(6);
  await expect(page.getByText("Hello, good morning.")).toBeVisible();
  await page.locator("ol").first().getByRole("button", { name: "Play audio" }).first().click();
  await expect.poll(async () => (await spoken(page))[0]).toEqual({ text: "Hola, buenos días.", lang: "es-ES" });
  await page.getByRole("button", { name: "Hide English" }).click();
  await expect(page.getByText("Hello, good morning.")).toHaveCount(0);
  await page.getByRole("button", { name: "Show English" }).click();
  const q1 = page.getByRole("group", { name: "What is speaker B's name?" });
  await q1.getByRole("button", { name: "Luis" }).click();
  await expect(page.getByText("Not quite · Correct answer: Ana")).toBeVisible();
  const q2 = page.getByRole("group", { name: "How is speaker B feeling?" });
  await q2.getByRole("button", { name: "Very well" }).click();
  await expect(page.getByText("Correct!")).toBeVisible();
  await page.getByRole("button", { name: "Meeting people" }).click();
  await expect(page.getByText("Perdón, ¿cómo te llamas?")).toBeVisible();
  await expect(page.getByText("Correct!")).toHaveCount(0);
});

test("Chinese dialogue shows pinyin above the characters and speaks plain Chinese", async ({ page }) => {
  await fakeSpeech(page);
  await page.goto("/en/learn/en-zh/dialogues");
  await expect(page.locator("ol").first().locator("ruby").first()).toBeVisible();
  expect(await page.locator("ol").first().locator("rt").count()).toBeGreaterThan(8);
  await page.locator("ol").first().getByRole("button", { name: "Play audio" }).first().click();
  await expect.poll(async () => (await spoken(page))[0]).toEqual({ text: "你好！", lang: "zh-CN" });
});

test("Japanese and Korean dialogues show romanization", async ({ page }) => {
  for (const [path, sample] of [["/en/learn/en-ja/dialogues", "konnichiwa"], ["/en/learn/en-ko/dialogues", "annyeonghaseyo"]] as const) {
    await page.goto(path);
    await expect(page.locator("ol").first().locator("rt", { hasText: sample }).first()).toBeVisible();
  }
});

test("the practice hub offers each module only for the courses that have it", async ({ page, request }) => {
  await page.goto("/en/learn/en-ja"); await expect(page.getByRole("link", { name: /Writing charts/ })).toBeVisible(); await expect(page.getByRole("link", { name: /Dialogues/ })).toBeVisible();
  await page.goto("/en/learn/en-ko"); await expect(page.getByRole("link", { name: /Writing charts/ })).toBeVisible();
  await page.goto("/en/learn/en-zh"); await expect(page.getByRole("link", { name: /Dialogues/ })).toBeVisible(); await expect(page.getByRole("link", { name: /Writing charts/ })).toHaveCount(0);
  await page.goto("/en/learn/en-es"); await expect(page.getByRole("link", { name: /Dialogues/ })).toBeVisible();
  await page.goto("/en/learn/bn-en"); await expect(page.getByRole("link", { name: /Dialogues/ })).toHaveCount(0);
  for (const bad of ["/en/learn/en-es/charts", "/en/learn/en-zh/charts", "/en/learn/bn-en/dialogues"]) expect((await request.get(bad)).status(), bad).toBe(404);
});

test("the new pages are private study screens (noindex) and never scroll sideways on a phone", async ({ page, request }) => {
  const html = await (await request.get("/en/learn/en-ja/charts")).text();
  expect(html).toMatch(/name="robots" content="noindex/);
  await page.setViewportSize({ width: 360, height: 740 });
  for (const p of ["/en/learn/en-ja/charts", "/zh/learn/en-ko/charts", "/en/learn/en-es/dialogues", "/ja/learn/en-zh/dialogues", "/ar/learn/en-ja/charts", "/bn/learn/en-ja/dialogues"]) {
    await page.goto(p);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `${p} overflows by ${overflow}px`).toBeLessThanOrEqual(1);
  }
});
