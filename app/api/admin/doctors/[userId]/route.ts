import { NextResponse } from "next/server";
import { requireRoles } from "@/lib/api-auth";
import { jsonError } from "@/lib/ai/route-helpers";
import { isUuid } from "@/lib/ai/uuid";
import { getPrivilegedClient } from "@/lib/supabase-privileged";

/**
 * Approve or reject a pending doctor sign-up. Admin only. The caller's role is
 * verified first; the service-role client is then used for the writes because
 * staff_profiles is read-only to signed-in users. Every write is restricted to
 * rows that are still pending, so this can never touch an active account.
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const auth = await requireRoles(["ADMIN"]);
  if (!auth.ok) return auth.response;

  const { userId } = await params;
  if (!isUuid(userId)) return jsonError("Invalid account id.", 400);

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const action = String(body.action ?? "");
  if (action !== "approve" && action !== "reject") {
    return jsonError("Action must be approve or reject.", 400);
  }

  try {
    const db = getPrivilegedClient();

    const { data: profile, error } = await db
      .from("staff_profiles")
      .select("doctor_id")
      .eq("user_id", userId)
      .eq("role", "DOCTOR")
      .eq("active", false)
      .maybeSingle();
    if (error) throw error;
    if (!profile) return jsonError("No pending doctor account found.", 404);

    if (action === "approve") {
      if (profile.doctor_id) {
        const { error: doctorError } = await db
          .from("doctors")
          .update({ active: true, accepts_patients: true })
          .eq("id", profile.doctor_id);
        if (doctorError) throw doctorError;
      }
      const { error: profileError } = await db
        .from("staff_profiles")
        .update({ active: true })
        .eq("user_id", userId)
        .eq("active", false);
      if (profileError) throw profileError;
    } else {
      // Deleting the auth user cascades to staff_profiles.
      const { error: deleteError } = await db.auth.admin.deleteUser(userId);
      if (deleteError) throw deleteError;
      if (profile.doctor_id) {
        await db.from("doctors").delete().eq("id", profile.doctor_id).eq("active", false);
      }
    }

    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error(`Doctor ${action} failed:`, error);
    return jsonError("Could not update the doctor account.", 500);
  }
}
