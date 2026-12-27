import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ownsSession, sessionCredentials } from "@/lib/chat-session.server";

const feedbackInput = sessionCredentials.extend({
  messageId: z.string().uuid(),
  rating: z.union([z.literal(1), z.literal(-1)]),
});

export const Route = createFileRoute("/api/chat-feedback")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = feedbackInput.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return Response.json({ error: "Invalid feedback" }, { status: 400 });
        const { sessionId, sessionToken, messageId, rating } = parsed.data;
        if (!await ownsSession(sessionId, sessionToken))
          return Response.json({ error: "Invalid chat session" }, { status: 403 });
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: message, error: messageError } = await supabaseAdmin.from("chat_messages")
          .select("content, created_at").eq("id", messageId)
          .eq("session_id", sessionId).eq("role", "assistant").maybeSingle();
        if (messageError || !message) return Response.json({ error: "Invalid message" }, { status: 403 });
        const { data: question } = await supabaseAdmin.from("chat_messages")
          .select("content").eq("session_id", sessionId).eq("role", "user")
          .lte("created_at", message.created_at).order("created_at", { ascending: false }).limit(1).maybeSingle();
        const { error } = await supabaseAdmin.from("user_feedback").insert({
          session_id: sessionId, message_id: messageId, rating,
          question: question?.content ?? null, answer: message.content,
        });
        if (error) return Response.json({ error: "Could not save feedback" }, { status: 500 });
        return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
      },
    },
  },
});