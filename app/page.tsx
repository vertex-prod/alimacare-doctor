import Link from "next/link";
import { ArrowRight, ShieldCheck, Stethoscope, UserPlus } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f3f7fc]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-medical-blue/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-soft-green/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid flex-1 items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <section className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-medical-blue-dark via-medical-blue to-[#3b82f6] p-8 text-white shadow-xl shadow-medical-blue/20 sm:p-10">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
            <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-white/5" />

            <div className="relative flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur">
                <Stethoscope className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-lg font-bold tracking-tight">AlimaCare</p>
                <p className="text-xs text-white/75">Hospital Patient Flow</p>
              </div>
            </div>

            <div className="relative my-12">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85 ring-1 ring-white/15">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Secure access
              </p>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Doctor portal
              </h1>
              <p className="mt-4 max-w-md text-base leading-7 text-white/80">
                Review assigned patients, read preliminary assessments, and manage your shift.
              </p>
            </div>

            <p className="relative text-xs text-white/70">
              Authorised staff access is logged.
            </p>
          </section>

          <section className="flex flex-col justify-center gap-4">
            <Link
              href="/doctor/login"
              className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xl shadow-slate-900/10 transition hover:-translate-y-0.5 hover:border-medical-blue/30 hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-medical-blue focus-visible:ring-offset-2"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft-green-light text-soft-green-dark">
                <Stethoscope className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold text-gray-900">Sign in</span>
                <span className="mt-0.5 block text-sm text-gray-500">
                  Open your dashboard and manage your shift.
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-medical-blue-dark" aria-hidden="true" />
            </Link>

            <Link
              href="/doctor/signup"
              className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xl shadow-slate-900/10 transition hover:-translate-y-0.5 hover:border-medical-blue/30 hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-medical-blue focus-visible:ring-offset-2"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-medical-blue-light text-medical-blue-dark">
                <UserPlus className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold text-gray-900">Create an account</span>
                <span className="mt-0.5 block text-sm text-gray-500">
                  New doctor? Register and wait for approval.
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-medical-blue-dark" aria-hidden="true" />
            </Link>
          </section>
        </div>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-6 text-xs text-gray-500">
          <p>AlimaCare Hospital Patient Flow</p>
          <p>Authorised staff access is logged.</p>
        </footer>
      </div>
    </main>
  );
}
