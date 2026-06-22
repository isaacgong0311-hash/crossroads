"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Persona, UserContext } from "@/types";
import { STORAGE_KEY } from "./constants";

interface SessionState {
  user: UserContext | null;
  personas: Persona[];
}

interface StoreValue extends SessionState {
  ready: boolean;
  setSession: (user: UserContext, personas: Persona[]) => void;
  reset: () => void;
  getPersona: (id: string) => Persona | undefined;
}

const empty: SessionState = { user: null, personas: [] };

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SessionState>(empty);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setState(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: SessionState) => {
    setState(next);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  }, []);

  const setSession = useCallback(
    (user: UserContext, personas: Persona[]) => persist({ user, personas }),
    [persist]
  );

  const reset = useCallback(() => {
    setState(empty);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const getPersona = useCallback(
    (id: string) => state.personas.find((p) => p.id === id),
    [state.personas]
  );

  return (
    <StoreContext.Provider
      value={{ ...state, ready, setSession, reset, getPersona }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
