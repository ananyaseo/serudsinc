import { describe, test, expect, mock } from "bun:test";
import { createSessionToken, hashSessionToken, ownsSession } from "../lib/chat-session.server";

const storedId = "bb567b81-efcf-4f36-ae89-5779ee355246";
const ownerToken = "a".repeat(64);
const storedHash = await hashSessionToken(ownerToken);
mock.module("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: () => {
      const filters = {};
      const query = {
        select: () => query,
        eq: (key, value) => { filters[key] = value; return query; },
        maybeSingle: async () => ({
          error: null,
          data: filters.id === storedId && filters.session_token_hash === storedHash ? { id: storedId } : null,
        }),
      };
      return query;
    },
  },
}));

describe("guest chat ownership", () => {
  test("creates independent private capabilities and stores only their digest", async () => {
    const token = createSessionToken();
    expect(token).toMatch(/^[a-f0-9]{64}$/);
    expect(createSessionToken()).not.toBe(token);
    expect(await hashSessionToken(token)).not.toBe(token);
  });
  test("accepts the session holder", async () => {
    expect(await ownsSession(storedId, ownerToken)).toBe(true);
  });
  test("rejects another visitor even if they know the session ID", async () => {
    expect(await ownsSession(storedId, "b".repeat(64))).toBe(false);
  });
  test("rejects credentials for another session", async () => {
    expect(await ownsSession("cb567b81-efcf-4f36-ae89-5779ee355246", ownerToken)).toBe(false);
  });
  test("rejects missing or malformed capabilities", async () => {
    expect(await ownsSession(storedId, "")).toBe(false);
    expect(await ownsSession("invalid", ownerToken)).toBe(false);
  });
});