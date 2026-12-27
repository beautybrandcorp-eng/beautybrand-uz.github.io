# BeautyBrand Uz

## Куда и от кого пушить

- Единственный репозиторий: https://github.com/beautybrandcorp-eng/beautybrand-uz.github.io
- Пушить только в него и только от аккаунта `beautybrandcorp-eng`.
- Другие аккаунты GitHub в этом проекте не использовать. Перед пушем проверить: `git config user.name` → `beautybrandcorp-eng`.
- Старый репозиторий `beautybrand-uz/beautybrand-uz.github.io` в архиве, его сайт отключён. Туда не пушить.

## Публикация

- Пуш в `main` → сборка GitHub Actions (`.github/workflows/pages.yml`) → https://beautybrand.uz
- Сборку запускают только изменения в `shop/**` и в самом `pages.yml`. После остальных правок запускать вручную: `gh workflow run pages.yml`.
- Ветку `gh-pages` вручную не менять: её пишет сборка.
- Перед правками забрать свежий `main`.

## Код

- Сайт лежит в `shop/`. Перед правками прочитать `shop/AGENTS.md`.
- Рабочая база Supabase: `xqjatfxvrlcxtchyyxpp`. В код и в репозиторий не класть ключи `service_role` и `sb_secret`.
