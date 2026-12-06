import { NextResponse } from "next/server";

import { jsonError } from "@/lib/ai/route-helpers";
import { requireRoles } from "@/lib/api-auth";
import { listDoctorAppointments } from "@/lib/db/AppointmentRepository";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  const auth = await requireRoles(["DOCTOR"]);
  if (!auth.ok) return auth.response;

  const doctorId = auth.staff.doctorId;

  if (!doctorId) {
    return jsonError("No doctor profile is linked to this account.", 403);
  }

  try {
    const appointments = await listDoctorAppointments(auth.staff.db, doctorId);

    return NextResponse.json({ appointments }, { headers: NO_STORE });
  } catch (error) {
    console.error("Doctor appointment lookup failed:", error);
    return jsonError("Could not load your scheduled appointments.", 500);
  }
}
