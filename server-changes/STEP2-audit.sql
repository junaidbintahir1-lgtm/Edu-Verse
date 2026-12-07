-- STEP 2: read-only checks. Run these ONE AT A TIME (select one block, Run) and send me each result.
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
