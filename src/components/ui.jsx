import { useEffect } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { C } from "../utils/colors";

// ─── Carrega as fontes do Google uma única vez ───
export function FontLoader() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Cormorant+Garamond:wght@300;400;500&family=Bebas+Neue&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
  return null;
}

// ─── Wrapper de animação scroll-reveal ───
export function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Tag de seção com traço dourado ───
export function SectionTag({ children, center = false }) {
  return (
    <p
      style={{
        fontFamily: "'Bebas Neue', sans-serif",
        letterSpacing: "6px",
        color: C.gold,
        fontSize: "0.78rem",
        marginBottom: "14px",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        justifyContent: center ? "center" : "flex-start",
      }}
    >
      <span
        style={{ display: "inline-block", width: 28, height: 1, background: C.gold }}
      />
      {children}
    </p>
  );
}

// ─── Linha divisória dourada ───
export function GoldLine() {
  return (
    <div
      style={{
        width: "100%",
        height: 1,
        background: `linear-gradient(to right, transparent, ${C.gold}, transparent)`,
        opacity: 0.18,
      }}
    />
  );
}
