-- STEP 1: make the paid-papers bucket private. Paste ALL of this into the Supabase SQL Editor and press Run.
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
