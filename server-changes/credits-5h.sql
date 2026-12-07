-- Free credits now refill 5 hours after first use. Paste ALL of this into the SQL Editor and press Run.
create or replace function public.eduverse_my_credits()
returns table (my_plan text, daily_left integer, daily_size integer, daily_resets_at timestamptz,
               pool_left integer, pool_size integer, pool_resets_at timestamptz,
               topup_left integer, plan_until timestamptz)
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare r public.user_limits%rowtype; v_paid boolean; v_type text; v_fresh boolean;
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  select * into r from public.user_limits where user_id = auth.uid();
  if not found then
    return query select 'free'::text, 20, 20, null::timestamptz, null::integer, null::integer, null::timestamptz, 0, null::timestamptz;
    return;
  end if;
  v_paid := r.plan = 'pro' and (r.pro_until is null or r.pro_until > now());
  v_type := case when r.plan_type in ('monthly','season','annual') then r.plan_type else 'monthly' end;
  v_fresh := now() - r.credits_window_start >= interval '5 hours';
  return query select
    case when v_paid then v_type else 'free' end,
    case when v_fresh then 20 else greatest(0, 20 - r.credits_used) end,
    20,
    case when v_fresh then null else r.credits_window_start + interval '5 hours' end,
    case when not v_paid then null
         when r.pool_size = 0 then case v_type when 'season' then 5000 else 1500 end
         when v_type <> 'season' and (r.pool_resets_at is null or r.pool_resets_at <= now()) then r.pool_size
         else r.pool_credits_left end,
    case when not v_paid then null when r.pool_size = 0 then case v_type when 'season' then 5000 else 1500 end else r.pool_size end,
    case when not v_paid then null when v_type = 'season' then r.pro_until else r.pool_resets_at end,
    case when r.topup_credits_left > 0 and (r.topup_expires_at is null or r.topup_expires_at > now()) then r.topup_credits_left else 0 end,
    case when v_paid then r.pro_until else null end;
end;
$$;
revoke execute on function public.eduverse_my_credits() from public, anon;
grant execute on function public.eduverse_my_credits() to authenticated;
