-- Les trois formules officielles du salon remplacent les formations provisoires.
update public.services set is_active = false where slug in ('formation-maquillage', 'formation-ongles', 'formation-nouage');
insert into public.services (slug, category, name, description, duration_min, sort, bookable, price_fcfa, price_from) values
 ('formation-3-mois', 'formation', 'Formation 3 mois', 'Maquillage, foulard, faux cils, perruquerie, soins du visage, pédicure et manucure. + 50 000 F d''attestation.', 120, 90, false, 100000, false),
 ('formation-6-mois', 'formation', 'Formation 6 mois', 'Tout le programme de 3 mois, plus l''onglerie. + 50 000 F d''attestation.', 120, 91, false, 150000, false),
 ('formation-1-an', 'formation', 'Formation 1 an', 'Tout le programme de 6 mois, plus sourcils, pose de perruques et chignons événementiels. + 50 000 F d''attestation.', 120, 92, false, 200000, false)
on conflict (slug) do update set name = excluded.name, description = excluded.description, price_fcfa = excluded.price_fcfa, is_active = true;
