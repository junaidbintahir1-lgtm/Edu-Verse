-- EduVerse study squads. Paste ALL of this into the Supabase SQL Editor and press Run. Safe to run again.
create table if not exists public.squads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 30),
  code text not null unique,
  owner_id uuid not null references auth.users(id) on delete cascade,
  weekly_goal integer not null default 1500 check (weekly_goal between 300 and 20000),
  created_at timestamptz not null default now()
);
create table if not exists public.squad_members (
  squad_id uuid not null references public.squads(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (squad_id, user_id),
  unique (user_id)
);
create table if not exists public.squad_join_fails (
  user_id uuid not null references auth.users(id) on delete cascade,
  at timestamptz not null default now()
);
alter table public.squads enable row level security;
alter table public.squad_members enable row level security;
alter table public.squad_join_fails enable row level security;
revoke all on public.squads, public.squad_members, public.squad_join_fails from anon, authenticated;

create or replace function public.eduverse_squad_create(p_name text)
returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare v_name text := left(btrim(regexp_replace(coalesce(p_name,''), '[[:cntrl:]]', ' ', 'g')), 30);
        v_code text; v_id uuid; i integer := 0;
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  if exists (select 1 from public.account_bans b where b.user_id = auth.uid()) then raise exception 'This account is suspended'; end if;
  if char_length(v_name) < 2 then raise exception 'Give your squad a name (2 to 30 characters).'; end if;
  if not public.eduverse_username_ok(v_name) then raise exception 'That squad name is not allowed.'; end if;
  if exists (select 1 from public.squad_members where user_id = auth.uid()) then raise exception 'Leave your current squad first.'; end if;
  if exists (select 1 from public.squads where owner_id = auth.uid() and created_at > now() - interval '10 minutes') then
    raise exception 'Please wait a few minutes before creating another squad.'; end if;
  loop
    v_code := (select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::int, 1), '') from generate_series(1, 6));
    exit when not exists (select 1 from public.squads where code = v_code);
    i := i + 1; if i > 20 then raise exception 'Please try again.'; end if;
  end loop;
  insert into public.squads (name, code, owner_id) values (v_name, v_code, auth.uid()) returning id into v_id;
  insert into public.squad_members (squad_id, user_id) values (v_id, auth.uid());
  return v_code;
end $$;

create or replace function public.eduverse_squad_join(p_code text)
returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare v_id uuid; v_n integer; v_name text;
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  if exists (select 1 from public.account_bans b where b.user_id = auth.uid()) then raise exception 'This account is suspended'; end if;
  if exists (select 1 from public.squad_members where user_id = auth.uid()) then raise exception 'Leave your current squad first.'; end if;
  if (select count(*) from public.squad_join_fails where user_id = auth.uid() and at > now() - interval '1 hour') >= 15 then
    raise exception 'Too many wrong codes. Try again in an hour.'; end if;
  select s.id, s.name into v_id, v_name from public.squads s where s.code = upper(btrim(coalesce(p_code,'')));
  if v_id is null then
    insert into public.squad_join_fails (user_id) values (auth.uid());
    return '';
  end if;
  perform pg_advisory_xact_lock(hashtext(v_id::text));
  select count(*) into v_n from public.squad_members where squad_id = v_id;
  if v_n >= 5 then raise exception 'This squad is full (5 members).'; end if;
  insert into public.squad_members (squad_id, user_id) values (v_id, auth.uid());
  return v_name;
end $$;

create or replace function public.eduverse_squad_leave()
returns void language plpgsql security definer set search_path = public, pg_temp as $$
declare v_sid uuid; v_owner uuid;
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  select m.squad_id, s.owner_id into v_sid, v_owner
    from public.squad_members m join public.squads s on s.id = m.squad_id where m.user_id = auth.uid();
  if v_sid is null then return; end if;
  delete from public.squad_members where user_id = auth.uid();
  if not exists (select 1 from public.squad_members where squad_id = v_sid) then
    delete from public.squads where id = v_sid;
  elsif v_owner = auth.uid() then
    update public.squads set owner_id = (select user_id from public.squad_members where squad_id = v_sid order by joined_at limit 1) where id = v_sid;
  end if;
end $$;

create or replace function public.eduverse_squad_set_goal(p_goal integer)
returns void language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  if p_goal is null or p_goal < 300 or p_goal > 20000 then raise exception 'Choose a goal between 300 and 20,000 XP.'; end if;
  update public.squads set weekly_goal = p_goal where owner_id = auth.uid();
  if not found then raise exception 'Only the squad owner can change the goal.'; end if;
end $$;

create or replace function public.eduverse_my_squad()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp as $$
declare v_id uuid; r jsonb; wk timestamptz := date_trunc('week', now());
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  select squad_id into v_id from public.squad_members where user_id = auth.uid();
  if v_id is null then return null; end if;
  select jsonb_build_object('name', s.name, 'code', s.code, 'weekly_goal', s.weekly_goal, 'is_owner', s.owner_id = auth.uid(), 'week_starts', wk,
    'members', coalesce((select jsonb_agg(jsonb_build_object('name', m.nm, 'xp', m.xp, 'is_me', m.is_me) order by m.xp desc, m.nm)
      from (select coalesce(nullif(split_part(btrim(p.full_name), ' ', 1), ''), 'Student') as nm,
                   coalesce((select sum(x.xp) from public.xp_entries x where x.user_id = sm.user_id and x.awarded_at >= wk), 0)::integer as xp,
                   (sm.user_id = auth.uid()) as is_me
              from public.squad_members sm left join public.profiles p on p.id = sm.user_id
             where sm.squad_id = v_id) m), '[]'::jsonb))
    into r from public.squads s where s.id = v_id;
  return r;
end $$;

create or replace function public.eduverse_squad_top()
returns table (name text, members integer, weekly_xp bigint)
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare wk timestamptz := date_trunc('week', now());
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  return query
    select s.name,
           (select count(*)::integer from public.squad_members m where m.squad_id = s.id),
           coalesce((select sum(x.xp) from public.xp_entries x join public.squad_members m on m.user_id = x.user_id
                      where m.squad_id = s.id and x.awarded_at >= wk), 0)::bigint as wxp
      from public.squads s order by wxp desc, s.name limit 20;
end $$;

revoke execute on function public.eduverse_squad_create(text), public.eduverse_squad_join(text), public.eduverse_squad_leave(),
  public.eduverse_squad_set_goal(integer), public.eduverse_my_squad(), public.eduverse_squad_top() from public, anon;
grant execute on function public.eduverse_squad_create(text), public.eduverse_squad_join(text), public.eduverse_squad_leave(),
  public.eduverse_squad_set_goal(integer), public.eduverse_my_squad(), public.eduverse_squad_top() to authenticated;
