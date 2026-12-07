import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { noIndex } from "@/lib/seo";
import { CHART_COURSES } from "@/content/modules";
import { courseTitle } from "@/content/titles";
import { learnStrings } from "@/i18n/learnUi";
import { BackArrow } from "@/components/Arrows";
import ScriptCharts from "@/features/practice/ScriptCharts";
import { loadLearnContext } from "@/features/progress/context";

export const metadata: Metadata = noIndex;

export default async function Page({ params }: { params: Promise<{ locale: string; courseId: string }> }) {
  const { locale: l, courseId } = await params;
  const { locale, course } = await loadLearnContext(l, courseId);
  if (!CHART_COURSES.has(course.id)) notFound();
  const t = learnStrings[locale];
  return (
    <main id="main" className="mx-auto max-w-3xl px-5 py-8">
      <Link href={`/${locale}/learn/${course.id}`} className="font-display text-xl font-extrabold"><BackArrow /> {courseTitle(course, locale)}</Link>
      <h1 className="mt-4 font-display text-4xl font-extrabold">{t.charts}</h1>
      <div className="mt-5"><ScriptCharts locale={locale} courseId={course.id} lang={course.ttsLang ?? course.to} /></div>
    </main>);
}
