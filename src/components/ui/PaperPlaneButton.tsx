"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "idle" | "folding" | "flying" | "sent" | "returning";

export interface PaperPlaneButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  sentLabel?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  shouldAnimate?: () => boolean;
  ariaLabel?: string;
  tone?: "purple" | "light";
}

function PaperPlaneIcon({ tone }: { tone: "purple" | "light" }) {
  const isLight = tone === "light";

  return (
    <svg
      className="pp-plane-svg"
      viewBox="0 0 64 56"
      fill="none"
      aria-hidden="true"
    >
      {/* Left upper wing */}
      <path
        d="M4 26L60 4L38 52L28 33L4 26Z"
        fill={isLight ? "#FFFFFF" : "#4A168F"}
      />
      {/* Right shadowed fold */}
      <path
        d="M60 4L28 33L38 52L60 4Z"
        fill={isLight ? "#E9D5FF" : "#6E23C4"}
      />
      {/* Inner crease highlight */}
      <path
        d="M60 4L28 33L22 44L32 37L60 4Z"
        fill={isLight ? "#C4B5FD" : "#2D0C5A"}
        fillOpacity={isLight ? 0.72 : 0.85}
      />
      {/* Subtle orange brand edge glint */}
      <path
        d="M60 4L38 52"
        stroke="#F15A24"
        strokeWidth="1.5"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function PaperPlaneButton({
  children,
  className = "",
  href,
  type = "button",
  disabled = false,
  sentLabel = "Sent",
  onClick,
  shouldAnimate,
  ariaLabel,
  tone = "purple",
}: PaperPlaneButtonProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const timersRef = useRef<number[]>([]);
  const router = useRouter();
  const pathname = usePathname();

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const schedule = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timersRef.current.push(id);
  }, []);

  const triggerAction = useCallback(() => {
    if (!href) return;

    if (
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("http://") ||
      href.startsWith("https://")
    ) {
      window.location.href = href;
      return;
    }

    if (href !== pathname) {
      router.push(href);
    }
  }, [href, pathname, router]);

  function handleClick(event: MouseEvent<HTMLElement>) {
    if (disabled) {
      event.preventDefault();
      return;
    }

    // Allow modifier / middle clicks to behave like normal links
    if (
      href &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
    ) {
      return;
    }

    onClick?.(event);

    if (event.defaultPrevented || phase !== "idle") {
      event.preventDefault();
      return;
    }

    if (shouldAnimate && !shouldAnimate()) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (href && !href.startsWith("mailto:") && !href.startsWith("tel:")) {
        event.preventDefault();
        triggerAction();
      }
      return;
    }

    if (href) {
      event.preventDefault();
    }

    clearTimers();
    const isRouteNav = Boolean(
      href &&
        !href.startsWith("mailto:") &&
        !href.startsWith("tel:") &&
        !href.startsWith("http://") &&
        !href.startsWith("https://") &&
        href !== pathname
    );

    // 1. Fold button into triangular paper plane
    setPhase("folding");

    // 2. Bank & launch paper plane up-right
    schedule(() => setPhase("flying"), 240);

    // 3. Reveal confirmation ("✓ Sent" / custom sentLabel)
    schedule(() => setPhase("sent"), 640);

    if (isRouteNav) {
      // Navigate briskly once confirmation flashes in
      schedule(() => triggerAction(), 820);
      // Reset gracefully if navigation stays on screen
      schedule(() => setPhase("returning"), 1850);
      schedule(() => setPhase("idle"), 2200);
    } else {
      // Full reference cycle for submit buttons, mailto, or same-page buttons
      if (href) {
        schedule(() => triggerAction(), 700);
      }
      schedule(() => setPhase("returning"), 1950);
      schedule(() => setPhase("idle"), 2320);
    }
  }

  const isBusy = phase !== "idle";

  const visualContent = (
    <>
      {/* Layout-preserving invisible copy matches exact button box */}
      <span className={`pp-sizer ${className}`} aria-hidden="true">
        {children}
      </span>

      {/* Idle & fading-back button face */}
      <motion.span
        className={`pp-face ${className}`}
        initial={false}
        animate={
          phase === "idle"
            ? { opacity: 1, scaleX: 1, scaleY: 1, borderRadius: undefined }
            : phase === "folding"
              ? {
                  opacity: 0,
                  scaleX: 0.28,
                  scaleY: 0.42,
                }
              : phase === "returning"
                ? { opacity: 1, scaleX: 1, scaleY: 1 }
                : { opacity: 0, scaleX: 0.25, scaleY: 0.25 }
        }
        transition={{
          duration: phase === "returning" ? 0.34 : 0.24,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>

      {/* Folded paper airplane that morphs in and launches diagonally up-right */}
      <AnimatePresence>
        {(phase === "folding" || phase === "flying") && (
          <motion.span
            key="plane"
            className="pp-plane-layer"
            initial={{ opacity: 0, scale: 0.42, x: 0, y: 4, rotate: -22 }}
            animate={
              phase === "folding"
                ? { opacity: 1, scale: 0.92, x: 0, y: 0, rotate: -14 }
                : { opacity: 0, scale: 0.62, x: 96, y: -74, rotate: 14 }
            }
            exit={{ opacity: 0 }}
            transition={
              phase === "folding"
                ? { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.46, ease: [0.32, 0, 0.22, 1] }
            }
            aria-hidden="true"
          >
            <PaperPlaneIcon tone={tone} />
          </motion.span>
        )}
      </AnimatePresence>

      {/* Crisp confirmation badge ("✓ Sent") */}
      <AnimatePresence>
        {phase === "sent" && (
          <motion.span
            key="sent"
            className={`pp-sent pp-sent-${tone}`}
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
          >
            <Check size={16} strokeWidth={2.6} aria-hidden="true" />
            <span>{sentLabel}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={`pp-root${isBusy ? " is-animating" : ""}`}
        aria-label={ariaLabel}
        aria-busy={isBusy || undefined}
      >
        {visualContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`pp-root${isBusy ? " is-animating" : ""}`}
      aria-label={ariaLabel}
      aria-busy={isBusy || undefined}
    >
      {visualContent}
    </button>
  );
}
