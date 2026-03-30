"use client";

import { useScroll } from "framer-motion";
import { motion } from "framer-motion";

// Desktop-only: a thin amber line that "pours" down the right margin as you scroll.
// Tied to overall page scroll progress via stroke-dashoffset technique.
export default function SherryPour() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      <style>{`
        @media (max-width: 1023px) { .sherry-pour { display: none !important; } }
      `}</style>
      <div
        className="sherry-pour"
        aria-hidden="true"
        style={{
          position: "fixed",
          right: 24,
          top: 0,
          bottom: 0,
          width: 3,
          zIndex: 30,
          pointerEvents: "none",
        }}
      >
        <svg
          width="3"
          height="100%"
          viewBox="0 0 3 1000"
          preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        >
          {/* Faint track */}
          <line
            x1="1.5" y1="0" x2="1.5" y2="1000"
            stroke="rgba(212,135,10,0.1)"
            strokeWidth="2"
          />
          {/* Animated pour */}
          <motion.line
            x1="1.5" y1="0" x2="1.5" y2="1000"
            stroke="rgba(212,135,10,0.45)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: scrollYProgress }}
          />
        </svg>
      </div>
    </>
  );
}
