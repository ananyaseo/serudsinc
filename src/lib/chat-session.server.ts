import { z } from "zod";

export const sessionCredentials = z.object({
  sessionId: z.string().uuid(),
  sessionToken: z.string().regex(/^[a-f0-9]{64}$/),
});

export function createSessionToken(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(32)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export async function hashSessionToken(token: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function ownsSession(sessionId: string, sessionToken: string): Promise<boolean> {
  if (!sessionCredentials.safeParse({ sessionId, sessionToken }).success) return false;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.from("chat_sessions")
    .select("id").eq("id", sessionId)
    .eq("session_token_hash", await hashSessionToken(sessionToken)).maybeSingle();
  return !error && !!data;
}