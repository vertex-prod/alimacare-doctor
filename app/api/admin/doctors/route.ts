import { NextResponse } from "next/server";
import { requireRoles } from "@/lib/api-auth";
import { jsonError } from "@/lib/ai/route-helpers";
import { getPrivilegedClient } from "@/lib/supabase-privileged";

/** Doctor accounts waiting for approval (staff_profiles.active = false). */
export async function GET() {
  const auth = await requireRoles(["ADMIN"]);
  if (!auth.ok) return auth.response;

  try {
    // Read under the admin's own session so RLS still applies.
    const { data: profiles, error } = await auth.staff.db
      .from("staff_profiles")
      .select("user_id, full_name, doctor_id, created_at")
      .eq("role", "DOCTOR")
      .eq("active", false)
      .order("created_at", { ascending: true });
    if (error) throw error;

    const doctorIds = (profiles ?? []).map((p) => p.doctor_id).filter(Boolean);
    const { data: doctors, error: doctorsError } = doctorIds.length
      ? await auth.staff.db
          .from("doctors")
          .select("id, specialty, department")
          .in("id", doctorIds)
      : { data: [], error: null };
    if (doctorsError) throw doctorsError;

    const byId = new Map((doctors ?? []).map((d) => [d.id, d]));
    const admin = getPrivilegedClient();

    const pending = await Promise.all(
      (profiles ?? []).map(async (p) => {
        const doctor = p.doctor_id ? byId.get(p.doctor_id) : undefined;
        const { data: user } = await admin.auth.admin.getUserById(p.user_id);
        return {
          userId: p.user_id,
          fullName: p.full_name,
          email: user?.user?.email ?? null,
          specialty: doctor?.specialty ?? null,
          department: doctor?.department ?? null,
          requestedAt: p.created_at,
        };
      })
    );

    return NextResponse.json({ pending }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Pending doctors lookup failed:", error);
    return jsonError("Could not load pending doctors.", 500);
  }
}
