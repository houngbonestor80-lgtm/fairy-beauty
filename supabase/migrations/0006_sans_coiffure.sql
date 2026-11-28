-- Le salon ne fait pas de coiffure : la catégorie devient « perruque », la mise en plis est retirée.
update public.services set category = 'perruque' where slug in ('pose-perruque', 'chignon-mariee');
update public.services set is_active = false where slug = 'coiffure-mise-en-plis';
