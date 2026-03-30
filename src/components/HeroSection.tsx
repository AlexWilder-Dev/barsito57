"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle zoom as hero scrolls off — starts at 1.0, ends at 1.08.
  // objectFit:cover ensures no edge gaps at any scale.
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{ height: "100vh", position: "relative", overflow: "hidden", backgroundColor: "#2C2420" }}
    >
      {/* Background image with parallax */}
      <motion.div
        style={{
          scale,
          y,
          position: "absolute",
          inset: 0,
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80"
          alt=""
          aria-hidden="true"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            filter: "brightness(0.6) saturate(0.85)",
          }}
        />
      </motion.div>

      {/* Gradient overlay for text legibility */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(44,36,32,0.75) 0%, rgba(44,36,32,0.15) 65%, transparent 100%)",
        }}
      />

      {/* Headline — lower-left, editorial */}
      <div
        style={{
          position: "absolute",
          bottom: "14%",
          left: "7%",
          maxWidth: 620,
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.8rem, 5.5vw, 5.5rem)",
            fontWeight: 300,
            color: "var(--cream)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            margin: "0 0 20px",
          }}
        >
          a neighbourhood bar
          <br />
          in the spanish
          <br />
          tradition.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.85rem",
            fontWeight: 300,
            color: "var(--cream)",
            opacity: 0.7,
            letterSpacing: "0.02em",
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          Sharing plates, fino sherry, and house vermouth since 2019.
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: 0.4,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.55rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--cream)",
          }}
        >
          scroll
        </span>
        <div
          style={{
            width: 1,
            height: 36,
            background: "linear-gradient(to bottom, rgba(245,240,232,0.6), transparent)",
          }}
        />
      </div>
    </section>
  );
}
