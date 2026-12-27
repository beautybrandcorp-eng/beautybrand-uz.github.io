import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lines } from "@/components/lines";
import { PrivacyContact } from "@/components/privacy";
import { PRIVACY } from "@/data/privacy";
import { isLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: PRIVACY[lang].title,
    description: PRIVACY[lang].lead,
    alternates: { canonical: `/${lang}/privacy`, languages: { ru: "/ru/privacy", uz: "/uz/privacy" } },
  };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = PRIVACY[lang];
  return (
    <div className="shell pt-8 sm:pt-12">
      <h1 className="font-display text-3xl font-medium sm:text-4xl">{t.title}</h1>
      <p className="mt-2 max-w-[56ch] text-cocoa"><Lines text={t.lead} /></p>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
        <div>
          <section aria-labelledby="pd-data">
            <h2 id="pd-data" className="font-display text-2xl font-medium">
              {t.dataTitle}
            </h2>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {t.data.map(([title, what, why]) => (
                <div key={title} className="grid gap-1 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="text-[1.05rem] font-medium leading-snug">{title}</dt>
                  <dd className="max-w-[60ch] leading-relaxed">
                    <Lines text={what} />
                    <span className="mt-1.5 block text-cocoa"><Lines text={why} /></span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          {t.sections.map((s) => (
            <section key={s.title} className="mt-10">
              <h2 className="font-display text-2xl font-medium">{s.title}</h2>
              {s.text ? <p className="mt-3 max-w-[62ch] leading-relaxed text-cocoa"><Lines text={s.text} /></p> : null}
              {s.list ? (
                <ul className="mt-3 max-w-[62ch] space-y-2 leading-relaxed text-cocoa">
                  {s.list.map((x) => (
                    <li key={x} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-[var(--gold-deep)]">
                      {x}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <p className="mt-10 text-sm text-cocoa">{t.updated}</p>
        </div>
        <PrivacyContact lang={lang} />
      </div>
    </div>
  );
}
