"use client";

import { useState, useCallback } from "react";
import { Message, Persona, UserContext } from "@/types";

function generateId() {
  return Math.random().toString(36).slice(2, 11);
}

export interface ColumnState {
  messages: Message[];
  loading: boolean;
}

// Sends one question to all three future selves at once and streams
// each reply into its own column.
export function useCouncil(personas: Persona[], user: UserContext | null) {
  const [columns, setColumns] = useState<Record<string, ColumnState>>(() =>
    Object.fromEntries(personas.map((p) => [p.id, { messages: [], loading: false }]))
  );
  const [anyLoading, setAnyLoading] = useState(false);
  const [askedOnce, setAskedOnce] = useState(false);

  const ask = useCallback(
    async (question: string) => {
      if (!question.trim() || anyLoading || !user) return;
      setAskedOnce(true);
      setAnyLoading(true);

      const userMsg: Message = {
        id: generateId(),
        role: "user",
        content: question.trim(),
        timestamp: new Date(),
      };

      // Assign assistant slot ids up front so the streaming loop below can
      // reliably target each one (the setColumns updater runs asynchronously).
      const assistantIds: Record<string, string> = {};
      for (const p of personas) assistantIds[p.id] = generateId();

      // Seed each column with the user message + an empty assistant slot.
      setColumns((prev) => {
        const next: Record<string, ColumnState> = {};
        for (const p of personas) {
          const col = prev[p.id] ?? { messages: [], loading: false };
          next[p.id] = {
            loading: true,
            messages: [
              ...col.messages,
              userMsg,
              { id: assistantIds[p.id], role: "assistant", content: "", timestamp: new Date() },
            ],
          };
        }
        return next;
      });

      await Promise.all(
        personas.map(async (persona) => {
          const aId = assistantIds[persona.id];
          try {
            const history = (
              columns[persona.id]?.messages ?? []
            ).map((m) => ({ role: m.role, content: m.content }));

            const res = await fetch("/api/chat", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                persona,
                user,
                messages: [...history, { role: "user", content: question.trim() }],
              }),
            });
            if (!res.ok || !res.body) throw new Error("stream failed");

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let full = "";
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              full += decoder.decode(value, { stream: true });
              setColumns((prev) => ({
                ...prev,
                [persona.id]: {
                  ...prev[persona.id],
                  messages: prev[persona.id].messages.map((m) =>
                    m.id === aId ? { ...m, content: full } : m
                  ),
                },
              }));
            }
          } catch {
            setColumns((prev) => ({
              ...prev,
              [persona.id]: {
                ...prev[persona.id],
                messages: prev[persona.id].messages.map((m) =>
                  m.id === aId
                    ? { ...m, content: "(They went quiet — try asking again.)" }
                    : m
                ),
              },
            }));
          } finally {
            setColumns((prev) => ({
              ...prev,
              [persona.id]: { ...prev[persona.id], loading: false },
            }));
          }
        })
      );

      setAnyLoading(false);
    },
    [personas, user, anyLoading, columns]
  );

  return { columns, ask, anyLoading, askedOnce };
}
