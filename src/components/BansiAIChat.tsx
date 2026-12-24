"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Bot,
  Send,
  Sparkles,
  Trash2,
  User,
  X,
} from "lucide-react";
import { SUGGESTED_AI_QUESTIONS } from "@/data/portfolio";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  source?: string;
}

interface BansiAIChatProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm **Bansi AI**, the personal portfolio assistant for **S. Bansi Krishna Achary**.\n\nAsk me about his **projects**, **Spring Boot & AI/ML experience**, **internships**, **skills**, **resume**, or **contact details**.",
};

export function BansiAIChat({ open, onOpenChange }: BansiAIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idCounterRef = useRef(0);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    idCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${idCounterRef.current}`,
      role: "user",
      content: trimmed,
    };
    idCounterRef.current += 1;
    const assistantId = `assistant-${idCounterRef.current}`;
    const assistantPlaceholder: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
    };

    const history = [...messages.filter((m) => m.id !== "welcome"), userMsg];

    setMessages((prev) => [...prev, userMsg, assistantPlaceholder]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Request failed");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";

        for (const event of events) {
          const line = event
            .split("\n")
            .find((l) => l.startsWith("data:"));
          if (!line) continue;

          try {
            const payload = JSON.parse(line.slice(5).trim());
            if (payload.meta?.source) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, source: payload.meta.source } : m
                )
              );
            }
            if (typeof payload.token === "string") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + payload.token }
                    : m
                )
              );
            }
            if (payload.error) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content || payload.error }
                    : m
                )
              );
            }
          } catch {
            // Skip malformed SSE event
          }
        }
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  "Sorry, I couldn't process that request right now. Please try again or email `acharybansi@gmail.com`.",
              }
            : m
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const clearChat = () => {
    setMessages([WELCOME_MESSAGE]);
  };

  return (
    <>
      {/* Floating launcher button */}
      {!open && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open Bansi AI portfolio assistant"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#10233F] to-[#163B65] px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-[1.03] hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]" />
          </span>
          <Sparkles className="h-4 w-4 text-[#34d399]" />
          <span className="hidden sm:inline">Bansi AI</span>
        </button>
      )}

      {/* Glassmorphism chat panel */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Bansi AI Personal Portfolio Assistant"
          className="glass-strong fixed bottom-4 right-4 z-50 flex h-[min(36rem,calc(100dvh-2rem))] w-[min(25rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-gradient-to-r from-[#10233F] to-[#163B65] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md">
                <Bot className="h-5 w-5 text-[#34d399]" />
              </div>
              <div>
                <h2 className="text-sm font-bold leading-tight">Bansi AI</h2>
                <p className="text-[11px] text-white/75">
                  Personal Portfolio Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={clearChat}
                aria-label="Clear chat history"
                title="Clear chat"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/75 transition hover:bg-white/15 hover:text-white"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close Bansi AI assistant"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/75 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="slim-scroll flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${
                    isUser ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs ${
                      isUser
                        ? "bg-[#12A879] text-white"
                        : "bg-[#10233F]/10 text-[#10233F] dark:bg-white/10 dark:text-[#34d399]"
                    }`}
                  >
                    {isUser ? (
                      <User className="h-3.5 w-3.5" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      isUser
                        ? "bg-gradient-to-br from-[#10233F] to-[#163B65] text-white"
                        : "border border-[var(--border-subtle)] bg-white/80 text-[var(--text-primary)] dark:bg-white/[0.06]"
                    }`}
                  >
                    {msg.content ? (
                      <div className="prose-sm max-w-none [&_a]:font-semibold [&_a]:text-[#12A879] [&_a]:underline [&_code]:rounded [&_code]:bg-[#10233F]/10 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[11px] dark:[&_code]:bg-white/10 [&_h3]:mb-1.5 [&_h3]:text-sm [&_h3]:font-bold [&_h4]:mt-2 [&_h4]:font-bold [&_li]:ml-4 [&_li]:list-disc [&_p]:mb-1.5 [&_p:last-child]:mb-0 [&_pre]:my-2 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-[#0b1526] [&_pre]:p-2.5 [&_pre]:text-slate-100 [&_ul]:mb-1.5">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 py-1" aria-label="Typing">
                        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#12A879]" />
                        <span
                          className="typing-dot h-1.5 w-1.5 rounded-full bg-[#12A879]"
                          style={{ animationDelay: "0.18s" }}
                        />
                        <span
                          className="typing-dot h-1.5 w-1.5 rounded-full bg-[#12A879]"
                          style={{ animationDelay: "0.36s" }}
                        />
                      </div>
                    )}
                    {msg.source === "local-knowledge" && msg.content && (
                      <p className="mt-1.5 border-t border-[var(--border-subtle)] pt-1 text-[10px] text-[var(--text-secondary)]">
                        Grounded in verified portfolio data
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Suggested prompts when chat is fresh */}
            {messages.length <= 1 && (
              <div className="pt-2">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_AI_QUESTIONS.slice(0, 6).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="rounded-xl border border-[var(--border-subtle)] bg-white/70 px-2.5 py-1.5 text-left text-[11px] font-medium text-[var(--text-primary)] transition hover:border-[#12A879]/45 hover:text-[#12A879] dark:bg-white/[0.04]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--border-subtle)] bg-white/70 p-3 dark:bg-[#07101f]/70"
          >
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                placeholder="Ask about projects, skills, resume..."
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-white/90 px-3.5 py-2 text-xs text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)]/70 focus:border-[#12A879] focus:ring-2 focus:ring-[#12A879]/20 disabled:opacity-60 dark:bg-white/[0.05] sm:text-sm"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#10233F] to-[#163B65] text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
