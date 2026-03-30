"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────

type FoodItem = { name: string; note?: string; desc?: string; price: string };
type WineItem = { name: string; region?: string; note?: string; glass?: string; bottle?: string };

// ─── Food Data ───────────────────────────────────────────────────────────────

const paraPicar: FoodItem[] = [
  { name: "Bread Basket", price: "£3" },
  { name: "Mixed Olives", price: "£3" },
  { name: "Gordal Marinated Olives", price: "£4" },
  { name: "Fresh Anchovies", note: "GF", price: "£6.5" },
  { name: "Kikos Fried Corn", price: "£3" },
  { name: "Marcona Almonds", price: "£4" },
];

const boards: FoodItem[] = [
  { name: "Jamón Ibérico de Recebo", desc: "Ham cured for 24 months", price: "£17" },
  { name: "Mixed Ibérico Meat Selection", desc: "Jamón Ibérico, Lomo, Chorizo, Salchichón Ibérico", price: "£16" },
  { name: "Mixed Cheese Selection", note: "V", desc: "Manchego semi-mature & curado, Smoked Tetilla, Valdeón blue, quince paste & breadsticks", price: "£16" },
  { name: "Mixed Cheese & Meat Board", desc: "All of the above", price: "£17" },
  { name: "Jamón Ibérico & Manchego Board", price: "£17" },
  { name: "Charcutería Selection", desc: "Jamón Serrano, Chorizo, Manchego, Piquillo Hummus, fresh anchovies & bread", price: "£18" },
];

const pintxos: FoodItem[] = [
  { name: "Fresh Smoked Sardine", desc: "fresh tomato, black olive & pipirana", price: "£8.5" },
  { name: "Mature Manchego & Anchovies del Cantábrico", price: "£8.5" },
];

const salads: FoodItem[] = [
  { name: "Barsito Rocket Salad", note: "V · GF", desc: "rocket, grapes, walnut, blue cheese & vinaigrette", price: "£9.5" },
  { name: "Tomatoes & Manchego Salad", note: "V · GF", price: "£9.5" },
];

const tapasItems: FoodItem[] = [
  { name: "Patatas Bravas", note: "V", desc: "homemade brava sauce & aioli", price: "£6.5" },
  { name: "Sourdough with fresh tomato", note: "V", price: "£6.5" },
  { name: "Artichoke Hearts & Piquillo Hummus", note: "V", price: "£7.5" },
  { name: "Padrón Peppers", note: "V · GF", price: "£7" },
  { name: "Chickpeas with Spinach", note: "V", price: "£8" },
  { name: "Aubergine with honey", note: "V", price: "£8.5" },
  { name: "Steamed Broccoli", note: "GF", desc: "sesame oil, garlic & chilli", price: "£7" },
  { name: "Tortilla de Patata", note: "V · GF", desc: "Spanish omelette", price: "£8" },
  { name: "Meatballs in Tomato Sauce", price: "£9" },
  { name: "Spicy Chorizo", note: "GF", desc: "cooked in wine reduction", price: "£8" },
  { name: "Carrillada Ibérica", desc: "slow-braised Iberian pork cheek in Pedro Ximénez, with potatoes", price: "£9.5" },
  { name: "Beef Tenderloin Medallion", note: "GF", desc: "sweet potato chips & chimichurri", price: "£18" },
  { name: "Langostino al Ajillo", note: "GF", desc: "king prawns in garlic sauce", price: "£10" },
  { name: "Calamares Fritos", desc: "crispy squid, lemon & chilli aioli", price: "£9" },
  { name: "Boquerones Fritos", desc: "whitebait", price: "£8.5" },
  { name: "Pulpo a la Gallega", note: "GF", desc: "octopus on potato bed, paprika, olive oil & sea salt", price: "£16" },
  { name: "Arroz Negro", desc: "paella rice, squid ink, calamares & king prawns", price: "£14" },
];

const croquetas: FoodItem[] = [
  { name: "Ibérico Ham", price: "£7.5" },
  { name: "Cocido — chicken & beef", price: "£7" },
  { name: "Spinach & Goat Cheese", note: "V", price: "£8" },
  { name: "Mushroom", note: "V", price: "£7" },
];

// ─── Wine Data ────────────────────────────────────────────────────────────────

const whitesWine: WineItem[] = [
  { name: "Espeto Blanco", region: "Verdejo / Macabeo · DO Castilla", note: "Fruit-forward with attractive notes of lemon", glass: "£7.00", bottle: "£26.00" },
  { name: "Colegiata Blanco", region: "Malvasia · Toro", note: "Clean, fresh, crispy with delicate notes of green apple", glass: "£7.50", bottle: "£27.00" },
  { name: "Monpas Chardonnay", region: "Organic", note: "Silky-smooth and buttery", glass: "£7.75", bottle: "£28.00" },
  { name: "Inurrieta Orquídea", region: "Sauvignon Blanc · Navarra", note: "Complex floral aromas, refreshing finish", glass: "£8.00", bottle: "£29.00" },
  { name: "Pazo de Ulloa", region: "Godello, Treixadura & Albariño · DO Monterrei", note: "Rich and intense, lovely freshness with long buttery finish", glass: "£8.50", bottle: "£30.00" },
  { name: "Paso a Paso Organic", region: "Verdejo · La Mancha", note: "Expressive notes of pear and white flowers", glass: "£8.75", bottle: "£31.00" },
  { name: "Txakoli Bidaia", region: "DO Basque Country", note: "Fine elegant bubbles, aromas of green apple & grapes", glass: "£9.00", bottle: "£33.00" },
  { name: "Muga Blanco", region: "Viura / Malvasia · Rioja", note: "Lively and powerful dry wine with good structure", glass: "£9.50", bottle: "£35.00" },
  { name: "Valtea Albariño", region: "DO Rías Baixas", note: "Gentle floral notes, ripe stone fruit flavours", bottle: "£39.00" },
];

const sparklingWine: WineItem[] = [
  { name: "Flama D'Or Cava Brut", note: "Delicate and rich aroma, fresh and fruity", glass: "£7.75", bottle: "£30.00" },
  { name: "Flama D'Or Cava Rosado", note: "Bright rosehip colour, redolent of raspberries", glass: "£7.75", bottle: "£30.00" },
];

const roseWine: WineItem[] = [
  { name: "Espeto Rosado", region: "Bobal / Tempranillo · La Mancha", glass: "£7.50", bottle: "£27.00" },
  { name: "Tarima Rosado", region: "Monastrell · DO Alicante", note: "Blush, light and refreshing", glass: "£8.50", bottle: "£29.00" },
  { name: "Muga Rosado", region: "Garnacha & Viura · Rioja", note: "Well-integrated acidity, volume and balanced fruit", bottle: "£30.00" },
];

const redWine: WineItem[] = [
  { name: "Espeto Tinto", region: "Castilla", note: "Bright purple with aromas of cherry, blackcurrant and dark chocolate", glass: "£7.00", bottle: "£26.00" },
  { name: "Tarima", region: "Monastrell · Alicante", note: "Blueberry and black raspberry fruit aromas", glass: "£7.50", bottle: "£27.00" },
  { name: "Monpas Syrah", region: "Organic", note: "Hints of black olive leading to rich flavours of black fruits and spice", glass: "£7.80", bottle: "£28.00" },
  { name: "Inurrieta Norte", region: "Merlot · Cabernet Sauvignon · Navarra", note: "Intense flavours of blackcurrant and cranberries with spice", glass: "£8.00", bottle: "£29.00" },
  { name: "Las Dos Ces Tinto", region: "Bobal Organic", note: "Very fresh, round and easy drinking. Cherries, herbaceous notes and spice", glass: "£8.25", bottle: "£29.50" },
  { name: "Paso a Paso", region: "Tempranillo · DO La Mancha", note: "Assertive aromas of red berry with a spicy note", glass: "£8.50", bottle: "£30.00" },
  { name: "Cerro Añón Crianza", region: "Tempranillo · Garnacha · Graciano · Rioja", note: "Intense dark red fruit with a touch of spice", glass: "£9.50", bottle: "£32.00" },
  { name: "La Planta", region: "Ribera del Duero · Tinto Fino", note: "Elegant and powerful, wild cherry with velvety tannins", glass: "£10.00", bottle: "£35.00" },
  { name: "Volver", region: "Tempranillo · DO La Mancha", note: "Black currants, black cherries, pepper and liquorice", bottle: "£37.00" },
  { name: "Cerro Añón Gran Reserva 2016", note: "Delicious, unique, full-bodied Rioja", bottle: "£39.00" },
];

const sherries: WineItem[] = [
  { name: "La Goya Manzanilla", note: "Tangy, yeasty & salty with a savoury nutty finish", glass: "£5.50" },
  { name: "Fino Delgado Zuleta", note: "Light in body, dry and delicate", glass: "£5.50" },
  { name: "Amontillado Delgado Zuleta", note: "Deep in colour, richer and nuttier", glass: "£6.50" },
  { name: "Crema Delgado Zuleta", note: "Smooth and richly sweet on the palate", glass: "£6.50" },
  { name: "Pedro Ximénez Delgado Zuleta", note: "Very sweet and delicious", glass: "£7.00" },
  { name: "Moscatel de la Marina", region: "E. Mendoza · Alicante", note: "Light, juicy and fresh", glass: "£6.50" },
  { name: "Palo Cortado Monteagudo", note: "Bright amber, coffee and wood aromas", glass: "£7.50" },
];

const housePouring: FoodItem[] = [
  { name: "Fino en rama", price: "£6 / copa" },
  { name: "Vermut de grifo", price: "£7" },
  { name: "Txakoli", price: "£8 / copa" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

const rowBase: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  padding: "10px 0",
  borderBottom: "1px solid rgba(245,240,232,0.07)",
  gap: 16,
};

function FoodRow({ item }: { item: FoodItem }) {
  return (
    <div style={rowBase}>
      <div style={{ flex: 1 }}>
        <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(245,240,232,0.9)" }}>
          {item.name}
        </span>
        {item.note && (
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.58rem", letterSpacing: "0.08em", color: "rgba(212,135,10,0.6)", marginLeft: 7 }}>
            {item.note}
          </span>
        )}
        {item.desc && (
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", fontWeight: 300, color: "rgba(245,240,232,0.38)", marginTop: 2, lineHeight: 1.5 }}>
            {item.desc}
          </p>
        )}
      </div>
      <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.82rem", fontWeight: 300, color: "rgba(212,135,10,0.85)", whiteSpace: "nowrap", paddingTop: 1 }}>
        {item.price}
      </span>
    </div>
  );
}

function WineRow({ item }: { item: WineItem }) {
  return (
    <div style={rowBase}>
      <div style={{ flex: 1 }}>
        <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(245,240,232,0.9)" }}>
          {item.name}
        </span>
        {item.region && (
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.68rem", fontWeight: 300, color: "rgba(245,240,232,0.38)", marginTop: 1 }}>
            {item.region}
          </p>
        )}
        {item.note && (
          <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "0.72rem", color: "rgba(245,240,232,0.3)", marginTop: 2, lineHeight: 1.5 }}>
            {item.note}
          </p>
        )}
      </div>
      <div style={{ display: "flex", gap: 16, paddingTop: 1, whiteSpace: "nowrap" }}>
        {item.glass && (
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.78rem", fontWeight: 300, color: "rgba(212,135,10,0.7)" }}>
            {item.glass}
          </span>
        )}
        {item.bottle && (
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.78rem", fontWeight: 300, color: "rgba(212,135,10,0.85)" }}>
            {item.bottle}
          </span>
        )}
      </div>
    </div>
  );
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.54rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(245,240,232,0.28)", marginTop: 36, marginBottom: 2 }}>
      {children}
    </p>
  );
}

// ─── Tab content ──────────────────────────────────────────────────────────────

function TabParaPicar() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px, 6%, 80px)" }}>
      <div>
        <SubLabel>Para Picar</SubLabel>
        {paraPicar.map(i => <FoodRow key={i.name} item={i} />)}
        <SubLabel>Pintxos — 2 pieces per board</SubLabel>
        {pintxos.map(i => <FoodRow key={i.name} item={i} />)}
        <SubLabel>Ensaladas</SubLabel>
        {salads.map(i => <FoodRow key={i.name} item={i} />)}
        <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "0.72rem", color: "rgba(245,240,232,0.22)", marginTop: 10 }}>
          Ask for vegan options
        </p>
      </div>
      <div>
        <SubLabel>Boards — perfect for sharing</SubLabel>
        {boards.map(i => <FoodRow key={i.name} item={i} />)}
      </div>
    </div>
  );
}

function TabTapas() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px, 6%, 80px)" }}>
      <div>
        <SubLabel>Tapas</SubLabel>
        {tapasItems.slice(0, 8).map(i => <FoodRow key={i.name} item={i} />)}
        <SubLabel>Croquetas — 4 pieces · gluten, milk & egg</SubLabel>
        {croquetas.map(i => <FoodRow key={i.name} item={i} />)}
      </div>
      <div>
        <SubLabel>&nbsp;</SubLabel>
        {tapasItems.slice(8).map(i => <FoodRow key={i.name} item={i} />)}
      </div>
    </div>
  );
}

function TabVinos() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px, 6%, 80px)" }}>
      <div>
        {/* Column header */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, marginBottom: 4 }}>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.54rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(245,240,232,0.25)" }}>175ml</span>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.54rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(245,240,232,0.25)" }}>Bottle</span>
        </div>
        <SubLabel>Blanco</SubLabel>
        {whitesWine.map(i => <WineRow key={i.name} item={i} />)}
        <SubLabel>Espumoso</SubLabel>
        {sparklingWine.map(i => <WineRow key={i.name} item={i} />)}
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, marginBottom: 4 }}>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.54rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(245,240,232,0.25)" }}>175ml</span>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.54rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(245,240,232,0.25)" }}>Bottle</span>
        </div>
        <SubLabel>Rosado</SubLabel>
        {roseWine.map(i => <WineRow key={i.name} item={i} />)}
        <SubLabel>Tinto</SubLabel>
        {redWine.map(i => <WineRow key={i.name} item={i} />)}
      </div>
    </div>
  );
}

function TabJerez() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(24px, 6%, 80px)" }}>
      <div>
        <SubLabel>Jerez — Sherries</SubLabel>
        {sherries.map(i => <WineRow key={i.name} item={i} />)}
      </div>
      <div>
        <SubLabel>De la Casa</SubLabel>
        {housePouring.map(i => <FoodRow key={i.name} item={i} />)}
        <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "0.8rem", color: "rgba(245,240,232,0.22)", marginTop: 32, lineHeight: 1.8 }}>
          All sherries served chilled.<br />
          Ask your waiter for our seasonal cocktails.
        </p>
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

const TABS = [
  { id: "picar",  label: "Para Picar" },
  { id: "tapas",  label: "Tapas"      },
  { id: "vinos",  label: "Vinos"      },
  { id: "jerez",  label: "Jerez"      },
] as const;

type TabId = typeof TABS[number]["id"];

export default function MenuSection() {
  const [active, setActive] = useState<TabId>("picar");

  return (
    <section
      id="menu"
      style={{
        backgroundColor: "var(--menu-bg)",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        padding: "clamp(48px, 8vw, 100px) clamp(24px, 7%, 120px) 0",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1200px", width: "100%", margin: "0 auto", display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>

        {/* Header + tabs */}
        <div style={{ flexShrink: 0, marginBottom: 40 }}>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.58rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(212,135,10,0.65)", marginBottom: 28 }}>
            La Carta
          </p>

          {/* Tab bar */}
          <div style={{ display: "flex", gap: "clamp(20px, 4%, 48px)", borderBottom: "1px solid rgba(245,240,232,0.08)", paddingBottom: 0 }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.78rem",
                  fontWeight: 300,
                  letterSpacing: "0.04em",
                  color: active === tab.id ? "rgba(245,240,232,0.9)" : "rgba(245,240,232,0.35)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "0 0 14px",
                  position: "relative",
                  transition: "color 0.25s ease",
                }}
              >
                {tab.label}
                {active === tab.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    style={{
                      position: "absolute",
                      bottom: -1,
                      left: 0,
                      right: 0,
                      height: 1,
                      backgroundColor: "var(--amber)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable content */}
        <div style={{ flex: 1, overflowY: "auto", paddingBottom: 48, scrollbarWidth: "none" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {active === "picar" && <TabParaPicar />}
              {active === "tapas" && <TabTapas />}
              {active === "vinos" && <TabVinos />}
              {active === "jerez" && <TabJerez />}
            </motion.div>
          </AnimatePresence>

          {/* Footer note */}
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.6rem", color: "rgba(245,240,232,0.18)", marginTop: 48, lineHeight: 1.7, textAlign: "center" }}>
            For specials of the day please check the blackboard · Allergy advice: please consult your waiter
          </p>
        </div>

      </div>
    </section>
  );
}
