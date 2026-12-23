"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const FADE_DURATION_MS = 450;
const MAX_WAIT_MS = 8000;

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const dismissedRef = useRef(false);
  const hideTimerRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    if (progressRef.current) {
      progressRef.current.style.transform = "scaleX(1)";
    }
    setIsLeaving(true);
    document.body.style.overflow = "";

    hideTimerRef.current = window.setTimeout(() => {
      setIsVisible(false);
    }, FADE_DURATION_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const frame = window.requestAnimationFrame(dismiss);
      return () => window.cancelAnimationFrame(frame);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const fallbackTimer = window.setTimeout(dismiss, MAX_WAIT_MS);

    let cancelled = false;
    let rafId = 0;
    const video = videoRef.current;

    const syncProgress = () => {
      if (cancelled || dismissedRef.current) return;
      if (video && video.duration > 0 && Number.isFinite(video.duration)) {
        const ratio = Math.min(1, Math.max(0, video.currentTime / video.duration));
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${ratio})`;
        }
      }
      rafId = window.requestAnimationFrame(syncProgress);
    };

    if (video) {
      video.muted = true;
      if (video.ended) {
        dismiss();
      } else {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch((error: DOMException) => {
            if (!cancelled && error?.name !== "AbortError") {
              dismiss();
            }
          });
        }
        rafId = window.requestAnimationFrame(syncProgress);
      }
    }

    return () => {
      cancelled = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [dismiss, isVisible]);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`loading-screen${isLeaving ? " is-leaving" : ""}`}
      role="status"
      aria-label="Loading SAHIL Multimedia"
      aria-live="polite"
    >
      <div className="loading-screen-content">
        <div className="loading-screen-media">
          <video
            ref={videoRef}
            className="loading-screen-video"
            src="/videos/loading.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={dismiss}
            onError={dismiss}
          />
        </div>

        <div className="loading-screen-track" aria-hidden="true">
          <span ref={progressRef} className="loading-screen-bar" />
        </div>

        <p className="loading-screen-label">
          Loading<span className="loading-screen-dots" aria-hidden="true">...</span>
        </p>
      </div>

      <button
        type="button"
        className="loading-screen-skip"
        onClick={dismiss}
        aria-label="Skip intro video"
      >
        Skip
      </button>
    </div>
  );
}
