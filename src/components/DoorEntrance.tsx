"use client";

import { useEffect, useRef, useState } from "react";

// Total normalised pixel-delta needed to fully open the doors.
// Mouse wheel (deltaMode 0): ~120px per notch → ~5 notches to open.
// Trackpad: continuous small deltas → ~1-2s of deliberate scrolling.
const WHEEL_TOTAL = 600;

export default function DoorEntrance() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const glowRef  = useRef<HTMLDivElement>(null);
  const crackRef = useRef<HTMLDivElement>(null);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const leftDoor = leftDoorRef.current;
    const rightDoor = rightDoorRef.current;
    const glow  = glowRef.current;
    const crack = crackRef.current;
    if (!container || !leftDoor || !rightDoor || !glow) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Lock page so the hero never moves while the door is open.
    // The page stays at scrollY=0 the entire time — no scroll-behind artifacts.
    document.body.style.overflow = "hidden";

    let accumulated    = 0;       // raw scroll delta bucket
    let targetProgress = 0;       // where the door should end up
    let liveProgress   = 0;       // smoothly interpolated value
    let fadeOutScheduled = false;
    let rafId = 0;

    // rAF loop — lerps liveProgress toward targetProgress each frame.
    // This decouples choppy wheel events from the actual transform.
    const triggerFade = () => {
      if (fadeOutScheduled) return;
      fadeOutScheduled = true;
      cleanup();
      document.body.style.overflow = "";
      container.style.transition = "opacity 0.35s ease";
      container.style.opacity    = "0";
      container.addEventListener("transitionend", () => setRemoved(true), { once: true });
    };

    const tick = () => {
      // Snap to 1 the moment targetProgress hits 1 — don't wait for lerp to converge.
      if (targetProgress >= 1) {
        liveProgress = 1;
      } else {
        liveProgress += (targetProgress - liveProgress) * 0.1;
      }

      if (prefersReduced) {
        container.style.opacity = String(1 - liveProgress);
      } else {
        leftDoor.style.transform  = `rotateY(${-105 * liveProgress}deg)`;
        rightDoor.style.transform = `rotateY(${105 * liveProgress}deg)`;
        glow.style.opacity        = String(0.5 * liveProgress);
        if (crack) crack.style.opacity = String(Math.max(0, 1 - liveProgress / 0.2));
      }

      if (liveProgress >= 1) {
        triggerFade();
      } else if (Math.abs(targetProgress - liveProgress) > 0.0005) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Normalise wheel delta to pixel units regardless of deltaMode.
    const normaliseDelta = (e: WheelEvent) => {
      if (e.deltaMode === 1) return e.deltaY * 30;  // line mode → px
      if (e.deltaMode === 2) return e.deltaY * 400; // page mode → px
      return e.deltaY;
    };

    const push = (px: number) => {
      if (fadeOutScheduled) return;
      accumulated    = Math.max(0, accumulated + px);
      targetProgress = Math.min(accumulated / WHEEL_TOTAL, 1);
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      push(normaliseDelta(e));
    };

    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const dy = touchY - e.touches[0].clientY;
      touchY = e.touches[0].clientY;
      push(dy * 1.5);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (["ArrowDown", " ", "PageDown"].includes(e.key)) {
        e.preventDefault();
        push(80);
      }
    };

    const cleanup = () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: false });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cleanup();
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, []);

  if (removed) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ perspective: "1200px" }}
      aria-hidden="true"
    >
      {/* Interior warm glow */}
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 40% 60% at 50% 50%, rgba(212,135,10,0.28) 0%, rgba(92,61,46,0.08) 55%, transparent 100%)",
        }}
      />

      {/* LEFT DOOR */}
      <div
        ref={leftDoorRef}
        className="absolute top-0 left-0 w-1/2 h-full"
        style={{
          transformOrigin: "left center",
          transformStyle: "preserve-3d",
          willChange: "transform",
          background: `linear-gradient(
            105deg,
            #3D2B1F 0%, #4A3328 14%, #5C3D2E 28%,
            #4A3328 42%, #3D2B1F 58%, #4A3328 72%,
            #5C3D2E 88%, #3D2B1F 100%
          )`,
        }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{
          opacity: 0.22,
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,200,140,0.1) 3px, rgba(255,200,140,0.1) 4px),
            repeating-linear-gradient(0.5deg, transparent, transparent 9px, rgba(0,0,0,0.1) 9px, rgba(0,0,0,0.1) 10px)
          `,
        }} />
        {/* Right-edge darkness */}
        <div className="absolute top-0 right-0 h-full w-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, rgba(0,0,0,0.45), transparent)" }} />
        {/* Brass handle */}
        <Handle side="right" />
      </div>

      {/* RIGHT DOOR */}
      <div
        ref={rightDoorRef}
        className="absolute top-0 right-0 w-1/2 h-full"
        style={{
          transformOrigin: "right center",
          transformStyle: "preserve-3d",
          willChange: "transform",
          background: `linear-gradient(
            75deg,
            #3D2B1F 0%, #5C3D2E 12%, #4A3328 26%,
            #5C3D2E 40%, #3D2B1F 56%, #4A3328 70%,
            #5C3D2E 86%, #3D2B1F 100%
          )`,
        }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{
          opacity: 0.22,
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,200,140,0.1) 3px, rgba(255,200,140,0.1) 4px),
            repeating-linear-gradient(-0.5deg, transparent, transparent 9px, rgba(0,0,0,0.1) 9px, rgba(0,0,0,0.1) 10px)
          `,
        }} />
        {/* Left-edge darkness */}
        <div className="absolute top-0 left-0 h-full w-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, rgba(0,0,0,0.45), transparent)" }} />
        {/* Brass handle */}
        <Handle side="left" />
        {/* Wordmark painted on door */}
        <div className="absolute" style={{ left: 44, top: "50%", transform: "translateY(-50%)" }}>
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
            fontWeight: 300,
            color: "#F5F0E8",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            opacity: 0.9,
          }}>
            barsito
          </div>
          <div style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.58rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#F5F0E8",
            opacity: 0.48,
            marginTop: 10,
          }}>
            57 Venn Street, Clapham
          </div>
        </div>
      </div>

      {/* Central light crack */}
      <div ref={crackRef} className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 pointer-events-none" style={{
        width: 3,
        background: "linear-gradient(to bottom, transparent 0%, rgba(212,135,10,0.5) 20%, rgba(245,166,35,0.6) 50%, rgba(212,135,10,0.5) 80%, transparent 100%)",
        filter: "blur(2px)",
        boxShadow: "0 0 10px 3px rgba(212,135,10,0.12)",
      }} />

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none" style={{ opacity: 0.36 }}>
        <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.55rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "#F5F0E8" }}>
          Scroll to enter
        </span>
        <div style={{ width: 1, height: 38, background: "linear-gradient(to bottom, rgba(245,240,232,0.5), transparent)" }} />
      </div>
    </div>
  );
}

function Handle({ side }: { side: "left" | "right" }) {
  return (
    <div className="absolute" style={{
      [side]: 18,
      top: "50%",
      transform: "translateY(-50%)",
    }}>
      <div style={{
        width: 10, height: 58, borderRadius: 5,
        background: "linear-gradient(160deg, #C8A44A 0%, #8B6914 40%, #D4AA50 60%, #9A7820 100%)",
        boxShadow: side === "right" ? "1px 2px 8px rgba(0,0,0,0.45)" : "-1px 2px 8px rgba(0,0,0,0.45)",
      }} />
      <div style={{
        width: 10, height: 10, borderRadius: "50%", marginTop: 5,
        background: "radial-gradient(circle at 35% 35%, #D4AA50, #8B6914)",
        boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
      }} />
    </div>
  );
}
