-- Remembers when the owner was last emailed about a teacher request, so one application sends one email.
alter table public.teacher_requests add column if not exists notified_at timestamptz;
