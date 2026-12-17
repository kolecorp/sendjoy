"use client";

import * as React from "react";

const AUTH_STORAGE_KEY = "sendjoy-demo-session";
const AUTH_EVENT = "sendjoy-auth-change";

export interface DemoSession {
  name: string;
  email: string;
  workspace: string;
}

const DEFAULT_DEMO_USER: DemoSession = {
  name: "Adaeze Okafor",
  email: "adaeze@studiokora.ng",
  workspace: "Studio Kora",
};

let cachedRaw: string | null | undefined = undefined;
let cachedSession: DemoSession | null = null;

function readSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw === cachedRaw) return cachedSession;
    cachedRaw = raw;
    if (!raw) {
      cachedSession = null;
      return null;
    }
    cachedSession = JSON.parse(raw) as DemoSession;
    return cachedSession;
  } catch {
    return null;
  }
}

function subscribeSession(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(AUTH_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(AUTH_EVENT, handler);
  };
}

export function signInDemo(custom?: Partial<DemoSession>) {
  const session: DemoSession = {
    ...DEFAULT_DEMO_USER,
    ...custom,
  };
  try {
    const raw = JSON.stringify(session);
    cachedRaw = raw;
    cachedSession = session;
    localStorage.setItem(AUTH_STORAGE_KEY, raw);
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function signOutDemo() {
  try {
    cachedRaw = null;
    cachedSession = null;
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignore
  }
  window.dispatchEvent(new Event(AUTH_EVENT));
}

export function useDemoSession(): DemoSession | null {
  return React.useSyncExternalStore(
    subscribeSession,
    readSession,
    (): DemoSession | null => null
  );
}
