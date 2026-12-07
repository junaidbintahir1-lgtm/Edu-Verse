# EduVerse backend security hardening

The front-end changes are already in this repository (see "What changed in the site"). Everything below is done by hand in Supabase
(project `yazzyldmohngmotiozlj`). I could not see your live database or the `Knovo` / `smooth-processor` / `eduverse_sync_xp` source,
so each patch is written to work without knowing it, and step 0 gives you read-only queries to check the real state.
Paste the step 0 results (and the source of `smooth-processor`, `Knovo`, `eduverse_sync_xp`, `handle_new_user`) back to me and I will
confirm each item as ✅/⚠️/❌ against the real code.

## What changed in the site (already done)
- `paidBlob()` in `live.js` no longer reads the `paid-papers` bucket with the student's token. Failures are now `auth`, `refused`, `missing` or `network`.
- `eduNotify()` in `views2.js` no longer sends teacher details to formsubmit.co. It calls the new `eduverse_notify_educator` function with only the
  student's login token. The function reads the request from the database itself.

## What you do (in order)
1. Run the step 0 queries and save the results.
2. Run SQL 1 (lock the bucket). Then test that a free account can no longer open a paid paper.
3. Redeploy `smooth-processor` with the checks from section 2 (or paste me yours).
4. Run SQL 3 (atomic credits) and make `Knovo` call it.
5. Run SQL 4 (XP filter) and call it first inside `eduverse_sync_xp`.
6. Run SQL 5 (username), SQL 6 (RLS fixes from the step 0 findings).
7. Deploy `eduverse_notify_educator`, add the `RESEND_API_KEY` secret.
8. Turn on Auth rate limits and CAPTCHA in the dashboard.
9. Run the test script at the end.

---

## 0. Read-only audit queries (run each, nothing changes)

```sql
-- A. Tables without row level security (every row here is a problem)
select schemaname, tablename from pg_tables
 where schemaname = 'public' and not rowsecurity;

-- B. Wide-open policies
select schemaname, tablename, policyname, cmd, roles, qual, with_check
  from pg_policies
 where schemaname in ('public','storage')
   and (qual in ('true') or qual ilike '%auth.role()%authenticated%' or with_check in ('true'));

-- C. Policies on the paid papers bucket
select policyname, cmd, roles, qual, with_check from pg_policies
 where schemaname = 'storage' and tablename = 'objects'
   and (qual ilike '%paid-papers%' or with_check ilike '%paid-papers%');
select id, public from storage.buckets where id = 'paid-papers';   -- public must be false

-- D. Every eduverse_* function: security definer? who may run it?
select p.proname, p.prosecdef as security_definer,
       has_function_privilege('anon', p.oid, 'execute') as anon_can_run,
       has_function_privilege('authenticated', p.oid, 'execute') as signed_in_can_run,
       p.proconfig as settings
  from pg_proc p join pg_namespace n on n.oid = p.pronamespace
 where n.nspname = 'public' and p.proname like 'eduverse\_%'
 order by p.proname;
```

What to look for:
- A: any table listed → `alter table public.<name> enable row level security;` and add a policy.
- B/C: any policy that lets `authenticated` read `paid-papers`, or `using (true)` on credits, plans, bans, teacher requests, XP, paper access.
- D: `anon_can_run = true` on any `eduverse_admin_*` function, or `security_definer = false` on anything that writes. Also `settings` should contain `search_path=public, pg_temp`.

---

## 1. Lock the paid papers bucket (CRITICAL)

```sql
-- The bucket must be private.
update storage.buckets set public = false where id = 'paid-papers';

-- Remove every policy that mentions the bucket. The service role (used only by smooth-processor) bypasses RLS, so it keeps working.
do $$
declare r record;
begin
  for r in select policyname from pg_policies
            where schemaname = 'storage' and tablename = 'objects'
              and (coalesce(qual,'') ilike '%paid-papers%' or coalesce(with_check,'') ilike '%paid-papers%')
  loop
    execute format('drop policy %I on storage.objects', r.policyname);
  end loop;
end $$;

-- Safety net: a restrictive policy so a future permissive policy cannot re-open it for signed-in users.
drop policy if exists "paid-papers: no client access" on storage.objects;
create policy "paid-papers: no client access"
  on storage.objects as restrictive for all to anon, authenticated
  using (bucket_id <> 'paid-papers') with check (bucket_id <> 'paid-papers');
```

Policies that use `bucket_id = 'paid-papers'` without quoting the name are caught by the loop as well. If you also have a broad policy such as
`using (auth.role() = 'authenticated')` on `storage.objects` with no bucket test, the restrictive policy above still blocks this bucket.

---

## 2. What `smooth-processor` must check on every call

Add this at the top of the handler, before any file is fetched. Use the service-role client only after these checks pass.

```ts
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const url = Deno.env.get("SUPABASE_URL")!;
const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const OWNER_EMAILS = (Deno.env.get("OWNER_EMAILS") ?? "").split(",").map(s => s.trim().toLowerCase()).filter(Boolean);

const j = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...cors } });

async function authorize(req: Request, rel: string) {
  // 1. signed in (the token is verified by Supabase, never decoded by hand)
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return { err: j(401, { error: "AUTH_REQUIRED" }) };
  const asUser = createClient(url, anon, { global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data: u, error } = await asUser.auth.getUser(token);
  if (error || !u?.user) return { err: j(401, { error: "AUTH_REQUIRED" }) };

  // 2. path is a plain relative path, nothing else
  if (!/^[A-Za-z0-9._\-\/ ()%]+\.pdf$/i.test(rel) || rel.includes("..") || rel.startsWith("/"))
    return { err: j(400, { error: "BAD_PATH" }) };

  // 3. not banned (runs as the user so auth.uid() inside the RPC is the real caller)
  const st = await asUser.rpc("eduverse_account_state");
  const row = Array.isArray(st.data) ? st.data[0] : st.data;
  if (st.error || row?.banned === true) return { err: j(403, { error: "ACCOUNT_SUSPENDED" }) };

  // 4. owner OR active plan OR a path the owner granted
  const email = (u.user.email ?? "").toLowerCase();
  if (OWNER_EMAILS.includes(email)) return { ok: true };
  const plan = await asUser.rpc("eduverse_my_plan");
  const p = Array.isArray(plan.data) ? plan.data[0] : plan.data;
  const active = p?.my_plan === "pro" && (!p?.my_pro_until || new Date(p.my_pro_until) > new Date());
  if (active) return { ok: true };
  const acc = await asUser.rpc("eduverse_my_paper_access");
  const paths: string[] = (acc.data ?? []).map((x: any) => typeof x === "string" ? x : x?.eduverse_my_paper_access ?? x?.path).filter(Boolean);
  if (paths.some(a => a === rel || (a.endsWith("/") && rel.startsWith(a)))) return { ok: true };
  return { err: j(403, { error: "PLAN_REQUIRED" }) };
}
// In the handler:  const a = await authorize(req, rel); if (a.err) return a.err;
// Only then:        createClient(url, service).storage.from("paid-papers").download(rel)
// If the file is not found return j(404, { error: "NOT_FOUND" }); on any other error return j(502, { error: "UPSTREAM" }). Never fall back to the user's token.
```

Set the secret `OWNER_EMAILS` (comma separated) in Supabase → Edge Functions → Secrets. The plan, ban and access answers come from the database, so the
`ev_plan` / `ev_paper_access` / `ev_educator` values in the browser are only a display cache and decide nothing here.

---

## 3. Atomic credits for Knovo (CRITICAL)

Uses the `user_limits` columns from `server-changes/knovo-credits.md`. Call it from the `Knovo` function with the **user's** token (so `auth.uid()` is the caller) before running the model,
and call `eduverse_refund_credits` if the model fails. The row is locked with `for update`, so two parallel requests cannot both spend the last credit.

```sql
create or replace function public.eduverse_spend_credits(p_cost integer)
returns table (ok boolean, code text, ms_left bigint)
language plpgsql security definer set search_path = public, pg_temp as $$
declare r public.user_limits%rowtype; v_paid boolean; v_left integer; v_take integer; v_reset timestamptz;
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  if p_cost is null or p_cost < 1 or p_cost > 10 then raise exception 'Bad cost'; end if;
  if exists (select 1 from public.eduverse_bans b where b.user_id = auth.uid()) then
    return query select false, 'ACCOUNT_SUSPENDED'::text, 0::bigint; return;     -- adjust table name if yours differs
  end if;

  insert into public.user_limits (user_id) values (auth.uid()) on conflict (user_id) do nothing;
  select * into r from public.user_limits where user_id = auth.uid() for update;   -- row lock

  v_paid := r.plan = 'pro' and (r.pro_until is null or r.pro_until > now());

  if v_paid then
    if r.plan_type <> 'season' and r.pool_resets_at is not null and r.pool_resets_at <= now() then
      r.pool_credits_left := r.pool_size; r.pool_resets_at := now() + interval '1 month';
    end if;
    v_take := least(r.pool_credits_left, p_cost);
    r.pool_credits_left := r.pool_credits_left - v_take;
    if v_take < p_cost then
      if r.topup_credits_left >= p_cost - v_take and (r.topup_expires_at is null or r.topup_expires_at > now()) then
        r.topup_credits_left := r.topup_credits_left - (p_cost - v_take); v_take := p_cost;
      end if;
    end if;
    if v_take < p_cost then
      return query select false, 'LIMIT_REACHED'::text, 0::bigint; return;
    end if;
  else
    if now() - r.credits_window_start >= interval '24 hours' then
      r.credits_used := 0; r.credits_window_start := now();
    end if;
    v_left := 20 - r.credits_used;
    if v_left >= p_cost then
      r.credits_used := r.credits_used + p_cost;
    elsif r.topup_credits_left >= p_cost and (r.topup_expires_at is null or r.topup_expires_at > now()) then
      r.topup_credits_left := r.topup_credits_left - p_cost;
    else
      v_reset := r.credits_window_start + interval '24 hours';
      return query select false, 'LIMIT_REACHED'::text, greatest(0, (extract(epoch from (v_reset - now())) * 1000)::bigint); return;
    end if;
  end if;

  update public.user_limits set credits_used = r.credits_used, credits_window_start = r.credits_window_start,
         pool_credits_left = r.pool_credits_left, pool_resets_at = r.pool_resets_at, topup_credits_left = r.topup_credits_left
   where user_id = auth.uid();
  return query select true, 'OK'::text, 0::bigint;
end $$;

create or replace function public.eduverse_refund_credits(p_cost integer)
returns void language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  update public.user_limits
     set credits_used = greatest(0, credits_used - least(p_cost, 10))
   where user_id = auth.uid() and plan <> 'pro';
end $$;

revoke execute on function public.eduverse_spend_credits(integer), public.eduverse_refund_credits(integer) from public, anon;
grant execute on function public.eduverse_spend_credits(integer), public.eduverse_refund_credits(integer) to authenticated;

-- Clients must never write these tables directly:
revoke insert, update, delete on public.user_limits from anon, authenticated;
```

In the `Knovo` function, on every request, with the user's token:

```ts
const { data } = await asUser.rpc("eduverse_spend_credits", { p_cost: cost });
const r = Array.isArray(data) ? data[0] : data;
if (!r?.ok) return r?.code === "LIMIT_REACHED"
  ? j(429, { error: "LIMIT_REACHED", msLeft: Number(r.ms_left) })
  : j(403, { error: r?.code === "ACCOUNT_SUSPENDED" ? "ACCOUNT_SUSPENDED" : "PLAN_REQUIRED" });
// ...call the model; if it fails: await asUser.rpc("eduverse_refund_credits", { p_cost: cost });
```

Features that need Pro (topical papers, live lesson) must check `eduverse_my_plan` the same way as in section 2. Change `eduverse_bans` to your real ban table name.
The cost must come from a server-side price list, not from the request body.

---

## 4. XP forgery (CRITICAL)

I do not have your `eduverse_sync_xp`, so this patch is a filter you call as the first line of it. It rejects replays, future or old dates, unknown actions, and caps XP
per action and per day. Paste your function and I will merge it into one.

```sql
create table if not exists public.xp_event_log (
  user_id uuid not null references auth.users(id) on delete cascade,
  event_key text not null,
  action text not null,
  xp integer not null,
  occurred_at timestamptz not null,
  created_at timestamptz not null default now(),
  unique (user_id, event_key)
);
alter table public.xp_event_log enable row level security;       -- no policies: only security definer functions touch it

create or replace function public.eduverse_xp_filter(events jsonb)
returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare
  e jsonb; v_action text; v_key text; v_at timestamptz; v_xp integer;
  v_today integer; v_accept jsonb := '[]'::jsonb; v_n integer := 0;
  v_day_cap constant integer := 600;      -- XP per user per day
  v_batch_cap constant integer := 300;    -- events per call
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  select coalesce(sum(xp), 0) into v_today from public.xp_event_log
   where user_id = auth.uid() and created_at > now() - interval '24 hours';

  for e in select * from jsonb_array_elements(coalesce(events, '[]'::jsonb)) loop
    v_n := v_n + 1; exit when v_n > v_batch_cap;
    v_action := e->>'action'; v_key := left(coalesce(e->>'event_key', ''), 80);
    begin v_at := (e->>'occurred_at')::timestamptz; exception when others then continue; end;
    -- XP per action: edit this list to match what the site really awards
    v_xp := case v_action
              when 'topic'  then 20
              when 'answer' then case when (e->>'correct')::boolean then 10 else 2 end
              when 'mock'   then 40
              when 'focus'  then 15
              when 'card'   then 3
              else 0 end;
    continue when v_xp = 0 or v_key = '';
    continue when v_at > now() + interval '5 minutes' or v_at < now() - interval '45 days';
    continue when v_today + v_xp > v_day_cap;
    insert into public.xp_event_log (user_id, event_key, action, xp, occurred_at)
      values (auth.uid(), v_key, v_action, v_xp, v_at)
      on conflict (user_id, event_key) do nothing;
    if found then
      v_today := v_today + v_xp;
      v_accept := v_accept || jsonb_build_array(e);
    end if;
  end loop;
  return v_accept;
end $$;
revoke execute on function public.eduverse_xp_filter(jsonb) from public, anon, authenticated;   -- only called from inside eduverse_sync_xp
```

Then, as the first statement in the body of `eduverse_sync_xp`: `events := public.eduverse_xp_filter(events);` and let the rest of the function process only what is returned.
If the existing function inserts events with its own unique key already, keep it too. The action names in the `case` must match what `live.js` sends: check them with
`grep -n "action:" live.js` (the XP ledger builder) and edit the list. Note: the 45-day window also stops brand-new accounts from importing very old history, which is the intended behavior.

---

## 5. Username policy (trigger)

Replace the word list with the same one used in `live.js` (search for the banned words array in that file).

```sql
create or replace function public.eduverse_username_ok(p text)
returns boolean language plpgsql immutable as $$
declare n text; w text;
  words text[] := array['admin','owner','moderator','support','eduverse','knovo','staff'];   -- paste the real list from live.js
begin
  n := lower(coalesce(p, ''));
  n := translate(n, '01345789@$!|', 'oieastbgasil');
  n := regexp_replace(n, '[^a-z]', '', 'g');
  foreach w in array words loop
    if position(w in n) > 0 then return false; end if;
  end loop;
  return true;
end $$;

-- Add this near the top of handle_new_user (or a before insert/update trigger on profiles), using the same column you read the name from:
--   if not public.eduverse_username_ok(new_name) then raise exception 'That username is not allowed'; end if;
```

---

## 6. RLS fixes

Use the step 0 results. The usual pattern for every sensitive table (credits, plans, bans, teacher requests, XP, paper access):

```sql
alter table public.<table> enable row level security;
drop policy if exists "<bad policy name>" on public.<table>;
create policy "own rows read" on public.<table> for select to authenticated using (user_id = auth.uid());
-- no insert/update/delete policy: writes happen only through security definer functions
revoke insert, update, delete on public.<table> from anon, authenticated;
```

Each `eduverse_admin_*` function must start with an explicit role check and must not be executable by `anon`:

```sql
-- first lines of every eduverse_admin_* function:
--   if not public.eduverse_is_admin() then raise exception 'Not allowed'; end if;
-- partner functions (eduverse_partner_set_workshop / clear_workshop):
--   if not exists (select 1 from <partner table> where user_id = auth.uid() and subject_ref = p_subject) then raise exception 'Not allowed'; end if;
revoke execute on function public.<name>(<args>) from public, anon;
grant  execute on function public.<name>(<args>) to authenticated;
```

Send me the step 0 D result and the source of the `eduverse_admin_*`, `eduverse_partner_*`, `eduverse_spin`, `eduverse_claim_season_reward`, `eduverse_log_usage` and `eduverse_contact_note` functions
so I can mark each ✅/⚠️/❌ and write the exact fixes instead of the pattern.

---

## 7. `eduverse_notify_educator` (replaces formsubmit.co)

Create a function named `eduverse_notify_educator`, add secrets `RESEND_API_KEY` and `NOTIFY_TO` (your email). The browser sends no details: the function reads the signed-in
student's own request from the database. Adjust the table and column names to your teacher request table.

```ts
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, apikey, content-type" };
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const url = Deno.env.get("SUPABASE_URL")!;
  const asUser = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data: u } = await asUser.auth.getUser(token);
  if (!u?.user) return new Response("{}", { status: 401, headers: cors });
  const db = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: t } = await db.from("teacher_requests").select("*").eq("user_id", u.user.id).order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (!t) return new Response("{}", { status: 404, headers: cors });
  // one email per request
  if (t.owner_notified) return new Response("{}", { status: 200, headers: cors });
  const esc = (s: unknown) => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
  const html = `<h3>New educator request</h3><p><b>${esc(u.user.email)}</b></p><p>School: ${esc(t.school)}<br>City: ${esc(t.city)}<br>Subjects: ${esc(t.subjects)}<br>School email: ${esc(t.school_email)}<br>Contact: ${esc(t.contact_name)} · ${esc(t.contact)}</p><p>Open your owner site → Educator requests → Approve or Reject.</p>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "content-type": "application/json" },
    body: JSON.stringify({ from: "EduVerse <onboarding@resend.dev>", to: [Deno.env.get("NOTIFY_TO")], subject: "New educator request", html }),
  });
  if (r.ok) await db.from("teacher_requests").update({ owner_notified: true }).eq("id", t.id);
  return new Response("{}", { status: r.ok ? 200 : 502, headers: cors });
});
```

If your table has no `owner_notified` column: `alter table public.teacher_requests add column if not exists owner_notified boolean not null default false;`
Replace the table and column names (`teacher_requests`, `school_email`, ...) with the real ones.

---

## 8. Dashboard settings (you do these)

Supabase → Authentication:
- Rate Limits: lower sign-ups and sign-ins per hour per IP, and email sends per hour.
- Attack Protection: turn on CAPTCHA (Cloudflare Turnstile or hCaptcha). The sign-in page then needs the captcha token passed in the sign-up/recover calls, so tell me when it is on and I will add it to `signin.html` and `live.js`.
- Email: turn on "Confirm email" and set a minimum password length.

---

## 9. Test script (use a fresh free account)

1. **Paid paper refused.** Sign in with the new free account, open any paid paper: it must show "Pro required". Then in DevTools console run:
   `fetch('https://yazzyldmohngmotiozlj.supabase.co/storage/v1/object/authenticated/paid-papers/<any real file path>',{headers:{apikey:'<publishable key>',Authorization:'Bearer '+(await EVLive.getSession()).access_token}}).then(r=>r.status)`
   Expected: 400/404/403, never 200.
2. **Fake plan.** Console: `localStorage.ev_plan=JSON.stringify({plan:'pro',email:EVLive.user().email})`, reload, open a paid paper: still refused. Ask Knovo 21 messages: the 21st is refused with 429 and a wait time.
3. **Parallel spend.** Console: `await Promise.all(Array.from({length:30},()=>EVLive.rpc('eduverse_spend_credits',{p_cost:1})))` (grant yourself execute for the test, or call Knovo 30 times at once): at most 20 succeed in total.
4. **Fake XP.** Console: `EVLive.rpc('eduverse_sync_xp',{events:[{action:'mock',event_key:'x1',correct:true,occurred_at:'2099-01-01T00:00:00Z'},{action:'topic',event_key:'x2',correct:true,occurred_at:new Date().toISOString()},{action:'topic',event_key:'x2',correct:true,occurred_at:new Date().toISOString()}]})`
   Expected: the 2099 event is dropped, `x2` counts once; sending 100 different keys stops at the daily cap.
5. **Username.** Sign up with `4dm1n` or `0wner`: rejected by the server.
6. **Admin RPC.** As the free account: `EVLive.rpc('eduverse_admin_gift_pro',{p_email:'a@b.c',p_days:30})` must fail with "Not allowed".
7. **Teacher form.** Submit an educator request; check your inbox for one email and that the browser Network tab shows no request to formsubmit.co.
