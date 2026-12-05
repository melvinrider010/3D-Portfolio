import { useEffect, useRef, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";
import DustNameReveal from "./DustNameReveal";

const REVEAL_DURATION = 5000;
const MAX_LOADING_SCREEN_MS = 7000;
const EXIT_DURATION_MS = 650;

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [revealComplete, setRevealComplete] = useState(false);
  const [deadlineReached, setDeadlineReached] = useState(false);
  const [exiting, setExiting] = useState(false);
  const transitionStarted = useRef(false);

  useEffect(() => {
    const deadline = window.setTimeout(() => setDeadlineReached(true), MAX_LOADING_SCREEN_MS);
    return () => window.clearTimeout(deadline);
  }, []);

  useEffect(() => {
    if (transitionStarted.current || !revealComplete || (percent < 100 && !deadlineReached)) return;
    transitionStarted.current = true;

    // Release native page scrolling even when the 3D model has not finished loading.
    document.body.style.overflowY = "auto";
    import("./utils/initialFX")
      .then((module) => module.initialFX?.())
      .catch(() => undefined);

    setExiting(true);
    window.setTimeout(() => setIsLoading(false), EXIT_DURATION_MS);
  }, [deadlineReached, percent, revealComplete, setIsLoading]);

  const displayPercent = deadlineReached ? 100 : percent;
  const statusLabel = deadlineReached
    ? "OPENING PORTFOLIO"
    : percent >= 100
      ? "READY TO EXPLORE"
      : "PREPARING YOUR EXPERIENCE";

  return (
    <div className={`loading-screen ${exiting ? "loading-screen-exit" : ""}`}>
      <DustNameReveal
        duration={REVEAL_DURATION}
        onRevealComplete={() => setRevealComplete(true)}
      />
      <h1 className="loading-accessible-title">Melvin S Moses</h1>
      <div className="loading-footer" aria-hidden="true">
        <span>{statusLabel}</span>
        <div className="loading-progress-track">
          <div className="loading-progress-fill" style={{ width: `${displayPercent}%` }} />
        </div>
        <span>{Math.round(displayPercent)}%</span>
      </div>
      <span className="loading-status" role="status" aria-live="polite">
        {deadlineReached
          ? "Opening portfolio"
          : percent >= 100
            ? "Experience ready"
            : `Loading portfolio, ${Math.round(percent)} percent`}
      </span>
    </div>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;

  let interval = setInterval(() => {
    if (percent < 90) {
      const rand = Math.round(Math.random() * 5) + 3;
      percent = Math.min(90, percent + rand);
      setLoading(percent);
    } else {
      clearInterval(interval);
    }
  }, 40);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent = Math.min(100, percent + 4);
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 10);
    });
  }
  return { loaded, percent, clear };
};
