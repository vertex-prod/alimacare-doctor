"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/Button";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-medical-blue focus:outline-none focus:ring-1 focus:ring-medical-blue disabled:cursor-not-allowed disabled:bg-gray-50";

export function DoctorSignUp() {
  const [form, setForm] = useState({
    fullName: "",
    specialty: "",
    department: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");

    setBusy(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          specialty: form.specialty,
          department: form.department,
          email: form.email,
          password: form.password,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Could not create the account.");
        return;
      }
      setDone(true);
    } catch {
      setError("Sign-up is unavailable right now. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-xl shadow-slate-900/10 sm:p-8">
        <CheckCircle2 className="mx-auto h-10 w-10 text-soft-green" aria-hidden="true" />
        <h2 className="mt-4 text-xl font-semibold text-gray-900">Account created</h2>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          Your account is pending approval. You can sign in once an administrator activates it.
        </p>
        <Link
          href="/doctor/login"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-medical-blue-dark"
        >
          Go to sign in <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const field = (id: keyof typeof form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`su-${id}`} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={`su-${id}`}
        required
        value={form[id]}
        onChange={set(id)}
        disabled={busy}
        className={inputClass}
        {...props}
      />
    </div>
  );

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl shadow-slate-900/10 sm:p-8">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-medical-blue-light text-medical-blue-dark">
          <Stethoscope className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-gray-900">Doctor sign-up</h2>
          <p className="mt-1 text-sm leading-5 text-gray-500">Create your doctor account.</p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        {field("fullName", "Full name", { autoComplete: "name", maxLength: 120, placeholder: "Dr. Juan Dela Cruz" })}
        <div className="grid gap-4 sm:grid-cols-2">
          {field("specialty", "Specialty", { maxLength: 120, placeholder: "Cardiology" })}
          {field("department", "Department", { maxLength: 120, placeholder: "Internal Medicine" })}
        </div>
        {field("email", "Email", { type: "email", autoComplete: "email", placeholder: "you@hospital.com" })}
        <div className="grid gap-4 sm:grid-cols-2">
          {field("password", "Password", { type: "password", autoComplete: "new-password", minLength: 8, maxLength: 72 })}
          {field("confirm", "Confirm password", { type: "password", autoComplete: "new-password", minLength: 8, maxLength: 72 })}
        </div>

        {error && (
          <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-light px-3 py-2.5 text-sm text-red-dark">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <Button type="submit" fullWidth disabled={busy} className="py-2.5">
          {busy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Creating account…
            </>
          ) : (
            <>
              Create account
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/doctor/login" className="font-semibold text-medical-blue-dark hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
