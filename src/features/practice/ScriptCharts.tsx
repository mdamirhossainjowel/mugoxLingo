"use client";
import { useState } from "react";
import type { Locale } from "@/i18n/dictionaries";
import { catalogs } from "@/i18n/catalog";
import { learnStrings } from "@/i18n/learnUi";
import { uiStrings } from "@/i18n/ui";
import { chartsFor } from "@/content/charts";
import { scriptName } from "@/content/titles";
import { useSpeech } from "@/features/speech/speech";

/** Tap a character to hear it. Study aid only: it gives no XP and is not scored. */
export default function ScriptCharts({ locale, courseId, lang }: { locale: Locale; courseId: string; lang: string }) {
  const t = learnStrings[locale]; const sets = chartsFor(courseId); const { canSpeak, failed, speak } = useSpeech(lang);
  const [active, setActive] = useState(sets[0]?.id);
  const set = sets.find((s) => s.id === active) ?? sets[0];
  const label = (id: string) => (id === "hira" ? scriptName("Hira", locale) : id === "kana" ? scriptName("Kana", locale) : catalogs[locale].topics[id as "hangul_vowels" | "hangul_consonants"]);
  const scriptLang = lang.split("-")[0];
  return (
    <section aria-labelledby="charts-title" className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <p id="charts-title" className="text-lg font-semibold">{t.chartsHint}</p>
      <div role="group" aria-label={t.charts} className="flex flex-wrap gap-2">
        {sets.map((s) => <button key={s.id} type="button" aria-pressed={s.id === active} onClick={() => setActive(s.id)}
          className={`min-h-11 rounded-full px-5 py-2 font-display text-lg font-bold shadow-[0_4px_0_#d9d0f0] ${s.id === active ? "bg-plum text-white" : "bg-white"}`}>{label(s.id)}</button>)}
      </div>
      <div className="grid gap-2" role="grid" aria-label={label(set.id)}>
        {set.rows.map((row, r) => (
          <div key={r} role="row" className="grid grid-cols-5 gap-2">
            {Array.from({ length: 5 }, (_, c) => row[c] ?? null).map((cell, c) => cell
              ? <div key={c} role="gridcell"><button type="button" disabled={!canSpeak} onClick={() => speak(cell.say)} aria-label={`${cell.char}, ${cell.roman}`}
                  className="grid min-h-16 w-full place-items-center rounded-2xl bg-white py-2 shadow-[0_4px_0_#d9d0f0] transition-transform enabled:hover:-translate-y-0.5 enabled:active:translate-y-1 enabled:active:shadow-none disabled:opacity-50 motion-reduce:transition-none">
                  <span lang={scriptLang} className="font-display text-3xl font-extrabold leading-none">{cell.char}</span>
                  <span className="mt-1 text-sm font-bold opacity-70" dir="ltr">{cell.roman}</span></button></div>
              : <div key={c} role="gridcell" aria-hidden />)}
          </div>))}
      </div>
      {!canSpeak && <p className="font-semibold text-coral-deep">{uiStrings[locale].noAudio}</p>}
      {failed && <p role="status" className="font-bold text-coral-deep">{uiStrings[locale].audioHelp}</p>}
    </section>);
}
