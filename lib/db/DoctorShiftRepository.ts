import type { Db } from "./client";

export interface DoctorShift {
  id: string;
  doctorId: string;
  userId: string;
  startedAt: string;
  endedAt: string | null;
}

interface ShiftRow {
  id: string;
  doctor_id: string;
  user_id: string;
  started_at: string;
  ended_at: string | null;
}

const SHIFT_COLUMNS = "id, doctor_id, user_id, started_at, ended_at";

function toShift(row: ShiftRow): DoctorShift {
  return {
    id: row.id,
    doctorId: row.doctor_id,
    userId: row.user_id,
    startedAt: row.started_at,
    endedAt: row.ended_at,
  };
}

/** The shift a doctor is currently clocked in to, if any. */
export async function getOpenShift(
  db: Db,
  doctorId: string
): Promise<DoctorShift | null> {
  const { data, error } = await db
    .from("doctor_shifts")
    .select(SHIFT_COLUMNS)
    .eq("doctor_id", doctorId)
    .is("ended_at", null)
    .order("started_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw new Error(`Could not load doctor shift: ${error.message}`);

  return data ? toShift(data as ShiftRow) : null;
}

/**
 * Opens a shift for a doctor. If a shift is already open this returns it, so
 * repeated clicks and duplicate tabs are harmless.
 */
export async function startShift(
  db: Db,
  doctorId: string,
  userId: string
): Promise<DoctorShift> {
  const existing = await getOpenShift(db, doctorId);

  if (existing) return existing;

  const { data, error } = await db
    .from("doctor_shifts")
    .insert({ doctor_id: doctorId, user_id: userId })
    .select(SHIFT_COLUMNS)
    .single();

  if (error) {
    // Another tab won the race against the partial unique index. Return the
    // shift it created instead of failing the doctor's time-in.
    if (error.code === "23505") {
      const open = await getOpenShift(db, doctorId);

      if (open) return open;
    }

    throw new Error(`Could not start doctor shift: ${error.message}`);
  }

  return toShift(data as ShiftRow);
}

/** Closes the doctor's open shift. Returns null if none was open. */
export async function endShift(
  db: Db,
  doctorId: string,
  userId: string
): Promise<DoctorShift | null> {
  const { data, error } = await db
    .from("doctor_shifts")
    .update({ ended_at: new Date().toISOString() })
    .eq("doctor_id", doctorId)
    .eq("user_id", userId)
    .is("ended_at", null)
    .select(SHIFT_COLUMNS)
    .maybeSingle();

  if (error) throw new Error(`Could not end doctor shift: ${error.message}`);

  return data ? toShift(data as ShiftRow) : null;
}
