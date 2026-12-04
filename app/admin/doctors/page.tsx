import { StaffShell } from "@/components/layout/StaffShell";
import { DoctorApprovals } from "@/components/admin/DoctorApprovals";

export default function AdminDoctorsPage() {
  return (
    <StaffShell>
      <DoctorApprovals />
    </StaffShell>
  );
}
