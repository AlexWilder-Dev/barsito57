"use client";

import { useEffect, useState } from "react";

type NavTheme = "light" | "dark";

const NAV_LINKS = [
  { label: "story",   id: "story"   },
  { label: "menu",    id: "menu"    },
  { label: "gallery", id: "gallery" },
  { label: "find us", id: "find-us" },
];

export default function Nav() {
  const [theme, setTheme] = useState<NavTheme>("light");

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const storyEl = document.getElementById("story");
      const menuEl  = document.getElementById("menu");

      if (storyEl && menuEl) {
        const storyTop   = storyEl.offsetTop;
        const menuTop    = menuEl.offsetTop;
        const menuBottom = menuTop + menuEl.offsetHeight;

        if (y < storyTop)    setTheme("light"); // dark hero / door
        else if (y < menuTop)    setTheme("dark");  // cream story
        else if (y < menuBottom) setTheme("light"); // dark menu
        else                     setTheme("dark");  // cream gallery / find-us
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const color  = theme === "light" ? "var(--cream)"    : "var(--charcoal)";
  const shadow = theme === "light" ? "0 1px 4px rgba(0,0,0,0.4)" : "none";

  return (
    <nav
      aria-label="Main navigation"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "color 0.3s ease",
      }}
    >
      <a
        href="#"
        onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.4rem",
          fontWeight: 300,
          color,
          textDecoration: "none",
          letterSpacing: "-0.01em",
          textShadow: shadow,
          transition: "color 0.3s, text-shadow 0.3s",
        }}
      >
        barsito
      </a>

      <div style={{ display: "flex", gap: 36 }}>
        {NAV_LINKS.map(({ label, id }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => handleClick(e, id)}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.65rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color,
              textDecoration: "none",
              opacity: 0.85,
              textShadow: shadow,
              transition: "opacity 0.2s, color 0.3s, text-shadow 0.3s",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = "1")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = "0.85")}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
