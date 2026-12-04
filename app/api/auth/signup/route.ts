import { NextResponse } from "next/server";
import { getPrivilegedClient } from "@/lib/supabase-privileged";

// Self-service doctor registration. The account is created INACTIVE: the
// staff_profiles row has active = false, so requireRoles() rejects it until an
// administrator activates it. Nobody can gain access by signing up alone.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const fullName = String(body.fullName ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  const specialty = String(body.specialty ?? "").trim();
  const department = String(body.department ?? "").trim();

  if (
    fullName.length < 1 || fullName.length > 120 ||
    specialty.length < 1 || specialty.length > 120 ||
    department.length < 1 || department.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return NextResponse.json({ error: "Please complete all fields." }, { status: 400 });
  }
  if (password.length < 8 || password.length > 72) {
    return NextResponse.json(
      { error: "Password must be 8 to 72 characters." },
      { status: 400 }
    );
  }

  try {
    const db = getPrivilegedClient();

    const { data: created, error: userError } = await db.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (userError || !created.user) {
      const exists = /already|registered|exists/i.test(userError?.message ?? "");
      return NextResponse.json(
        { error: exists ? "An account with this email already exists." : "Could not create the account." },
        { status: exists ? 409 : 500 }
      );
    }
    const userId = created.user.id;

    const rollback = async () => {
      await db.auth.admin.deleteUser(userId);
    };

    const { data: doctor, error: doctorError } = await db
      .from("doctors")
      .insert({ full_name: fullName, specialty, department, active: false, accepts_patients: false })
      .select("id")
      .single();
    if (doctorError || !doctor) {
      await rollback();
      const dup = doctorError?.code === "23505";
      return NextResponse.json(
        { error: dup ? "A doctor with this name is already registered." : "Could not create the account." },
        { status: dup ? 409 : 500 }
      );
    }

    const { error: profileError } = await db.from("staff_profiles").insert({
      user_id: userId,
      full_name: fullName,
      role: "DOCTOR",
      doctor_id: doctor.id,
      active: false,
    });
    if (profileError) {
      await db.from("doctors").delete().eq("id", doctor.id);
      await rollback();
      return NextResponse.json({ error: "Could not create the account." }, { status: 500 });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Doctor signup failed:", error);
    return NextResponse.json({ error: "Sign-up is unavailable right now." }, { status: 500 });
  }
}
