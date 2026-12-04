"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";

interface PendingDoctor {
  userId: string;
  fullName: string;
  email: string | null;
  specialty: string | null;
  department: string | null;
  requestedAt: string;
}

export function DoctorApprovals() {
  const [pending, setPending] = useState<PendingDoctor[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/doctors", { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Could not load pending doctors.");
      setPending(data.pending);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load pending doctors.");
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(() => void load(), 0);
    return () => clearTimeout(first);
  }, [load]);

  async function decide(doctor: PendingDoctor, action: "approve" | "reject") {
    if (action === "reject" && !window.confirm(`Reject and delete the account for ${doctor.fullName}?`)) {
      return;
    }
    setBusyId(doctor.userId);
    try {
      const res = await fetch(`/api/admin/doctors/${doctor.userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Could not update the account.");
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not update the account.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <Card className="p-5">
        <CardHeader
          title="Doctor approvals"
          description="New doctor sign-ups stay inactive until you approve them."
          action={<Button variant="secondary" size="sm" onClick={() => void load()}>Refresh</Button>}
        />
        {error && (
          <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}
        <CardBody className="mt-4">
          {pending === null && !error ? (
            <p className="text-sm text-gray-500">Loading…</p>
          ) : pending && pending.length === 0 ? (
            <EmptyState title="No pending doctors" description="New sign-ups will appear here." />
          ) : (
            <ul className="divide-y divide-gray-100">
              {pending?.map((d) => (
                <li key={d.userId} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{d.fullName}</p>
                    <p className="text-sm text-gray-500">
                      {[d.specialty, d.department].filter(Boolean).join(" · ")}
                      {d.email ? ` · ${d.email}` : ""}
                    </p>
                    <p className="text-xs text-gray-400">
                      Requested {new Date(d.requestedAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="danger" size="sm" disabled={busyId === d.userId} onClick={() => void decide(d, "reject")}>
                      Reject
                    </Button>
                    <Button variant="success" size="sm" disabled={busyId === d.userId} onClick={() => void decide(d, "approve")}>
                      Approve
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
