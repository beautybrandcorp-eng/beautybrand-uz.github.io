"use client";

import { TelegramIcon } from "./cart-drawer";
import { Lines } from "./lines";
import { PRIVACY } from "@/data/privacy";
import type { Locale } from "@/lib/i18n";
import { telegramLink } from "@/lib/site";
import { useSite } from "@/lib/site-data";

/** Кто отвечает за данные: адреса и контакты из настроек сайта, готовые сообщения менеджеру */
export function PrivacyContact({ lang }: { lang: Locale }) {
  const t = PRIVACY[lang].card;
  const { stores, phone, manager } = useSite();
  return (
    <section aria-labelledby="pd-who" className="finder-case rounded-[2rem] p-7 text-paper sm:p-8 lg:!sticky lg:top-28 lg:max-xl:p-6">
      <h2 id="pd-who" className="font-display text-2xl font-medium">
        {t.title}
      </h2>
      <p className="mt-3 font-medium">{t.shop}</p>
      <ul className="mt-1 space-y-0.5 text-paper/75">
        {stores.map((s) => (
          <li key={s.id}>{s.address[lang]}</li>
        ))}
      </ul>
      <p className="mt-4 text-paper/75"><Lines text={t.text} /></p>
      <div className="mt-6 flex flex-col gap-2.5">
        <a href={telegramLink(manager, t.askMsg)} target="_blank" rel="noopener" className="btn bg-paper text-ink hover:bg-gold">
          <TelegramIcon />
          {t.ask}
        </a>
        <a href={telegramLink(manager, t.removeMsg)} target="_blank" rel="noopener" className="btn border border-paper/30 hover:border-gold hover:text-gold">
          {t.remove}
        </a>
        <a href={`tel:${phone.tel}`} className="py-2 text-center font-semibold tabular-nums hover:text-gold">
          {phone.display}
        </a>
      </div>
    </section>
  );
}
