"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { useChat } from "@/hooks/useChat";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { ChatInput } from "@/components/chat/ChatInput";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { ACCENT_THEME } from "@/lib/constants";

export default function TalkPage() {
  const router = useRouter();
  const params = useParams();
  const id = String(params.id);
  const { user, personas, ready, getPersona } = useStore();
  const persona = getPersona(id);
  const numeral = ["I", "II", "III", "IV", "V"][personas.findIndex((p) => p.id === id)] ?? "";

  const { messages, isLoading, error, sendMessage, setInitialMessage } = useChat(persona, user);
  const { speak, stop, isSpeaking, isSupported: ttsSupported } = useTextToSpeech();
  const [voiceOn, setVoiceOn] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const initedRef = useRef(false);
  const lastSpokenRef = useRef<string | null>(null);

  useEffect(() => {
    if (ready && (!user || personas.length === 0)) router.replace("/");
  }, [ready, user, personas.length, router]);

  // Seed the opening line once.
  useEffect(() => {
    if (persona && !initedRef.current) {
      initedRef.current = true;
      setInitialMessage(persona.openingLine);
    }
  }, [persona, setInitialMessage]);

  // Auto-scroll.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // Auto-speak completed replies when voice mode is on.
  useEffect(() => {
    if (!voiceOn || isLoading) return;
    const last = messages[messages.length - 1];
    if (last && last.role === "assistant" && last.content && last.id !== lastSpokenRef.current) {
      lastSpokenRef.current = last.id;
      speak(last.content);
    }
  }, [messages, isLoading, voiceOn, speak]);

  if (!ready || !persona || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center text-text-muted">Loading…</main>
    );
  }

  const theme = ACCENT_THEME[persona.accent];

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className={`flex items-center gap-3 border-b border-ink-400 bg-ink-700/80 px-4 py-3 backdrop-blur`}>
        <button
          onClick={() => router.push("/selves")}
          aria-label="Back to your selves"
          className="flex h-10 w-10 items-center justify-center rounded-pill text-text-secondary hover:bg-ink-600 hover:text-text-primary"
        >
          ←
        </button>
        <div className={`flex h-11 w-11 items-center justify-center border ${theme.border} font-display text-2xl italic ${theme.text}`} aria-hidden="true">
          {numeral}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display font-semibold text-text-primary">
            {persona.name}, {persona.age}
          </h1>
          <p className={`kicker truncate text-xs ${theme.text}`}>{persona.pathLabel} · a future you</p>
        </div>
        {ttsSupported && (
          <button
            onClick={() => {
              if (voiceOn) stop();
              setVoiceOn((v) => !v);
            }}
            aria-pressed={voiceOn}
            className={`flex h-10 items-center gap-2 border px-3 text-sm transition ${
              voiceOn
                ? `${theme.border} ${theme.text}`
                : "border-ink-400 text-text-muted hover:text-text-secondary"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${voiceOn ? theme.bg : "bg-text-muted"}`}
            />
            <span className="kicker">voice</span>
          </button>
        )}
      </header>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} accent={persona.accent} numeral={numeral} />
          ))}
          {error && (
            <p className="rounded-button border border-status-error/30 bg-status-error/10 px-4 py-3 text-sm text-status-error">
              {error}
            </p>
          )}
        </div>
      </div>

      {/* Input */}
      <ChatInput
        onSend={sendMessage}
        isLoading={isLoading}
        placeholder={`Ask ${persona.name} anything…`}
        onStopTts={stop}
        isTtsSpeaking={isSpeaking}
      />
    </div>
  );
}
