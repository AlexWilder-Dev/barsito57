"use client";

import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section
      id="story"
      style={{
        backgroundColor: "var(--cream)",
        padding: "clamp(80px, 12vw, 160px) clamp(24px, 7%, 120px)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(40px, 8%, 100px)",
          alignItems: "center",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        {/* Left: image — triggers when 30% in view */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ position: "relative", aspectRatio: "4/5", overflow: "hidden" }}
        >
          <img
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80"
            alt="A glass of fino sherry backlit by warm light"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </motion.div>

        {/* Right: copy — staggered after image */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.6rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--terracotta)",
              opacity: 0.8,
              marginBottom: 28,
            }}
          >
            La Historia
          </p>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 3.5vw, 3.2rem)",
              fontWeight: 300,
              color: "var(--charcoal)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              margin: "0 0 28px",
            }}
          >
            Every evening on Venn Street starts the same way.
          </h2>

          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "1rem",
              fontWeight: 300,
              color: "var(--charcoal)",
              lineHeight: 1.75,
              opacity: 0.8,
            }}
          >
            <p style={{ margin: "0 0 20px" }}>
              We opened in 2019 because Clapham deserved a proper Spanish
              bar — not a theme, not a brand, but a place with a marble
              counter and Manzanilla on tap. The kind of bar you go to
              twice in one day.
            </p>
            <p style={{ margin: 0 }}>
              Come in the afternoon for a glass and the jamón. Come back
              at nine when it gets loud.
            </p>
          </div>

          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "0.95rem",
              color: "var(--charcoal)",
              opacity: 0.5,
              marginTop: 40,
            }}
          >
            Marco &amp; Lucia, Barsito 57
          </p>
        </motion.div>
      </div>
    </section>
  );
}
