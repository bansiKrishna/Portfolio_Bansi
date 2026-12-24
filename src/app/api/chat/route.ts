import { NextRequest } from "next/server";
import {
  answerFromVerifiedKnowledge,
  buildPortfolioSystemPrompt,
} from "@/lib/knowledge";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

function encodeSSE(payload: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(payload)}\n\n`);
}

function streamTextAsSSE(text: string, source: "local-knowledge" | "openai" | "gemini") {
  const tokens = text.split(/(\s+)/);
  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(encodeSSE({ meta: { source } }));
      for (const token of tokens) {
        if (!token) continue;
        controller.enqueue(encodeSSE({ token }));
        await new Promise((r) => setTimeout(r, 12));
      }
      controller.enqueue(encodeSSE({ done: true }));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

async function tryOpenAIStream(messages: IncomingMessage[], systemPrompt: string) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const baseUrl = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const upstream = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      stream: true,
      temperature: 0.3,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.slice(-10),
      ],
    }),
  });

  if (!upstream.ok || !upstream.body) return null;

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(encodeSSE({ meta: { source: "openai" } }));
      let buffer = "";
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") continue;
            try {
              const parsed = JSON.parse(data);
              const delta = parsed?.choices?.[0]?.delta?.content;
              if (typeof delta === "string" && delta.length > 0) {
                controller.enqueue(encodeSSE({ token: delta }));
              }
            } catch {
              // Ignore malformed upstream SSE chunks
            }
          }
        }
        controller.enqueue(encodeSSE({ done: true }));
      } catch {
        controller.enqueue(
          encodeSSE({ error: "Stream interrupted. Please try again." })
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

async function tryGeminiStream(messages: IncomingMessage[], systemPrompt: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const contents = messages.slice(-10).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const upstream = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: { temperature: 0.3 },
    }),
  });

  if (!upstream.ok) return null;
  const json = await upstream.json();
  const text: string | undefined =
    json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) return null;

  return streamTextAsSSE(text, "gemini");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawMessages: unknown = body?.messages;

    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      return Response.json(
        { error: "Please provide at least one message." },
        { status: 400 }
      );
    }

    const messages: IncomingMessage[] = rawMessages
      .filter(
        (m): m is IncomingMessage =>
          typeof m === "object" &&
          m !== null &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      )
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 1500),
      }));

    if (messages.length === 0) {
      return Response.json(
        { error: "Message content cannot be empty." },
        { status: 400 }
      );
    }

    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user");
    if (!lastUserMessage) {
      return Response.json(
        { error: "A user message is required." },
        { status: 400 }
      );
    }

    const systemPrompt = buildPortfolioSystemPrompt();

    // 1. Try OpenAI-compatible provider if OPENAI_API_KEY is configured
    const openAIResponse = await tryOpenAIStream(messages, systemPrompt);
    if (openAIResponse) return openAIResponse;

    // 2. Try Gemini provider if GEMINI_API_KEY is configured
    const geminiResponse = await tryGeminiStream(messages, systemPrompt);
    if (geminiResponse) return geminiResponse;

    // 3. Safe verified local knowledge base streaming fallback
    const fallbackText = answerFromVerifiedKnowledge(lastUserMessage.content);
    return streamTextAsSSE(fallbackText, "local-knowledge");
  } catch {
    return Response.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
