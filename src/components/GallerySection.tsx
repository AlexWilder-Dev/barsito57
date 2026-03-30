"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=85",
    alt: "Patatas bravas in a terracotta bowl",
    caption: "patatas bravas",
    rotate: -1,
    offsetY: 60,
    width: 320,
  },
  {
    src: "https://images.unsplash.com/photo-1600803907087-f56d462fd26b?auto=format&fit=crop&w=700&q=85",
    alt: "Jamón ibérico on a wooden stand",
    caption: "jamón ibérico",
    rotate: 0.8,
    offsetY: 130,
    width: 360,
  },
  {
    src: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=700&q=85",
    alt: "Two glasses of fino sherry backlit",
    caption: "fino en rama",
    rotate: -0.6,
    offsetY: 40,
    width: 320,
  },
  {
    src: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=700&q=85",
    alt: "Manchego with membrillo",
    caption: "manchego, membrillo",
    rotate: 1,
    offsetY: 110,
    width: 340,
  },
  {
    src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=700&q=85",
    alt: "The bar counter at Barsito",
    caption: "la barra",
    rotate: -0.8,
    offsetY: 70,
    width: 320,
  },
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85",
    alt: "Gambas al ajillo — king prawns in garlic oil",
    caption: "gambas al ajillo",
    rotate: 0.9,
    offsetY: 120,
    width: 350,
  },
  {
    src: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=85",
    alt: "Vermut de grifo poured over ice",
    caption: "vermut de grifo",
    rotate: -1.1,
    offsetY: 55,
    width: 320,
  },
];

// Total strip width minus viewport to get how far we need to scroll x.
// 7 cards avg 337px + 6 gaps 48px = ~2647px. We scroll within a 280vh pin.
const CARDS_TOTAL_W = 2647;
const VIEWPORT_EST  = 1440;
const SCROLL_X = -(CARDS_TOTAL_W - VIEWPORT_EST + 200);

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, SCROLL_X]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      style={{
        position: "relative",
        height: "280vh",
        backgroundColor: "var(--cream)",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* Top-left header — matches Stitch: wordmark + section label */}
        <div
          style={{
            position: "absolute",
            top: 44,
            left: "clamp(24px, 7%, 80px)",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.25rem",
              fontWeight: 300,
              color: "var(--charcoal)",
              letterSpacing: "-0.01em",
              lineHeight: 1,
            }}
          >
            barsito
          </div>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.55rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              margin: "6px 0 0",
            }}
          >
            La Galería
          </p>
        </div>

        {/* Scrolling card strip */}
        <motion.div
          style={{
            x,
            display: "flex",
            gap: 48,
            paddingLeft: "clamp(24px, 7%, 80px)",
            paddingRight: 120,
            alignItems: "flex-start",  // stagger heights via per-card marginTop
            height: "100%",
          }}
        >
          {photos.map((photo) => (
            <div
              key={photo.caption}
              style={{
                flexShrink: 0,
                width: photo.width,
                marginTop: photo.offsetY,
              }}
            >
              {/* Print-border frame — equal padding, clean white mount */}
              <div
                style={{
                  transform: `rotate(${photo.rotate}deg)`,
                  transition: "transform 0.5s cubic-bezier(0.25,0.1,0.25,1)",
                  backgroundColor: "#fff",
                  padding: "10px 10px 22px",
                  boxShadow:
                    "0 6px 30px rgba(44,36,32,0.13), 0 1px 4px rgba(44,36,32,0.06)",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.transform =
                    "rotate(0deg)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.transform =
                    `rotate(${photo.rotate}deg)`)
                }
              >
                <div
                  style={{
                    aspectRatio: "3/4",
                    overflow: "hidden",
                    width: "100%",
                  }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.6s ease",
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLImageElement).style.transform =
                        "scale(1.04)")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLImageElement).style.transform =
                        "scale(1)")
                    }
                  />
                </div>
              </div>

              {/* Caption */}
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  marginTop: 12,
                  paddingLeft: 2,
                }}
              >
                {photo.caption}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Amber progress track */}
        <div
          style={{
            position: "absolute",
            bottom: 44,
            left: "clamp(24px, 7%, 80px)",
            right: "clamp(24px, 7%, 80px)",
            height: 1,
            backgroundColor: "rgba(44,36,32,0.1)",
          }}
        >
          <motion.div
            style={{
              height: "100%",
              backgroundColor: "var(--amber)",
              opacity: 0.5,
              scaleX: scrollYProgress,
              transformOrigin: "left",
            }}
          />
        </div>
      </div>
    </section>
  );
}
