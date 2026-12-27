import type { Locale } from "@/lib/i18n";

/**
 * Страница о персональных данных. Здесь только то, что сайт делает на самом деле: что пишет saveOrder (корзина),
 * submitReview (отзывы), track (просмотры) и что остаётся в браузере. Поменялся код — поправить и текст, и дату.
 * Опирается на Закон «О персональных данных» (ЗРУ-547 в редакции ЗРУ-1125 от 26.03.2026) и ПКМ №415 от 29.07.2026.
 */
export type PrivacyText = {
  title: string;
  lead: string;
  /** что получаем: [что это, какие данные, зачем] */
  dataTitle: string;
  data: [title: string, what: string, why: string][];
  sections: { title: string; text?: string; list?: string[] }[];
  updated: string;
  card: { title: string; shop: string; text: string; remove: string; removeMsg: string; ask: string; askMsg: string };
};

export const PRIVACY: Record<Locale, PrivacyText> = {
  ru: {
    title: "Персональные данные",
    lead: "Какие данные собирает сайт beautybrand.uz, зачем они нужны и как попросить их удалить.",
    dataTitle: "Что мы получаем и зачем",
    data: [
      [
        "Заказ",
        "Имя, телефон, способ получения, адрес доставки, комментарий, товары и сумма.",
        "Чтобы подтвердить заказ, передать или привезти покупку, оформить обмен или возврат.",
      ],
      ["Отзыв", "Имя, оценка и текст.", "После проверки они появятся на странице товара. Фамилию указывать не нужно."],
      [
        "Просмотры и поиск",
        "Какие товары смотрят, добавляют в корзину и в избранное, что ищут на сайте.",
        "Чтобы знать, что привезти. Кто именно смотрел, мы не записываем.",
      ],
    ],
    sections: [
      {
        title: "Как вы даёте согласие",
        text: "Отправляя заказ или отзыв, вы соглашаетесь на обработку данных, которые в нём указали. Заказ сохраняется в базе магазина, когда вы нажимаете «Отправить заказ в Telegram», даже если само сообщение вы не отправили. Если не хотите оставлять данные на сайте, приходите за покупкой в магазин.",
      },
      {
        title: "Кто видит данные",
        list: [
          "Сотрудники магазина: у каждого свой логин и пароль.",
          "Telegram: заказ приходит менеджеру в чат, там действуют правила Telegram.",
          "Supabase: в этой базе хранятся заказы и отзывы.",
          "GitHub: на его серверах работает сайт, для безопасности он записывает IP-адреса посетителей.",
          "Государственные органы, если этого требует закон.",
        ],
      },
      {
        title: "Где и сколько хранятся данные",
        text: "База находится в Германии, во Франкфурте. Эта страна входит в утверждённый Кабинетом Министров перечень государств с адекватной защитой персональных данных. Данные заказа храним, пока они нужны для выдачи, обмена или возврата. Отзыв остаётся на сайте, пока вы не попросите его убрать.",
      },
      {
        title: "Что остаётся в вашем браузере",
        text: "Корзина, избранное, недавно просмотренные товары и чеки хранятся на вашем устройстве. Чтобы стереть их, очистите данные сайта в настройках браузера. В ссылке на чек записаны номер, дата, товары, сумма и способ получения. Имени, телефона и адреса в ней нет.",
      },
      {
        title: "Ваши права",
        text: "Они закреплены в Законе Республики Узбекистан «О персональных данных» от 2 июля 2019 года № ЗРУ-547.",
        list: [
          "Узнать, какие ваши данные у нас есть, откуда они и кто их видит.",
          "Исправить или дополнить их: сделаем это не позднее трёх дней после обращения.",
          "Отозвать согласие, приостановить обработку или попросить удалить данные.",
          "Обратиться в уполномоченный государственный орган или в суд.",
        ],
      },
      { title: "Если правила изменятся", text: "Новая версия появится на этой странице, а дата внизу обновится." },
    ],
    updated: "Обновлено 27 декабря 2026 года",
    card: {
      title: "Кто отвечает за данные",
      shop: "Магазин BeautyBrand Uz",
      text: "Напишите менеджеру или позвоните. Назовите номер чека или телефон из заказа, чтобы мы нашли ваши данные.",
      remove: "Удалить мои данные",
      removeMsg: "Здравствуйте! Прошу удалить мои персональные данные с сайта beautybrand.uz. Номер чека или телефон из заказа: ",
      ask: "Узнать, что у вас есть",
      askMsg: "Здравствуйте! Хочу узнать, какие мои персональные данные есть у магазина. Номер чека или телефон из заказа: ",
    },
  },
  uz: {
    title: "Shaxsga doir ma’lumotlar",
    lead: "Sayt qanday ma’lumotlarni oladi, ular nima uchun kerak va ularni qanday o‘chirtirish mumkin.",
    dataTitle: "Nimani olamiz va nima uchun",
    data: [
      [
        "Buyurtma",
        "Ism, telefon, olish usuli, yetkazish manzili, izoh, mahsulotlar va summa.",
        "Buyurtmani tasdiqlash, xaridni topshirish yoki yetkazish, almashtirish yoki qaytarish uchun.",
      ],
      ["Sharh", "Ism, baho va matn.", "Tekshiruvdan keyin ular mahsulot sahifasida chiqadi. Familiyani yozish shart emas."],
      [
        "Ko‘rishlar va qidiruv",
        "Qaysi mahsulotlar ko‘riladi, savatga va sevimlilarga qo‘shiladi, saytda nima qidiriladi.",
        "Nima olib kelishni bilish uchun. Aynan kim ko‘rganini yozib olmaymiz.",
      ],
    ],
    sections: [
      {
        title: "Rozilikni qanday berasiz",
        text: "Buyurtma yoki sharh yuborganingizda, unda ko‘rsatgan ma’lumotlaringiz qayta ishlanishiga rozilik bildirasiz. «Buyurtmani Telegramga yuborish» tugmasini bosganingizda, buyurtma do‘kon bazasida saqlanadi, hatto xabarning o‘zini yubormagan bo‘lsangiz ham. Saytda ma’lumot qoldirishni istamasangiz, xarid uchun do‘konga keling.",
      },
      {
        title: "Ma’lumotlarni kim ko‘radi",
        list: [
          "Do‘kon xodimlari: har birining o‘z logini va paroli bor.",
          "Telegram: buyurtma menejerga chatga keladi, u yerda Telegram qoidalari amal qiladi.",
          "Supabase: buyurtmalar va sharhlar shu bazada saqlanadi.",
          "GitHub: sayt uning serverlarida ishlaydi, xavfsizlik uchun u tashrif buyuruvchilarning IP-manzillarini yozib oladi.",
          "Davlat organlari, agar qonun buni talab qilsa.",
        ],
      },
      {
        title: "Ma’lumotlar qayerda va qancha saqlanadi",
        text: "Baza Germaniyada, Frankfurt shahrida joylashgan. Bu davlat Vazirlar Mahkamasi tasdiqlagan, shaxsga doir ma’lumotlarni yetarli darajada himoya qiladigan davlatlar ro‘yxatiga kiradi. Buyurtma ma’lumotlarini xaridni topshirish, almashtirish yoki qaytarish uchun kerak bo‘lguncha saqlaymiz. Sharh esa uni olib tashlashni so‘ramaguningizcha saytda turadi.",
      },
      {
        title: "Brauzeringizda nima qoladi",
        text: "Savat, sevimlilar, yaqinda ko‘rilgan mahsulotlar va cheklar qurilmangizda saqlanadi. Ularni o‘chirish uchun brauzer sozlamalarida sayt ma’lumotlarini tozalang. Chek havolasida raqam, sana, mahsulotlar, summa va olish usuli yozilgan. Unda ism, telefon va manzil yo‘q.",
      },
      {
        title: "Huquqlaringiz",
        text: "Ular O‘zbekiston Respublikasining 2019-yil 2-iyuldagi O‘RQ-547-son «Shaxsga doir ma’lumotlar to‘g‘risida»gi Qonunida belgilangan.",
        list: [
          "Bizda qanday ma’lumotlaringiz borligini, ular qayerdan olinganini va kim ko‘rishini bilish.",
          "Ularni tuzatish yoki to‘ldirish: murojaatdan keyin uch kundan kechiktirmay bajaramiz.",
          "Rozilikni qaytarib olish, qayta ishlashni to‘xtatib turish yoki ma’lumotlarni o‘chirishni so‘rash.",
          "Vakolatli davlat organiga yoki sudga murojaat qilish.",
        ],
      },
      { title: "Qoidalar o‘zgarsa", text: "Yangi matn shu sahifada chiqadi va pastdagi sana yangilanadi." },
    ],
    updated: "2026-yil 27-dekabrda yangilangan",
    card: {
      title: "Ma’lumotlar uchun kim javob beradi",
      shop: "BeautyBrand Uz do‘koni",
      text: "Menejerga yozing yoki qo‘ng‘iroq qiling. Ma’lumotlaringizni topishimiz uchun chek raqamini yoki buyurtmadagi telefonni ayting.",
      remove: "Ma’lumotlarimni o‘chirish",
      removeMsg: "Assalomu alaykum! beautybrand.uz saytidagi shaxsiy ma’lumotlarimni o‘chirishingizni so‘rayman. Chek raqami yoki buyurtmadagi telefon: ",
      ask: "Sizda nima borligini bilish",
      askMsg: "Assalomu alaykum! Do‘konda qanday shaxsiy ma’lumotlarim borligini bilmoqchiman. Chek raqami yoki buyurtmadagi telefon: ",
    },
  },
};
