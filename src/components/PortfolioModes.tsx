"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { Clapperboard, Orbit } from "lucide-react";
import CinematicPortfolio from "./CinematicPortfolio";
import DeveloperUniverse from "./DeveloperUniverse";
import styles from "./PortfolioModes.module.css";

type Mode = "cinematic" | "universe";
const KEY = "alihaider-portfolio-ui-v2";
const EVENT = "alihaider-ui-change";
function readMode(): Mode {
  const urlMode = new URLSearchParams(window.location.search).get("ui");
  if (urlMode === "cinematic" || urlMode === "universe") return urlMode;
  try {
    return localStorage.getItem(KEY) === "universe" ? "universe" : "cinematic";
  } catch {
    return "cinematic";
  }
}
function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener("popstate", onChange);
  };
}
export default function PortfolioModes() {
  const mode = useSyncExternalStore(
    subscribe,
    readMode,
    () => "cinematic" as Mode,
  );
  const switched = useRef(false);
  useLayoutEffect(() => {
    if (!switched.current) return;
    switched.current = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.querySelector<HTMLButtonElement>(`[data-ui-mode="${mode}"]`)?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [mode]);
  const switchTo = (next: Mode) => {
    if (next === mode) return;
    switched.current = true;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* persistence is optional */
    }
    const url = new URL(window.location.href);
    url.searchParams.set("ui", next);
    url.hash = "";
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(EVENT));
  };
  const switcher = (
    <div
      className={styles.switcher}
      role="group"
      aria-label="Switch portfolio UI"
    >
      <span className={styles.label}>SWITCH UI</span>
      <button
        data-ui-mode="cinematic"
        type="button"
        aria-pressed={mode === "cinematic"}
        onClick={() => switchTo("cinematic")}
        title="Cinematic scroll story"
      >
        <Clapperboard size={16} />
        <span>Cinematic</span>
      </button>
      <button
        data-ui-mode="universe"
        type="button"
        aria-pressed={mode === "universe"}
        onClick={() => switchTo("universe")}
        title="Interactive developer universe"
      >
        <Orbit size={16} />
        <span>Universe</span>
      </button>
    </div>
  );
  return mode === "universe" ? (
    <DeveloperUniverse switcher={switcher} />
  ) : (
    <CinematicPortfolio switcher={switcher} />
  );
}
