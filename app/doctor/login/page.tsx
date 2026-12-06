import { AuthShell } from "@/components/auth/AuthShell";
import { StaffLogin } from "@/components/assessment/StaffLogin";

export default function DoctorLoginPage() {
  return (
    <AuthShell>
      <StaffLogin
        title="Doctor sign-in"
        description="View your assigned patients and their preliminary assessments."
        redirectTo="/doctor"
        role="doctor"
      />
    </AuthShell>
  );
}
