import { AuthShell } from "@/components/auth/AuthShell";
import { StaffLogin } from "@/components/assessment/StaffLogin";

export default function DoctorLoginPage() {
  return (
    <AuthShell>
      <StaffLogin
        title="AlimaCare Doctor"
        description="Sign in to view your assigned patients and assessments."
        redirectTo="/doctor"
        role="doctor"
      />
    </AuthShell>
  );
}
