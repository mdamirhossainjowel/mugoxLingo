/** Name of a recorded clip. Shared by the build script and the browser, so both always agree. */
export function normalizeForClip(text: string): string { return text.normalize("NFC").replace(/\s+/g, " ").trim(); }

/** A small, fast 53-bit hash (cyrb53). Not for security: it only names files. */
function cyrb53(str: string, seed = 0): string {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) { const ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, "0");
}
export const baseLang = (lang: string) => lang.split(/[-_]/)[0].toLowerCase();
export const clipKey = (lang: string, text: string) => cyrb53(`${baseLang(lang)}|${normalizeForClip(text)}`);
export const clipPath = (lang: string, text: string) => `/audio/${baseLang(lang)}/${clipKey(lang, text)}.mp3`;
