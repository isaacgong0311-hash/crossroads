"use client";

import { Accent, Message } from "@/types";
import { ACCENT_THEME } from "@/lib/constants";

interface MessageBubbleProps {
  message: Message;
  accent: Accent;
  emoji: string;
}

export function MessageBubble({ message, accent, emoji }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const theme = ACCENT_THEME[accent];

  if (isUser) {
    return (
      <div className="message-enter flex justify-end">
        <div className="max-w-[78%] rounded-card rounded-br-md bg-brand-gradient px-4 py-3 text-white shadow-button">
          <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="message-enter flex items-end gap-2.5">
      <div
        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-pill text-lg ${theme.soft} border ${theme.border}`}
        aria-hidden="true"
      >
        {emoji}
      </div>
      <div
        className={`max-w-[78%] rounded-card rounded-bl-md border ${theme.border} bg-ink-600 px-4 py-3 shadow-card`}
      >
        <p className="whitespace-pre-wrap leading-relaxed text-text-primary">
          {message.content || (
            <span className="inline-flex gap-1.5 py-1">
              <span className={`typing-dot h-2 w-2 rounded-full ${theme.bg}`} />
              <span className={`typing-dot h-2 w-2 rounded-full ${theme.bg}`} />
              <span className={`typing-dot h-2 w-2 rounded-full ${theme.bg}`} />
            </span>
          )}
        </p>
      </div>
    </div>
  );
}
