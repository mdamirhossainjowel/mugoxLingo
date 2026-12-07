import { expect, test } from "@playwright/test";

const NEW_LESSONS = [
  ["en-es", "es-grammar-1"], ["en-es", "es-grammar-2"], ["en-es", "es-shopping-1"], ["en-zh", "zh-grammar-1"], ["en-zh", "zh-grammar-2"], ["en-ja", "ja-grammar-1"], ["en-ko", "ko-grammar-1"],
] as const;

test("the new grammar and shopping lessons open and show their first question without errors", async ({ page }) => {
  const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message));
  for (const [course, lesson] of NEW_LESSONS) {
    await page.goto(`/en/learn/${course}/${lesson}`);
    await expect(page.getByRole("heading", { level: 2 }).first(), lesson).toBeVisible();
    await expect(page.getByRole("button", { name: "Check" }), lesson).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("a Chinese grammar lesson shows pinyin above the characters", async ({ page }) => {
  await page.goto("/en/learn/en-zh/zh-grammar-1");
  await expect(page.locator("main ruby").first()).toBeVisible();
});

test("the course pages list the grammar units in the visitor's language", async ({ page }) => {
  await page.goto("/en/learn/en-es");
  await expect(page.getByText(/Articles: el, la, los, las/).first()).toBeVisible();
  await page.goto("/zh/learn/en-es");
  await expect(page.getByText(/冠词/).first()).toBeVisible();
  await page.goto("/ja/learn/en-ko");
  await expect(page.getByText(/이에요\/예요/).first()).toBeVisible();
  await page.goto("/bn/learn/en-zh");
  await expect(page.getByText(/না বলা/).first()).toBeVisible();
});

test("answering the first Spanish grammar question gives feedback", async ({ page }) => {
  await page.goto("/en/learn/en-es/es-grammar-1");
  await page.getByRole("button", { name: "el", exact: true }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/“El” goes with masculine singular nouns/)).toBeVisible();
});
