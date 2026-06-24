"use client";

import { Accent, Message } from "@/types";
import { ACCENT_THEME } from "@/lib/constants";

interface MessageBubbleProps {
  message: Message;
  accent: Accent;
  numeral: string;
}

export function MessageBubble({ message, accent, numeral }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const theme = ACCENT_THEME[accent];

  if (isUser) {
    return (
      <div className="message-enter flex justify-end">
        <div className="max-w-[78%] border-r-2 border-text-secondary/60 bg-ink-500/60 px-4 py-3">
          <p className="whitespace-pre-wrap leading-relaxed text-text-primary">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="message-enter flex items-start gap-3">
      <div
        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center border ${theme.border} font-display text-base italic ${theme.text}`}
        aria-hidden="true"
      >
        {numeral}
      </div>
      <div className={`max-w-[78%] border-l-2 ${theme.border} bg-ink-600/70 px-4 py-3`}>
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
