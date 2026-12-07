"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/dictionaries";
import { learnStrings } from "@/i18n/learnUi";
import { clipFor, loadManifest, playClip, readAudioMode, writeAudioMode, type AudioMode } from "./clips";

type Answer = "heard" | "not" | null;
const row = "grid gap-3 rounded-[var(--radius-bubble)] bg-white p-5 shadow-[0_6px_0_#d9d0f0]";
const btn = "min-h-11 rounded-full px-5 py-2 font-bold shadow-[0_4px_0_#d9d0f0]";

/** Finds out which kind of sound works on this phone and remembers the best choice. */
export default function SoundCheck({ locale }: { locale: Locale }) {
  const t = learnStrings[locale];
  const [tone, setTone] = useState<Answer>(null); const [voice, setVoice] = useState<Answer>(null); const [clip, setClip] = useState<Answer>(null);
  const [mode, setMode] = useState<AudioMode>("auto"); const [saved, setSaved] = useState(false);
  useEffect(() => { void loadManifest(); setMode(readAudioMode()); }, []);

  const choose = (m: AudioMode) => { writeAudioMode(m); setMode(m); setSaved(true); };
  const answer = (set: (a: Answer) => void, a: Answer, which: "voice" | "clip") => {
    set(a);
    const nextVoice = which === "voice" ? a : voice; const nextClip = which === "clip" ? a : clip;
    if (nextVoice && nextClip) { if (nextVoice === "heard") choose("auto"); else if (nextClip === "heard") choose("clips"); }
  };
  const playDevice = () => { try { const u = new SpeechSynthesisUtterance("Hello"); u.lang = "en-US"; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); } catch { /* no speech support */ } };
  const playRecorded = async () => { await loadManifest(); const url = clipFor("en", "Hello"); if (url) playClip(url, false, () => {}); };
  const result = voice && clip ? (voice === "heard" ? t.scResultAuto : clip === "heard" ? t.scResultClips : t.scResultNone) : tone === "not" ? t.scResultNone : null;

  const Question = ({ label, play, value, set, which }: { label: string; play: () => void; value: Answer; set: (a: Answer) => void; which?: "voice" | "clip" }) => (
    <div className={row}>
      <button type="button" onClick={play} className={`${btn} bg-mango text-start`}>▶ {label}</button>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {(["heard", "not"] as const).map((a) => <button key={a} type="button" aria-pressed={value === a} onClick={() => (which ? answer(set, a, which) : set(a))}
          className={`${btn} ${value === a ? "bg-plum text-white" : "bg-mist"}`}>{a === "heard" ? t.scHeard : t.scNotHeard}</button>)}
      </div>
    </div>);
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <p className="text-lg font-semibold">{t.scIntro}</p>
      <Question label={t.scPlayTone} play={() => playClip("/audio/test.mp3", false, () => {})} value={tone} set={setTone} />
      <Question label={t.scPlayDevice} play={playDevice} value={voice} set={setVoice} which="voice" />
      <Question label={t.scPlayClip} play={() => void playRecorded()} value={clip} set={setClip} which="clip" />
      {result && <p role="status" className="rounded-[var(--radius-bubble)] bg-white p-5 text-lg font-bold shadow-[0_6px_0_#d9d0f0]">{result}{saved && ` ${t.scSaved}`}</p>}
      <fieldset className="mt-2">
        <legend className="font-display text-xl font-extrabold">{t.scModeTitle}</legend>
        <div className="mt-2 grid gap-2">
          {([["auto", t.scModeAuto], ["clips", t.scModeClips], ["device", t.scModeDevice]] as const).map(([m, label]) => (
            <label key={m} className="flex min-h-11 items-center gap-3 rounded-2xl bg-white px-4 py-2 font-bold shadow-[0_4px_0_#d9d0f0]">
              <input type="radio" name="audio-mode" checked={mode === m} onChange={() => choose(m)} className="size-5 accent-[var(--color-plum)]" />{label}</label>))}
        </div>
      </fieldset>
    </section>);
}
