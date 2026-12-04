import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, HeartPulse, ShieldCheck } from "lucide-react";

interface AuthShellProps {
  roleLabel: string;
  panelTitle: string;
  panelDescription: string;
  children: ReactNode;
}

export function AuthShell({
  roleLabel,
  panelTitle,
  panelDescription,
  children,
}: AuthShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f3f7fc]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-medical-blue/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-soft-green/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid min-h-screen w-full max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-8">
        <section className="relative hidden overflow-hidden rounded-[2rem] bg-gradient-to-br from-medical-blue-dark via-medical-blue to-[#3b82f6] p-8 text-white shadow-xl shadow-medical-blue/20 lg:flex lg:flex-col lg:justify-between">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-white/5"
          />

          <div className="relative">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-medical-blue"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                <HeartPulse className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-lg font-semibold tracking-tight">
                  AlimaCare
                </span>
                <span className="block text-xs text-white/75">
                  Adaptive hospital intake
                </span>
              </span>
            </Link>

            <p className="mt-14 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85 ring-1 ring-white/15">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {roleLabel}
            </p>
            <h1 className="mt-5 max-w-sm text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {panelTitle}
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
              {panelDescription}
            </p>
          </div>

          <div className="relative mt-12 space-y-4">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-white/80"
                  aria-hidden="true"
                />
                <p className="text-xs leading-5 text-white/75">
                  Your session is protected. Staff access is logged for
                  security.
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to portal
            </Link>
          </div>
        </section>

        <section className="w-full">
          <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-medical-blue text-white">
                <HeartPulse className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-base font-semibold tracking-tight text-gray-900">
                  AlimaCare
                </span>
                <span className="block text-[11px] text-gray-500">
                  Staff portal
                </span>
              </span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-medical-blue transition hover:text-medical-blue-dark"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back
            </Link>
          </div>

          <div className="mx-auto w-full max-w-md">{children}</div>

          <p className="mx-auto mt-6 max-w-md text-center text-xs leading-5 text-gray-400">
            AlimaCare Hospital Patient Flow
          </p>
        </section>
      </div>
    </main>
  );
}
