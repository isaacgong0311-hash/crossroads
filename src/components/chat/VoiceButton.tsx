"use client";

import React from "react";
import { VoiceStatus } from "@/types";

interface VoiceButtonProps {
  status: VoiceStatus;
  isSupported: boolean;
  onStart: () => void;
  onStop: () => void;
  disabled?: boolean;
}

export function VoiceButton({
  status,
  isSupported,
  onStart,
  onStop,
  disabled,
}: VoiceButtonProps) {
  if (!isSupported) return null;

  const isListening = status === "listening";
  const isError = status === "error";

  const colors = isError
    ? "bg-status-error/20 text-status-error border border-status-error/40"
    : isListening
    ? "bg-status-listening text-white border border-status-listening"
    : "bg-ink-600 text-text-secondary border border-ink-400 hover:text-brand-glow hover:border-brand-primary";

  return (
    <div className="relative flex-shrink-0">
      {isListening && (
        <span className="absolute inset-0 rounded-pill bg-status-listening pulse-ring opacity-50" />
      )}
      <button
        onClick={isListening ? onStop : onStart}
        disabled={disabled}
        className={`relative h-12 w-12 rounded-pill flex items-center justify-center transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${colors}`}
        aria-label={isListening ? "Stop listening" : "Speak your message"}
        aria-pressed={isListening}
      >
        <span className="text-xl" aria-hidden="true">
          {isListening ? "⏹" : isError ? "⚠️" : "🎙️"}
        </span>
      </button>
    </div>
  );
}
