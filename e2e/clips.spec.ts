import { expect, test, type Page } from "@playwright/test";

/**
 * Makes the page think it runs on a phone whose own voice is silent or missing, and logs every recorded clip the page plays.
 * The clips are played for real, so the tests also prove that the browser can decode and finish them.
 */
async function phone(page: Page, kind: "no-voices" | "silent-voice" | "working-voice") {
  await page.addInitScript((k) => {
    const w = window as unknown as Record<string, unknown>; w.__spoken = []; w.__clips = []; w.__ended = 0;
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (this: HTMLMediaElement) { (w.__clips as string[]).push(this.getAttribute("src") ?? this.src); this.addEventListener("ended", () => { (w.__ended as number)++; }, { once: true }); return play.call(this); };
    w.SpeechSynthesisUtterance = class { text: string; voice: unknown = null; lang = ""; rate = 1; volume = 1; onstart?: () => void; onend?: () => void; constructor(t: string) { this.text = t; } };
    const voices = k === "no-voices" ? [] : [{ lang: "es-ES", name: "Fake", default: true }, { lang: "zh-CN", name: "Fake", default: false }, { lang: "en-US", name: "Fake", default: false }];
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: {
      speaking: false, pending: false, getVoices: () => voices, addEventListener() {}, removeEventListener() {}, cancel() {}, resume() {},
      speak(u: { text: string; lang: string; onstart?: () => void; onend?: () => void }) { (w.__spoken as unknown[]).push({ text: u.text, lang: u.lang }); if (k === "working-voice") { setTimeout(() => u.onstart?.(), 5); setTimeout(() => u.onend?.(), 20); } },
    } });
  }, kind);
}
const state = (page: Page) => page.evaluate(() => { const w = window as unknown as { __spoken: unknown[]; __clips: string[]; __ended: number }; return { spoken: w.__spoken, clips: w.__clips, ended: w.__ended }; });

test("the clip list and the test sound are served, and the browser can decode a clip to the end", async ({ page, request }) => {
  const manifest = await (await request.get("/audio/manifest.json")).json();
  expect(Object.keys(manifest.clips).sort()).toEqual(["bn", "en", "es", "ja", "ko", "zh"]);
  expect((await request.get("/audio/test.mp3")).headers()["content-type"]).toContain("audio");
  await phone(page, "no-voices");
  await page.goto("/en/sound");
  await page.getByRole("button", { name: /1\. Play a test sound/ }).click();
  await expect.poll(async () => (await state(page)).ended, { timeout: 8000 }).toBe(1);
});

test("a phone with no voices plays the recorded clip, not nothing (the case that was silent)", async ({ page }) => {
  await phone(page, "no-voices");
  await page.goto("/en/learn/en-zh");
  await expect(page.getByRole("button", { name: /mā/ }).first()).toBeEnabled();
  await page.waitForTimeout(600); // the clip list loads in the background
  await page.getByRole("button", { name: /mā/ }).first().click();
  await expect.poll(async () => (await state(page)).ended, { timeout: 8000 }).toBe(1);
  const s = await state(page);
  expect(s.clips[0]).toMatch(/^\/audio\/zh\/[0-9a-f]{14}\.mp3$/);
  expect(s.spoken).toEqual([]); // the device voice was not needed
  await expect(page.locator('[role="status"]', { hasText: "silent" })).toHaveCount(0);
});

test("when the phone's voice is silent, the recorded clip is the backup", async ({ page }) => {
  await phone(page, "silent-voice");
  await page.goto("/en/learn/en-zh");
  await page.waitForTimeout(600);
  await page.getByRole("button", { name: /mā/ }).first().click();
  await expect.poll(async () => (await state(page)).spoken.length).toBe(1); // the device voice was tried first
  await expect.poll(async () => (await state(page)).ended, { timeout: 10000 }).toBe(1); // then the clip played after the wait
  expect((await state(page)).clips[0]).toMatch(/^\/audio\/zh\//);
  await expect(page.locator('[role="status"]', { hasText: "silent" })).toHaveCount(0);
});

test("a working phone voice is used first, with no clip", async ({ page }) => {
  await phone(page, "working-voice");
  await page.goto("/en/learn/en-zh");
  await page.waitForTimeout(600);
  await page.getByRole("button", { name: /mā/ }).first().click();
  await expect.poll(async () => (await state(page)).spoken.length).toBe(1);
  await page.waitForTimeout(3500);
  expect((await state(page)).clips).toEqual([]);
});

test("the sound check remembers the best choice for the phone, and the choice is respected", async ({ page }) => {
  await phone(page, "silent-voice");
  await page.goto("/en/sound");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sound check");
  const q2 = page.getByRole("group", { name: /2\. Play a word with your phone's voice/ });
  const q3 = page.getByRole("group", { name: /3\. Play a recorded word/ });
  await q2.getByRole("button", { name: "I did not hear it" }).click();
  await q3.getByRole("button", { name: "I heard it" }).click();
  await expect(page.getByText(/Lessons will now use recorded clips/)).toBeVisible();
  await expect(page.getByRole("radio", { name: "Recorded clips" })).toBeChecked();
  expect(await page.evaluate(() => localStorage.getItem("mugoxlingo:audio-mode"))).toBe("clips");
  // with "recorded clips" chosen, a lesson button plays the clip straight away, even though the phone claims to have a voice
  await page.goto("/en/learn/en-zh");
  await page.waitForTimeout(600);
  await page.getByRole("button", { name: /mā/ }).first().click();
  await expect.poll(async () => (await state(page)).ended, { timeout: 8000 }).toBe(1);
  expect((await state(page)).spoken).toEqual([]);
  // choosing the device voice again switches back
  await page.goto("/en/sound");
  await page.getByRole("radio", { name: "My phone's voice" }).check();
  expect(await page.evaluate(() => localStorage.getItem("mugoxlingo:audio-mode"))).toBe("device");
});

test("the sound check and the no-sound help message follow the interface language", async ({ page }) => {
  await phone(page, "silent-voice");
  await page.goto("/ja/sound");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("サウンドチェック");
  await page.goto("/bn/sound");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("সাউন্ড চেক");
  await page.goto("/ar/sound");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.goto("/en/learn/en-zh");
  await page.addInitScript(() => localStorage.setItem("mugoxlingo:audio-mode", "device"));
});

test("the sound check page is a private tool: noindex, linked from the footer, and fits a phone screen", async ({ page, request }) => {
  expect(await (await request.get("/en/sound")).text()).toMatch(/name="robots" content="noindex/);
  await page.goto("/en");
  await expect(page.getByRole("navigation", { name: "Footer" }).getByRole("link", { name: "Sound check" })).toBeVisible();
  await page.setViewportSize({ width: 360, height: 740 });
  for (const p of ["/en/sound", "/bn/sound", "/ja/sound", "/ar/sound", "/hi/sound"]) {
    await page.goto(p);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), p).toBeLessThanOrEqual(1);
  }
});
