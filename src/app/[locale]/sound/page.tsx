import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "@/i18n/dictionaries";
import { learnStrings } from "@/i18n/learnUi";
import { BRAND } from "@/lib/brand";
import { noIndex } from "@/lib/seo";
import { BackArrow } from "@/components/Arrows";
import SoundCheck from "@/features/speech/SoundCheck";

export const metadata: Metadata = noIndex;

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <main id="main" className="mx-auto max-w-2xl px-5 py-8">
      <Link href={`/${locale}`} className="font-display text-2xl font-extrabold"><BackArrow /> {BRAND.name}</Link>
      <h1 className="mt-4 font-display text-4xl font-extrabold">{learnStrings[locale].scTitle}</h1>
      <div className="mt-5"><SoundCheck locale={locale} /></div>
    </main>);
}
