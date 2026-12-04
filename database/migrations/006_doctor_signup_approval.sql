-- ============================================================================
-- AlimaCare migration 006: doctor self-registration and admin approval
--
-- The sign-up route (app/api/auth/signup) and the admin approval endpoints
-- (app/api/admin/doctors) use the service-role key to create and activate
-- doctor accounts. Migration 003 granted that key read-only access to doctors
-- and nothing on staff_profiles, so these grants are added explicitly and kept
-- as narrow as the code needs. Idempotent. Run after 003.
-- ============================================================================

begin;

-- Sign-up creates a doctors row; rollback deletes it; approval flips flags.
grant insert, delete on public.doctors to service_role;
grant update (active, accepts_patients) on public.doctors to service_role;

-- Sign-up creates the profile; approval flips `active`; rejection deletes it.
grant select, insert, delete on public.staff_profiles to service_role;
grant update (active) on public.staff_profiles to service_role;

commit;
