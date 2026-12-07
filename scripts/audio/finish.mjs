// Converts WAV files to small MP3 clips (trimmed, same loudness), writes the manifest and the test sound, and reports problems.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [wavDir, outDir] = process.argv.slice(2);
const ff = (args) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: ["ignore", "pipe", "pipe"] });
const trim = "areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB";
const clips = {}; const problems = [];
mkdirSync(outDir, { recursive: true });
for (const lang of readdirSync(wavDir).filter((d) => statSync(join(wavDir, d)).isDirectory()).sort()) {
  mkdirSync(join(outDir, lang), { recursive: true });
  for (const f of readdirSync(join(wavDir, lang)).filter((x) => x.endsWith(".wav")).sort()) {
    const key = f.replace(".wav", ""); const dest = join(outDir, lang, `${key}.mp3`);
    if (!existsSync(dest)) { try { ff(["-i", join(wavDir, lang, f), "-af", `${trim},loudnorm=I=-16:TP=-1.5:LRA=11`, "-ac", "1", "-ar", "22050", "-b:a", "40k", dest]); } catch { problems.push(`${lang}/${key}: convert failed`); continue; } }
    const info = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dest]).toString().trim();
    const dur = Number(info);
    if (!(dur > 0.15 && dur < 15)) { problems.push(`${lang}/${key}: odd length ${dur}s`); continue; }
    (clips[lang] ??= []).push(key);
  }
}
// a short two-tone chime for the sound check
ff(["-f", "lavfi", "-i", "sine=frequency=660:duration=0.28", "-f", "lavfi", "-i", "sine=frequency=880:duration=0.4", "-filter_complex", "[0]afade=t=out:st=0.2:d=0.08[a];[1]afade=t=out:st=0.3:d=0.1[b];[a][b]concat=n=2:v=0:a=1,volume=0.8", "-ac", "1", "-ar", "22050", "-b:a", "40k", join(outDir, "test.mp3")]);
writeFileSync(join(outDir, "manifest.json"), JSON.stringify({ v: 1, ext: "mp3", clips }));
const total = Object.values(clips).reduce((n, a) => n + a.length, 0);
console.log(`clips: ${total}`, Object.fromEntries(Object.entries(clips).map(([k, v]) => [k, v.length])));
if (problems.length) { console.log("PROBLEMS:\n" + problems.slice(0, 30).join("\n")); process.exitCode = 0; }
