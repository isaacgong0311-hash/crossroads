"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { VoiceStatus } from "@/types";

interface UseSpeechRecognitionReturn {
  isListening: boolean;
  transcript: string;
  finalTranscript: string;
  status: VoiceStatus;
  errorMessage: string | null;
  isSupported: boolean;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyWindow = any;

export function useSpeechRecognition(): UseSpeechRecognitionReturn {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [finalTranscript, setFinalTranscript] = useState("");
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const w = window as AnyWindow;
      const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
      if (SR) {
        setIsSupported(true);
      }
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsListening(false);
    setStatus("idle");
  }, []);

  const startListening = useCallback(() => {
    if (typeof window === "undefined") return;

    const w = window as AnyWindow;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SR) {
      setErrorMessage(
        "Voice input is not supported in this browser. Please use Chrome or Edge."
      );
      setStatus("error");
      return;
    }

    // Stop any existing session
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    setTranscript("");
    setFinalTranscript("");
    setErrorMessage(null);

    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setStatus("listening");
    };

    recognition.onresult = (event: { resultIndex: number; results: { isFinal: boolean; [index: number]: { transcript: string } }[] }) => {
      let interimTranscript = "";
      let final = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          final += result[0].transcript;
        } else {
          interimTranscript += result[0].transcript;
        }
      }

      setTranscript(interimTranscript || final);
      if (final) {
        setFinalTranscript(final);
      }
    };

    recognition.onerror = (event: { error: string }) => {
      let msg = "I could not hear you clearly. Please try again.";
      if (event.error === "not-allowed") {
        msg =
          "Microphone access was denied. Please allow microphone access in your browser settings.";
      } else if (event.error === "network") {
        msg = "A network error occurred. Please check your connection.";
      } else if (event.error === "no-speech") {
        msg = "I did not hear anything. Please speak and try again.";
      }
      setErrorMessage(msg);
      setStatus("error");
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      setStatus("idle");
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript("");
    setFinalTranscript("");
    setErrorMessage(null);
    setStatus("idle");
  }, []);

  return {
    isListening,
    transcript,
    finalTranscript,
    status,
    errorMessage,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  };
}
