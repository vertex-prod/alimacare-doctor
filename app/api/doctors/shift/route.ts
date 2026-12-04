import { NextResponse } from "next/server";
import { requireRoles } from "@/lib/api-auth";
import { jsonError } from "@/lib/ai/route-helpers";
import { readJsonBody } from "@/lib/errors";
import type { Db } from "@/lib/db/client";
import { setDoctorStatus } from "@/lib/db/DoctorRepository";
import {
  endShift,
  getOpenShift,
  startShift,
} from "@/lib/db/DoctorShiftRepository";

const NO_STORE = { "Cache-Control": "no-store" };

/** Secondary availability update: the shift log is the source of truth. */
async function syncAvailability(
  db: Db,
  doctorId: string,
  status: "AVAILABLE" | "OFF_DUTY"
): Promise<void> {
  try {
    await setDoctorStatus(db, doctorId, status);
  } catch (error) {
    console.error("Could not sync doctor availability:", error);
  }
}

/** The signed-in doctor's current open shift. */
export async function GET() {
  const auth = await requireRoles(["DOCTOR"]);
  if (!auth.ok) return auth.response;

  const doctorId = auth.staff.doctorId;
  if (!doctorId) {
    return jsonError("No doctor profile is linked to this account.", 403);
  }

  try {
    const shift = await getOpenShift(auth.staff.db, doctorId);

    return NextResponse.json({ shift }, { headers: NO_STORE });
  } catch (error) {
    console.error("Doctor shift lookup failed:", error);
    return jsonError("Could not load your shift.", 500);
  }
}

/** Start or end a shift: { action: "start" | "end" }. */
export async function POST(request: Request) {
  const auth = await requireRoles(["DOCTOR"]);
  if (!auth.ok) return auth.response;

  const doctorId = auth.staff.doctorId;
  if (!doctorId) {
    return jsonError("No doctor profile is linked to this account.", 403);
  }

  const body = (await readJsonBody(request)) as Record<string, unknown>;
  const action = String(body.action ?? "");

  if (action !== "start" && action !== "end") {
    return jsonError("Action must be 'start' or 'end'.", 400);
  }

  try {
    if (action === "start") {
      const shift = await startShift(
        auth.staff.db,
        doctorId,
        auth.staff.userId
      );

      await syncAvailability(auth.staff.db, doctorId, "AVAILABLE");

      return NextResponse.json({ shift }, { headers: NO_STORE });
    }

    const shift = await endShift(auth.staff.db, doctorId, auth.staff.userId);

    await syncAvailability(auth.staff.db, doctorId, "OFF_DUTY");

    return NextResponse.json({ shift }, { headers: NO_STORE });
  } catch (error) {
    console.error("Doctor shift update failed:", error);
    return jsonError("Could not update your shift.", 500);
  }
}
