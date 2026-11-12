"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { soundFx } from "@/lib/sound";

interface GameUiContextType {
  scanlines: boolean;
  setScanlines: (value: boolean) => void;
  toggleScanlines: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const GameUiContext = createContext<GameUiContextType>({
  scanlines: true, setScanlines: () => {}, toggleScanlines: () => {},
  soundEnabled: false, toggleSound: () => {}, activeSection: "title", setActiveSection: () => {},
});
export const useGameUi = () => useContext(GameUiContext);

export function GameUiProvider({ children }: { children: React.ReactNode }) {
  const [scanlines, setScanlines] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState("title");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("game_crt_scanlines");
      if (stored !== null) setScanlines(stored === "true");
    } catch { /* Continue when browser storage is unavailable. */ }
    setSoundEnabled(soundFx.isEnabled());
  }, []);

  const toggleScanlines = () => {
    setScanlines(previous => !previous);
    soundFx.playConfirm();
  };
  useEffect(() => {
    try { localStorage.setItem("game_crt_scanlines", String(scanlines)); } catch { /* Preference storage is optional. */ }
  }, [scanlines]);

  const toggleSound = () => setSoundEnabled(soundFx.toggle());

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || target.closest("input, textarea, select, [contenteditable=true]")) return;
      if (event.key.toLowerCase() === "t") toggleScanlines();
      if (event.key.toLowerCase() === "m") toggleSound();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return <GameUiContext.Provider value={{ scanlines, setScanlines, toggleScanlines, soundEnabled, toggleSound, activeSection, setActiveSection }}>
    {scanlines && <div className="fixed inset-0 crt-scanlines pointer-events-none z-50 opacity-20" aria-hidden="true" />}
    {children}
  </GameUiContext.Provider>;
}
