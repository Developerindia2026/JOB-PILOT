"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, FileSearch, MessageSquare, Mic, Radar, SquarePen, Sparkles, SquareKanban, Target } from "lucide-react";
import { CompanyLogo, ScoreBadge } from "./ui";

type Job = { id: string; title: string; company: string; mode: string; salary: string; score: number };

// No data source yet: these stay empty until they are loaded from the database
const USER = { firstName: "" };
const JOBS: Job[] = [];
const APPLICATIONS: { role: string; company: string; nextStep?: string }[] = [];
const CONVERSATIONS: string[] = [];

/* ==========================================================================
   AI career assistant — Gemini-style chat.
   Replies are simulated locally until the assistant endpoint exists.
   ========================================================================== */

type Msg = { id: number; role: "user" | "assistant"; text: string; jobs?: Job[]; list?: string[]; typed?: boolean };

const GREETING: Msg = {
  id: 0,
  role: "assistant",
  text: `Hey${USER.firstName ? ` ${USER.firstName}` : ""}! 👋 I'm your JobPilot career assistant. I can find jobs that fit you, compare your resume with a role, prepare you for interviews and keep track of your applications. What would you like to do today?`,
};

const SUGGESTIONS = [
  { icon: Radar, text: "Find remote React jobs for me" },
  { icon: FileSearch, text: "Compare my resume with the CRED job" },
  { icon: Target, text: "What skills am I missing most often?" },
  { icon: SquareKanban, text: "Show my pending applications" },
];

// TODO: replace with the streaming assistant endpoint (1 AI credit per question)
function reply(q: string): Omit<Msg, "id" | "role"> {
  const t = q.toLowerCase();
  if (/(job|remote|react|role|opening)/.test(t) && !/(compare|resume)/.test(t)) {
    const jobs = JOBS.filter((j) => j.mode === "Remote").slice(0, 3);
    if (jobs.length === 0) return { text: "I couldn't find any matching remote roles yet. Try again once new jobs have been discovered." };
    return { text: `I found ${jobs.length} remote roles that fit your experience. Here are the best matches:`, jobs };
  }
  if (/(compare|resume|cv)/.test(t)) {
    return {
      text: "Your resume is an 86% match for Full Stack Developer at CRED. Here's the breakdown:",
      list: ["Strong: React.js, TypeScript, REST APIs", "Good: 2+ years of frontend experience", "Missing: Node.js at scale and GraphQL", "Tip: add a backend project to your resume"],
    };
  }
  if (/(skill|missing|learn|gap)/.test(t)) {
    return {
      text: "Across your top 20 matches, these skills come up most often as missing:",
      list: ["GraphQL — missing in 7 roles", "Docker — missing in 5 roles", "AWS basics — missing in 4 roles"],
    };
  }
  if (/(application|pending|track|status)/.test(t)) {
    const pending = APPLICATIONS.filter((a) => a.nextStep).slice(0, 4);
    if (pending.length === 0) return { text: "You don't have any applications that need attention right now." };
    return { text: `You have ${pending.length} applications that need attention:`, list: pending.map((a) => `${a.role} at ${a.company} — ${a.nextStep}`) };
  }
  if (/(interview|prepare|prep)/.test(t)) {
    return {
      text: "Here are three questions you're likely to get, based on the role and company:",
      list: ["Walk me through a feature you owned end to end.", "How do you keep a large React app fast?", "Tell me about a disagreement with a designer and how you resolved it."],
    };
  }
  return { text: "I can help with finding jobs, comparing your resume with a role, spotting skill gaps, interview prep and tracking applications. Try asking about one of those!" };
}

/* Types a message out once, then reveals any cards/lists */
function TypedText({ text, onProgress, onDone }: { text: string; onProgress: () => void; onDone: () => void }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCount((c) => {
        const next = Math.min(c + 3, text.length);
        if (next === text.length) {
          clearInterval(timer);
          setTimeout(onDone, 0);
        }
        return next;
      });
      onProgress();
    }, 18);
    return () => clearInterval(timer);
  }, [text, onProgress, onDone]);

  return (
    <>
      {text.slice(0, count)}
      {count < text.length && <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-indigo-400" />}
    </>
  );
}

function AssistantAvatar({ thinking = false }: { thinking?: boolean }) {
  return (
    <span className={`bg-brand grid size-8 shrink-0 place-items-center rounded-full text-white shadow-md shadow-indigo-600/30 ${thinking ? "animate-pulse" : ""}`}>
      <Sparkles size={15} className={thinking ? "animate-spin-slow" : ""} />
    </span>
  );
}

export default function AssistantChat() {
  const [messages, setMessages] = useState<Msg[]>([{ ...GREETING }]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [typingId, setTypingId] = useState<number | null>(GREETING.id); // greeting types itself on load
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const nextId = useRef(1);

  const busy = thinking || typingId !== null;
  const onlyGreeting = messages.length === 1;

  const scrollDown = useCallback(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);
  const finishTyping = useCallback(() => setTypingId(null), []);

  useEffect(scrollDown, [messages, thinking, scrollDown]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text: q }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const id = nextId.current++;
      setMessages((m) => [...m, { id, role: "assistant", ...reply(q) }]);
      setThinking(false);
      setTypingId(id);
    }, 900);
  };

  const newChat = () => {
    setMessages([{ ...GREETING, id: nextId.current++ }]);
    setTypingId(null);
    setThinking(false);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <div className="grid h-[calc(100dvh-7rem)] min-h-[480px] grid-cols-1 gap-4 sm:h-[calc(100dvh-8rem)] lg:grid-cols-[15rem_minmax(0,1fr)]">
      {/* ---------- Recent chats (desktop) ---------- */}
      <aside className="hidden flex-col gap-1 lg:flex">
        <button
          onClick={newChat}
          className="mb-3 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <SquarePen size={16} /> New chat
        </button>
        {CONVERSATIONS.length > 0 && <p className="px-3 pt-2 pb-1 text-xs font-semibold text-slate-500">Recent</p>}
        {CONVERSATIONS.map((c) => (
          <button
            key={c}
            onClick={() => send(c)}
            disabled={busy}
            className="flex items-center gap-2.5 rounded-full px-3 py-2 text-left text-sm text-slate-400 transition hover:bg-white/5 hover:text-white disabled:opacity-50"
          >
            <MessageSquare size={14} className="shrink-0" /> <span className="truncate">{c}</span>
          </button>
        ))}
      </aside>

      {/* ---------- Chat ---------- */}
      <section className="flex min-h-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60">
        {/* Top bar */}
        <header className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <p className="flex items-center gap-2 font-semibold text-white">
            JobPilot <span className="text-gradient">AI</span>
            <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-400">Career assistant</span>
          </p>
          <button onClick={newChat} aria-label="New chat" className="rounded-full p-2 text-slate-400 transition hover:bg-white/5 hover:text-white lg:hidden">
            <SquarePen size={18} />
          </button>
        </header>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto scroll-smooth px-4 pb-6 sm:px-6">
          <div className="mx-auto max-w-3xl space-y-6 pt-2">
            {messages.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="animate-fade-up flex justify-end">
                  <p className="max-w-[85%] rounded-3xl rounded-br-lg bg-white/[0.07] px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap text-white sm:max-w-[70%]">
                    {m.text}
                  </p>
                </div>
              ) : (
                <div key={m.id} className="flex gap-3 sm:gap-4">
                  <AssistantAvatar />
                  <div className="min-w-0 flex-1 pt-1">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap text-slate-200 sm:text-[15px]">
                      {typingId === m.id ? <TypedText text={m.text} onProgress={scrollDown} onDone={finishTyping} /> : m.text}
                    </p>

                    {/* Extras appear once the text has finished typing */}
                    {typingId !== m.id && m.list && (
                      <ul className="animate-fade-up mt-3 space-y-2">
                        {m.list.map((item) => (
                          <li key={item} className="flex gap-2.5 text-sm text-slate-300">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo-400" /> {item}
                          </li>
                        ))}
                      </ul>
                    )}
                    {typingId !== m.id && m.jobs && (
                      <div className="animate-fade-up mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                        {m.jobs.map((j) => (
                          <div key={j.id} className="rounded-2xl border border-white/10 bg-ink-900 p-3 transition hover:border-indigo-400/40">
                            <div className="flex items-center gap-2.5">
                              <CompanyLogo name={j.company} size="size-8 text-xs" />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-white">{j.title}</p>
                                <p className="truncate text-xs text-slate-400">{j.company}</p>
                              </div>
                            </div>
                            <div className="mt-2.5 flex items-center justify-between gap-2">
                              <span className="truncate text-xs text-slate-400">{j.salary}</span>
                              <ScoreBadge score={j.score} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Gemini-style starter cards under the greeting */}
                    {onlyGreeting && typingId === null && (
                      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {SUGGESTIONS.map(({ icon: Icon, text }, i) => (
                          <button
                            key={text}
                            onClick={() => send(text)}
                            style={{ animationDelay: `${i * 70}ms` }}
                            className="animate-fade-up group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-left text-sm text-slate-300 transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-indigo-500/5 hover:text-white"
                          >
                            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-300 transition group-hover:scale-110">
                              <Icon size={17} />
                            </span>
                            {text}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ),
            )}

            {/* Thinking indicator */}
            {thinking && (
              <div className="flex items-center gap-3 sm:gap-4" role="status" aria-label="Assistant is thinking">
                <AssistantAvatar thinking />
                <span className="flex gap-1">
                  {[0, 150, 300].map((d) => (
                    <span key={d} style={{ animationDelay: `${d}ms` }} className="size-2 animate-bounce rounded-full bg-indigo-400/70" />
                  ))}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Input */}
        <div className="px-3 pb-3 sm:px-6 sm:pb-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="mx-auto flex max-w-3xl items-end gap-2 rounded-[1.75rem] border border-white/10 bg-ink-900 p-2 pl-5 shadow-lg shadow-indigo-950/10 transition focus-within:border-indigo-400/60 focus-within:shadow-indigo-500/10"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Message the assistant
            </label>
            <textarea
              id="assistant-input"
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Ask JobPilot AI"
              className="max-h-40 flex-1 resize-none bg-transparent py-2.5 text-sm text-white outline-none placeholder:text-slate-500 sm:text-[15px]"
            />
            <button type="button" aria-label="Voice input (coming soon)" disabled className="hidden size-10 shrink-0 place-items-center rounded-full text-slate-500 sm:grid">
              <Mic size={18} />
            </button>
            <button
              type="submit"
              aria-label="Send"
              disabled={!input.trim() || busy}
              className={`grid size-10 shrink-0 place-items-center rounded-full transition ${
                input.trim() && !busy ? "bg-brand text-white shadow-md shadow-indigo-600/30 hover:scale-105" : "bg-white/5 text-slate-500"
              }`}
            >
              <ArrowUp size={18} />
            </button>
          </form>
          <p className="mt-2 text-center text-[11px] text-slate-500">1 AI credit per question · JobPilot AI can make mistakes, so double-check important details</p>
        </div>
      </section>
    </div>
  );
}
