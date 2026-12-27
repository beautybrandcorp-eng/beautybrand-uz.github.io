-- Сотрудницы админки: даёт доступ пяти аккаунтам и подписывает их именами.
-- Выполнить после reviews.sql → admin.sql → products.sql → sales.sql,
-- и после того, как в Supabase → Authentication → Users созданы аккаунты с этими почтами.
-- Почты и имена должны совпадать с shop/src/components/admin/staff.tsx.

insert into public.admins (user_id, name)
select u.id, s.name
from (values
  ('sabina@beautybrand.uz', 'Сабина'),
  ('robiya@beautybrand.uz', 'Робия'),
  ('madina@beautybrand.uz', 'Мадина'),
  ('dilnara@beautybrand.uz', 'Дильнара'),
  ('arina@beautybrand.uz', 'Арина')
) as s (email, name)
join auth.users u on lower(u.email) = s.email
on conflict (user_id) do update set name = excluded.name;

-- Администратор (видит просьбы «Забыли пароль?» и ставит новые пароли). Выполнить один раз после dashboard.sql,
-- вписав имя; то же имя получает role «Администратор» в staff.tsx:
--   update public.admins set is_owner = (name = 'ИМЯ');

-- проверка: должно вывести пять строк с именами
select a.name, u.email
from public.admins a
join auth.users u on u.id = a.user_id
order by a.name;
