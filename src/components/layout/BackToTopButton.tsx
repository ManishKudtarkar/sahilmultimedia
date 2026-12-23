"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTopButton() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      Back to top <ArrowUp size={14} aria-hidden="true" />
    </button>
  );
}
