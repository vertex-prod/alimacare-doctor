import type { PaymentType, PriorityLane } from "../types";
import type { Db } from "./client";

export type AppointmentBookingStatus =
  | "BOOKED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

export interface DoctorAppointment {
  id: string;
  reference: string;
  full_name: string;
  age: number;
  sex: string;
  contact_number: string;
  reason: string;
  scheduled_date: string;
  scheduled_time: string;
  status: AppointmentBookingStatus;
  priority_lane: PriorityLane;
  payment_type: PaymentType;
  allergies: string | null;
  notes: string | null;
}

function todayManila(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${get("year")}-${get("month")}-${get("day")}`;
}

function addDays(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);
  const value = new Date(Date.UTC(year, month - 1, day + days));

  return value.toISOString().slice(0, 10);
}

/** Upcoming booked/confirmed appointments for the signed-in doctor. */
export async function listDoctorAppointments(
  db: Db,
  doctorId: string,
  days = 14
): Promise<DoctorAppointment[]> {
  const today = todayManila();
  const { data, error } = await db
    .from("appointments")
    .select(
      "id, reference, full_name, age, sex, contact_number, reason, scheduled_date, scheduled_time, status, priority_lane, payment_type, allergies, notes"
    )
    .eq("doctor_id", doctorId)
    .gte("scheduled_date", today)
    .lte("scheduled_date", addDays(today, days))
    .in("status", ["BOOKED", "CONFIRMED"])
    .order("scheduled_date", { ascending: true })
    .order("scheduled_time", { ascending: true })
    .limit(100);

  if (error) throw new Error(error.message);

  return (data ?? []) as DoctorAppointment[];
}
