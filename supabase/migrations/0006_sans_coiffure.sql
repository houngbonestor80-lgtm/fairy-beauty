-- Le salon ne fait pas de coiffure : seule la pose de perruque reste.
update public.services set category = 'perruque' where slug = 'pose-perruque';
update public.services set is_active = false where slug in ('coiffure-mise-en-plis', 'chignon-mariee');
