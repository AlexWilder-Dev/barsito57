"use client";

import { motion } from "framer-motion";

const LEAFLET_MAP = `<!DOCTYPE html>
<html><head>
<meta charset="utf-8"/>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<style>
  body,html,#map{margin:0;padding:0;width:100%;height:100%}
  .leaflet-tile{filter:sepia(0.3) saturate(0.7) brightness(0.95)}
  .leaflet-control-attribution{font-size:8px;opacity:0.4;background:transparent!important}
  .leaflet-attribution-flag{display:none}
</style>
</head><body>
<div id="map"></div>
<script>
  var map = L.map('map',{
    zoomControl:false,scrollWheelZoom:false,
    dragging:false,touchZoom:false,
    doubleClickZoom:false,keyboard:false
  }).setView([51.4583,-0.1328],17);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);
  var icon=L.divIcon({
    html:'<div style="width:12px;height:12px;border-radius:50%;background:#D4870A;box-shadow:0 0 0 5px rgba(212,135,10,0.22),0 2px 8px rgba(0,0,0,0.3)"></div>',
    iconSize:[12,12],iconAnchor:[6,6],className:''
  });
  L.marker([51.4583,-0.1328],{icon:icon}).addTo(map);
</script>
</body></html>`;

export default function FindUsSection() {
  return (
    <section
      id="find-us"
      style={{
        backgroundColor: "var(--cream)",
        padding: "clamp(80px, 12vw, 140px) clamp(24px, 7%, 120px)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "55fr 45fr",
            gap: "clamp(32px, 7%, 80px)",
            alignItems: "start",
          }}
        >
          {/* Left: map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div style={{ aspectRatio: "4/3", borderRadius: "4px", overflow: "hidden" }}>
              <iframe
                srcDoc={LEAFLET_MAP}
                style={{ width: "100%", height: "100%", border: "none", display: "block" }}
                title="Barsito 57 — 57 Venn Street, Clapham"
              />
            </div>
          </motion.div>

          {/* Right: practical info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ paddingTop: "8px" }}
          >
            {/* Section label */}
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.6rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                marginBottom: "40px",
              }}
            >
              Cómo Llegar
            </p>

            {/* Info blocks */}
            {[
              {
                label: "Address",
                content: (
                  <>
                    57 Venn Street
                    <br />
                    Clapham Common
                    <br />
                    London SW4 0BD
                  </>
                ),
              },
              {
                label: "Hours",
                content: (
                  <>
                    Tue — Thu · 17:00 — late
                    <br />
                    Fri — Sat · 12:00 — late
                    <br />
                    Sun · 12:00 — 22:00
                    <br />
                    <span style={{ opacity: 0.55 }}>Closed Monday</span>
                  </>
                ),
              },
              {
                label: "Nearest Tube",
                content: (
                  <>
                    Clapham Common (Northern line)
                    <br />
                    5 minutes on foot
                  </>
                ),
              },
            ].map(({ label, content }) => (
              <div key={label} style={{ marginBottom: "32px" }}>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.58rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    marginBottom: "8px",
                  }}
                >
                  {label}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.9rem",
                    fontWeight: 300,
                    color: "var(--charcoal)",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {content}
                </p>
              </div>
            ))}

            {/* Contact links */}
            <div style={{ marginTop: "40px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { text: "Reservations", href: "#" },
                { text: "hello@barsito57.co.uk", href: "mailto:hello@barsito57.co.uk" },
              ].map(({ text, href }) => (
                <a
                  key={text}
                  href={href}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontSize: "0.95rem",
                    color: "var(--charcoal)",
                    opacity: 0.65,
                    textDecoration: "underline",
                    textDecorationColor: "rgba(44,36,32,0.2)",
                    textUnderlineOffset: "4px",
                    textDecorationThickness: "1px",
                    transition: "opacity 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLAnchorElement).style.opacity = "1")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLAnchorElement).style.opacity = "0.65")
                  }
                >
                  {text}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Footer signature + copyright */}
        <div
          style={{
            marginTop: "clamp(80px, 10vw, 120px)",
            paddingTop: "40px",
            borderTop: "1px solid rgba(44,36,32,0.1)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.8rem",
              fontWeight: 300,
              color: "var(--charcoal)",
              opacity: 0.5,
              letterSpacing: "-0.02em",
            }}
          >
            barsito
          </span>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.65rem",
              color: "var(--text-muted)",
              opacity: 0.6,
            }}
          >
            © 2024 Barsito 57. All rights reserved.
          </span>
        </div>
      </div>
    </section>
  );
}
