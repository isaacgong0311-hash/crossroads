"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { VoiceButton } from "./VoiceButton";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  placeholder?: string;
  onStopTts?: () => void;
  isTtsSpeaking?: boolean;
  disabled?: boolean;
}

export function ChatInput({
  onSend,
  isLoading,
  placeholder = "Say something to your future self…",
  onStopTts,
  isTtsSpeaking,
  disabled,
}: ChatInputProps) {
  const [inputText, setInputText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const {
    isListening,
    transcript,
    finalTranscript,
    status: voiceStatus,
    errorMessage: voiceError,
    isSupported: voiceSupported,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition();

  useEffect(() => {
    if (finalTranscript) {
      setInputText(finalTranscript);
      resetTranscript();
    }
  }, [finalTranscript, resetTranscript]);

  const displayText = isListening && transcript ? transcript : inputText;

  const handleSend = useCallback(() => {
    const text = inputText.trim();
    if (!text || isLoading) return;
    onSend(text);
    setInputText("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  }, [inputText, isLoading, onSend]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
    const ta = e.target;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 160) + "px";
  };

  const handleStartListening = () => {
    if (isTtsSpeaking && onStopTts) onStopTts();
    setInputText("");
    startListening();
  };

  return (
    <div className="border-t border-ink-400 bg-ink-800/80 backdrop-blur px-4 py-4">
      {voiceError && (
        <div className="mb-3 px-4 py-2.5 bg-status-error/10 border border-status-error/30 rounded-button text-status-error text-sm">
          {voiceError}
        </div>
      )}
      {isTtsSpeaking && (
        <div className="mb-3 flex items-center justify-between px-4 py-2 bg-status-speaking/10 border border-status-speaking/30 rounded-button">
          <span className="text-status-speaking text-sm flex items-center gap-2">
            <span className="animate-pulse">🔊</span> Speaking aloud…
          </span>
          <button onClick={onStopTts} className="text-status-speaking underline text-sm hover:no-underline">
            Stop
          </button>
        </div>
      )}

      <div className="mx-auto flex max-w-3xl items-end gap-2.5">
        <VoiceButton
          status={voiceStatus}
          isSupported={voiceSupported}
          onStart={handleStartListening}
          onStop={stopListening}
          disabled={isLoading || disabled}
        />

        <textarea
          ref={textareaRef}
          value={displayText}
          onChange={handleTextChange}
          onKeyDown={handleKeyDown}
          placeholder={isListening ? "Listening… speak now" : placeholder}
          rows={1}
          disabled={isLoading || disabled || isListening}
          className={`flex-1 resize-none rounded-button border px-4 py-3 text-base leading-relaxed transition-colors duration-150 focus:outline-none focus:border-brand-primary disabled:opacity-70 ${
            isListening
              ? "border-status-listening bg-status-listening/10 text-text-secondary italic"
              : "border-ink-400 bg-ink-700 text-text-primary placeholder:text-text-muted"
          }`}
          aria-label="Type your message"
        />

        <button
          onClick={handleSend}
          disabled={!inputText.trim() || isLoading || isListening || disabled}
          aria-label="Send message"
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-pill bg-brand-gradient text-white shadow-button transition hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
        >
          <span className="text-lg" aria-hidden="true">{isLoading ? "…" : "↑"}</span>
        </button>
      </div>
    </div>
  );
}
