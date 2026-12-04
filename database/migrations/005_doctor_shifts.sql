-- ============================================================================
-- AlimaCare migration 005: doctor shift time-in / time-out log
--
-- Additive and idempotent. Run AFTER schema.sql, 001, 002, 003 and 004.
--
-- A doctor starts a shift when they come on duty and ends it when they leave.
-- Queue work is only allowed while a shift is open. The appointments
-- themselves stay in the existing queue tables; this is a separate audit log
-- so a doctor can be held accountable for the time they were working.
-- ============================================================================

begin;

create table if not exists public.doctor_shifts (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references public.doctors (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  created_at timestamptz not null default now(),
  constraint doctor_shifts_end_after_start
    check (ended_at is null or ended_at >= started_at)
);

-- A doctor can have at most one open shift at a time. The partial index makes
-- the database enforce that even if two tabs click "time in" together.
create unique index if not exists doctor_shifts_one_open_idx
  on public.doctor_shifts (doctor_id)
  where ended_at is null;

create index if not exists doctor_shifts_doctor_started_idx
  on public.doctor_shifts (doctor_id, started_at desc);

alter table public.doctor_shifts enable row level security;

revoke all on table public.doctor_shifts from anon, authenticated;
grant select, insert on table public.doctor_shifts to authenticated;
grant update (ended_at) on table public.doctor_shifts to authenticated;

-- Desk staff may audit every shift; a doctor may read only their own.
drop policy if exists doctor_shifts_select_staff on public.doctor_shifts;
create policy doctor_shifts_select_staff on public.doctor_shifts
  for select to authenticated
  using (
    public.is_desk_staff()
    or (
      public.staff_role() = 'DOCTOR'
      and doctor_id = public.my_doctor_id()
    )
  );

-- A doctor times in only for themselves, and cannot insert a closed shift.
drop policy if exists doctor_shifts_insert_own on public.doctor_shifts;
create policy doctor_shifts_insert_own on public.doctor_shifts
  for insert to authenticated
  with check (
    public.staff_role() = 'DOCTOR'
    and user_id = auth.uid()
    and doctor_id = public.my_doctor_id()
    and ended_at is null
  );

-- Only the doctor can close their own open shift. The row identity and
-- ownership cannot be changed by the update.
drop policy if exists doctor_shifts_update_own on public.doctor_shifts;
create policy doctor_shifts_update_own on public.doctor_shifts
  for update to authenticated
  using (
    public.staff_role() = 'DOCTOR'
    and user_id = auth.uid()
    and doctor_id = public.my_doctor_id()
    and ended_at is null
  )
  with check (
    public.staff_role() = 'DOCTOR'
    and user_id = auth.uid()
    and doctor_id = public.my_doctor_id()
  );

comment on table public.doctor_shifts
  is 'Doctor time-in / time-out shifts. One open shift per doctor.';

commit;
