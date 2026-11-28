-- Perruques : confection sur commande + mise en plis
update public.services set name = 'Mise en plis', category = 'perruque', is_active = true where slug = 'coiffure-mise-en-plis';
insert into public.services (slug, category, name, description, duration_min, sort, bookable, price_fcfa, price_from)
values ('confection-perruque', 'perruque', 'Confection de perruque',
        'Perruque fabriquée sur mesure, selon le modèle et la longueur choisis. Sur commande.', 180, 0, false, 35000, true)
on conflict (slug) do nothing;
