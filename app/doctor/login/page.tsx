import { AuthShell } from "@/components/auth/AuthShell";
import { StaffLogin } from "@/components/assessment/StaffLogin";

export default function DoctorLoginPage() {
  return (
    <AuthShell
      roleLabel="Doctor portal"
      panelTitle="Clinical access for your assigned patients."
      panelDescription="Review preliminary assessments, accept or decline assignments, and manage your shift."
    >
      <StaffLogin
        title="Doctor sign-in"
        description="View your assigned patients and their preliminary assessments."
        redirectTo="/doctor"
        role="doctor"
      />
    </AuthShell>
  );
}
