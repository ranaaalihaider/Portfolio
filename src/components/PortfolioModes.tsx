"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { Clapperboard, Images } from "lucide-react";
import CinematicPortfolio from "./CinematicPortfolio";
import ExhibitionPortfolio from "./ExhibitionPortfolio";
import styles from "./PortfolioModes.module.css";

type Mode = "cinematic" | "exhibition";
const KEY = "alihaider-portfolio-ui-v2";
const EVENT = "alihaider-ui-change";
function readMode(): Mode {
  const urlMode = new URLSearchParams(window.location.search).get("ui");
  if (urlMode === "cinematic") return "cinematic";
  if (urlMode === "exhibition" || urlMode === "universe") return "exhibition";
  try {
    return ["universe", "exhibition"].includes(localStorage.getItem(KEY) || "") ? "exhibition" : "cinematic";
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
    () => null as Mode | null,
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
    url.searchParams.delete("room");
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(EVENT));
  };
  if (mode === null) return (
    <main className={styles.boot} aria-busy="true" aria-label="Loading portfolio">
      <div className={styles.bootMark}><span>AH<i>.</i></span><small>ALI HAIDER / PORTFOLIO</small><div className={styles.bootLine}/><p>Preparing your experience</p></div>
      <noscript><p>Ali Haider • Software engineer. <a href="/cv.pdf">Download CV</a> · <a href="/products">Software products</a></p></noscript>
    </main>
  );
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
        data-ui-mode="exhibition"
        type="button"
        aria-pressed={mode === "exhibition"}
        onClick={() => switchTo("exhibition")}
        title="Interactive 3D exhibition"
      >
        <Images size={16} />
        <span>Exhibition</span>
      </button>
    </div>
  );
  return mode === "exhibition" ? (
    <ExhibitionPortfolio switcher={switcher} />
  ) : (
    <CinematicPortfolio switcher={switcher} />
  );
}
