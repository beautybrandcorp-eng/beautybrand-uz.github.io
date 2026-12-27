import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const NOTE = {
  ru: {
    order: ["Отправляя заказ, вы соглашаетесь на ", "обработку персональных данных", "."],
    review: ["Имя и текст увидят посетители сайта. Отправляя отзыв, вы соглашаетесь на ", "обработку персональных данных", "."],
  },
  uz: {
    order: ["Buyurtma yuborib, ", "shaxsga doir ma’lumotlar qayta ishlanishiga", " rozilik bildirasiz."],
    review: ["Ism va matnni sayt mehmonlari ko‘radi. Sharh yuborib, ", "shaxsga doir ma’lumotlar qayta ishlanishiga", " rozilik bildirasiz."],
  },
} as const;

/** Строка согласия у кнопки. Правила открываются в новой вкладке, чтобы не потерять заполненную форму */
export function PrivacyNote({ lang, kind, className = "" }: { lang: Locale; kind: "order" | "review"; className?: string }) {
  const [before, link, after] = NOTE[lang][kind];
  return (
    <p className={`text-xs leading-snug text-balance text-cocoa ${className}`}>
      {before}
      <Link href={`/${lang}/privacy`} target="_blank" className="underline underline-offset-2 hover:text-ink">
        {link}
      </Link>
      {after}
    </p>
  );
}
