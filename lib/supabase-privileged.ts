import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Db } from "./db/client";

let cached: Db | null = null;

/**
 * The ONLY place the service-role key is read. The service role bypasses Row
 * Level Security, so it is deliberately limited to callers that have no
 * signed-in user or that must write tables staff cannot:
 *   - the AI assessment runner (lib/ai/Assessment.ts).
 * Do not import this from anything else; use the staff session client
 * (lib/api-auth.ts) instead. Its table grants are in migrations 003 and 006.
 *
 * Doctor logins are created by the separate admin panel, which uses its own
 * service-role client; this app no longer self-registers or approves doctors.
 *
 * The client is created lazily so that a missing key degrades only these
 * features; patient registration does not depend on it.
 */
export function getPrivilegedClient(): Db {
  if (cached) return cached;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Privileged Supabase credentials are not configured.");
  }

  cached = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return cached;
}
