"use client";
import { useState } from "react";
import type { Locale } from "@/i18n/dictionaries";
import { catalogs } from "@/i18n/catalog";
import { learnStrings } from "@/i18n/learnUi";
import { uiStrings } from "@/i18n/ui";
import { dialoguesFor } from "@/content/dialogues";
import RichText from "@/components/RichText";
import SpeakButton from "@/features/speech/SpeakButton";

function Quiz({ locale, questions }: { locale: Locale; questions: { q: string; options: string[]; answer: number }[] }) {
  const ui = uiStrings[locale]; const t = learnStrings[locale];
  const [picked, setPicked] = useState<Record<number, number>>({});
  return (
    <section aria-labelledby="quick-check" className="mt-8">
      <h2 id="quick-check" className="font-display text-2xl font-extrabold">{t.quickCheck}</h2>
      <ol className="mt-3 grid gap-4">
        {questions.map((q, i) => (
          <li key={q.q} className="rounded-[var(--radius-bubble)] bg-white p-5 shadow-[0_6px_0_#d9d0f0]">
            <p className="font-bold" dir="auto">{q.q}</p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={q.q}>
              {q.options.map((o, k) => {
                const chosen = picked[i] === k; const done = picked[i] !== undefined;
                const tone = !done ? "bg-mist" : k === q.answer ? "bg-lagoon-deep text-white" : chosen ? "bg-coral-deep text-white" : "bg-mist opacity-70";
                return <button key={o} type="button" disabled={done} aria-pressed={chosen} onClick={() => setPicked((p) => ({ ...p, [i]: k }))} className={`min-h-11 rounded-full px-5 py-2 font-bold ${tone}`} dir="auto">{o}</button>;
              })}
            </div>
            {picked[i] !== undefined && <p role="status" className={`mt-3 font-bold ${picked[i] === q.answer ? "text-lagoon-deep" : "text-coral-deep"}`}>{picked[i] === q.answer ? ui.correct : `${ui.wrong} · ${ui.answerWas} ${q.options[q.answer]}`}</p>}
          </li>))}
      </ol>
    </section>);
}

/** Short conversations to read and hear, with an English toggle and a quick check. Practice only: no XP. */
export default function DialogueView({ locale, courseId, lang }: { locale: Locale; courseId: string; lang: string }) {
  const t = learnStrings[locale]; const list = dialoguesFor(courseId);
  const [index, setIndex] = useState(0); const [showEn, setShowEn] = useState(true);
  const d = list[index];
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label={t.dialogues} className="flex flex-wrap gap-2">
          {list.map((x, i) => <button key={x.id} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}
            className={`min-h-11 rounded-full px-5 py-2 font-display text-lg font-bold shadow-[0_4px_0_#d9d0f0] ${i === index ? "bg-plum text-white" : "bg-white"}`}>{catalogs[locale].topics[x.topic]}</button>)}
        </div>
        <button type="button" aria-pressed={showEn} onClick={() => setShowEn((v) => !v)} className="min-h-11 rounded-full bg-white px-5 py-2 font-bold shadow-[0_4px_0_#d9d0f0]">{showEn ? t.hideTranslation : t.showTranslation}</button>
      </div>
      <ol key={d.id} className="grid grid-cols-[minmax(0,1fr)] gap-3">
        {d.lines.map((l, i) => (
          <li key={i} className={`max-w-[94%] rounded-[var(--radius-bubble)] p-4 shadow-[0_6px_0_#d9d0f0] ${l.who === "A" ? "bg-white" : "ms-auto bg-mango/40"}`}>
            <div className="flex flex-wrap items-start gap-3">
              <span aria-hidden className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-plum font-display font-extrabold text-white">{l.who}</span>
              <div className="min-w-0 flex-1 basis-40">
                <p className="font-display text-2xl font-bold leading-relaxed"><RichText text={l.text} /></p>
                {showEn && <p className="mt-1 font-semibold opacity-80" lang="en" dir="ltr">{l.en}</p>}
              </div>
              <SpeakButton text={l.text} lang={lang} />
            </div>
          </li>))}
      </ol>
      <Quiz key={d.id} locale={locale} questions={d.quiz} />
    </section>);
}
