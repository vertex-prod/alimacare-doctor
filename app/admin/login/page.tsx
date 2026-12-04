import { AuthShell } from "@/components/auth/AuthShell";
import { StaffLogin } from "@/components/assessment/StaffLogin";

export default function AdminLoginPage() {
  return (
    <AuthShell
      roleLabel="Reception portal"
      panelTitle="Keep the patient queue moving."
      panelDescription="Review AI assessments, assign doctors, and manage the patient flow."
    >
      <StaffLogin
        title="Reception & Admin sign-in"
        description="Review AI assessments and manage the patient queue."
        redirectTo="/admin"
        role="admin"
      />
    </AuthShell>
  );
}
