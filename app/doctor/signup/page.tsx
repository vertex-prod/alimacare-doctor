import { AuthShell } from "@/components/auth/AuthShell";
import { DoctorSignUp } from "@/components/auth/DoctorSignUp";

export default function DoctorSignUpPage() {
  return (
    <AuthShell
      roleLabel="Doctor portal"
      panelTitle="Join AlimaCare as a doctor."
      panelDescription="Create your account. An administrator will review and activate it before you can sign in."
    >
      <DoctorSignUp />
    </AuthShell>
  );
}
