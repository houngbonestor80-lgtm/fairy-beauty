-- Une seule règle de lecture par table ; l'admin garde l'écriture via des règles séparées
drop policy "admin gère prestations" on public.services;
create policy "admin ajoute prestations" on public.services for insert with check (public.is_admin());
create policy "admin modifie prestations" on public.services for update using (public.is_admin()) with check (public.is_admin());
create policy "admin supprime prestations" on public.services for delete using (public.is_admin());

drop policy "admin gère horaires" on public.opening_hours;
create policy "admin ajoute horaires" on public.opening_hours for insert with check (public.is_admin());
create policy "admin modifie horaires" on public.opening_hours for update using (public.is_admin()) with check (public.is_admin());

drop policy "admin gère fermetures" on public.closures;
create policy "admin ajoute fermetures" on public.closures for insert with check (public.is_admin());
create policy "admin modifie fermetures" on public.closures for update using (public.is_admin()) with check (public.is_admin());
create policy "admin supprime fermetures" on public.closures for delete using (public.is_admin());
