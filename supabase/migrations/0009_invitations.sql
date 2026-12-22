-- Invitations : un admin crée un lien, la personne choisit son mot de passe et devient admin.

create table public.invitations (
  token text primary key default encode(extensions.gen_random_bytes(18), 'hex'),
  email text not null,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  used_at timestamptz
);
alter table public.invitations enable row level security;
create policy "admin lit invitations" on public.invitations for select using (public.is_admin());
create policy "admin crée invitations" on public.invitations for insert with check (public.is_admin());
create policy "admin supprime invitations" on public.invitations for delete using (public.is_admin());

-- Ce qu'affiche la page d'invitation (sans être connecté)
create function public.invitation_info(p_token text)
returns table (email text, valid boolean, has_account boolean)
language sql stable security definer set search_path = public, auth as $$
  select i.email,
         (i.used_at is null and i.expires_at > now()),
         exists (select 1 from auth.users u where lower(u.email) = lower(i.email))
  from public.invitations i where i.token = p_token;
$$;

-- Accepter : crée le compte (ou reprend le compte existant) et donne l'accès admin
create function public.accept_invitation(p_token text, p_password text)
returns text
language plpgsql security definer set search_path = public, extensions, auth as $$
declare
  inv public.invitations;
  uid uuid;
  mail text;
begin
  select * into inv from public.invitations where token = p_token for update;
  if not found or inv.used_at is not null or inv.expires_at < now() then
    raise exception 'invitation_invalide';
  end if;
  mail := lower(trim(inv.email));
  select id into uid from auth.users where lower(email) = mail;
  if uid is null then
    if p_password is null or length(p_password) < 8 then
      raise exception 'mot_de_passe_court';
    end if;
    uid := gen_random_uuid();
    insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, recovery_token, email_change_token_new, email_change)
    values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', mail,
      crypt(p_password, gen_salt('bf')), now(),
      '{"provider":"email","providers":["email"]}'::jsonb, '{}'::jsonb, now(), now(), '', '', '', '');
    insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
    values (gen_random_uuid(), uid, uid::text,
      jsonb_build_object('sub', uid::text, 'email', mail, 'email_verified', true), 'email', now(), now(), now());
  end if;
  insert into public.admins (user_id) values (uid) on conflict do nothing;
  update public.invitations set used_at = now() where token = p_token;
  return mail;
end $$;

-- Liste des personnes qui ont accès (pour les admins)
create function public.list_admins()
returns table (user_id uuid, email text, since timestamptz, last_sign_in_at timestamptz)
language sql stable security definer set search_path = public, auth as $$
  select a.user_id, u.email::text, a.created_at, u.last_sign_in_at
  from public.admins a join auth.users u on u.id = a.user_id
  where public.is_admin()
  order by a.created_at;
$$;

-- Retirer l'accès (jamais le sien)
create function public.revoke_admin(p_user uuid)
returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'interdit'; end if;
  if p_user = auth.uid() then raise exception 'pas_soi_meme'; end if;
  delete from public.admins where user_id = p_user;
end $$;

revoke all on function public.invitation_info(text) from public;
revoke all on function public.accept_invitation(text, text) from public;
revoke all on function public.list_admins() from public;
revoke all on function public.revoke_admin(uuid) from public;
grant execute on function public.invitation_info(text) to anon, authenticated;
grant execute on function public.accept_invitation(text, text) to anon, authenticated;
grant execute on function public.list_admins() to authenticated;
grant execute on function public.revoke_admin(uuid) to authenticated;
