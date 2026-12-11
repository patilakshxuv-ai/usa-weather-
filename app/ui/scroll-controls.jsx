"use client";

import { useEffect, useState } from "react";

export default function ScrollControls() {
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const currentScroll = window.scrollY;
      const maximumScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setCanScrollUp(currentScroll > 80);
      setCanScrollDown(maximumScroll - currentScroll > 80);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(document.documentElement);

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      observer.disconnect();
    };
  }, []);

  return (
    <nav className="scroll-controls" aria-label="Page scroll navigation">
      <button
        type="button"
        aria-label="Scroll to top"
        title="Scroll to top"
        disabled={!canScrollUp}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
      <button
        type="button"
        aria-label="Scroll to bottom"
        title="Scroll to bottom"
        disabled={!canScrollDown}
        onClick={() =>
          window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "smooth",
          })
        }
      >
        ↓
      </button>
    </nav>
  );
}
