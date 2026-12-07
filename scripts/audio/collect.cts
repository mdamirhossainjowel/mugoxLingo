// Lists every text the app can speak, per language. Run with: npx tsx scripts/audio/collect.cts > items.json
import { speechItems } from "../../src/content/speech-items";

const items = speechItems();
const byLang: Record<string, number> = {};
for (const i of items) byLang[i.lang] = (byLang[i.lang] ?? 0) + 1;
console.error("clips per language:", JSON.stringify(byLang), "total", items.length);
console.log(JSON.stringify(items));
