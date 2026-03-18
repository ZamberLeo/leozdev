"use client";
/* ══════════════════════════════════════════════════════════
   COMING SOON — leozdev.com
   Página pública enquanto o portfólio é construído.
   Design: Soft Midnight · accent #5A59AB
══════════════════════════════════════════════════════════ */
import { useState, useEffect } from "react";

/* ── Partículas de estrelas ─────────────────────────────── */
const STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 1.5 + 0.5,
  opacity: Math.random() * 0.5 + 0.2,
  delay: Math.random() * 4,
}));

/* ── Links sociais ──────────────────────────────────────── */
const SOCIALS = [
  { label: "GitHub",   href: "https://github.com/leozamberlan",        icon: "GH" },
  { label: "LinkedIn", href: "https://linkedin.com/in/leozamberlan",   icon: "LI" },
  { label: "Email",    href: "mailto:leozamberlan66@gmail.com",         icon: "✉" },
];

export default function ComingSoon() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Pequeno delay para ativar animação de entrada
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
      style={{ background: "#080b18" }}
    >

      {/* ── Estrelas de fundo ──────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {STARS.map((s) => (
          <div
            key={s.id}
            className="absolute rounded-full"
            style={{
              left:    `${s.x}%`,
              top:     `${s.y}%`,
              width:   `${s.size}px`,
              height:  `${s.size}px`,
              background: "#dde4f7",
              opacity: s.opacity,
              animation: `twinkle ${2 + s.delay}s ease-in-out ${s.delay}s infinite alternate`,
            }}
          />
        ))}
      </div>

      {/* ── Nebula glows ──────────────────────────────────── */}
      <div
        className="absolute pointer-events-none"
        aria-hidden="true"
        style={{
          top: "-10%", left: "50%", transform: "translateX(-50%)",
          width: "700px", height: "700px", borderRadius: "50%",
          background: "radial-gradient(ellipse at center, rgba(90,89,171,0.12) 0%, rgba(90,89,171,0.03) 50%, transparent 70%)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        aria-hidden="true"
        style={{
          bottom: "-5%", right: "-5%",
          width: "400px", height: "400px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(114,112,196,0.07) 0%, transparent 65%)",
        }}
      />

      {/* ── Conteúdo principal ────────────────────────────── */}
      <main
        className="relative z-10 text-center max-w-xl mx-auto flex flex-col items-center"
        style={{
          opacity:   mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "opacity .8s ease, transform .8s ease",
        }}
      >
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 mb-10 px-4 py-[6px] rounded-full text-[10px] font-semibold tracking-[.14em] uppercase"
          style={{
            color:      "#9291d4",
            background: "rgba(90,89,171,0.09)",
            border:     "1px solid rgba(90,89,171,0.32)",
          }}
        >
          <span
            className="w-[5px] h-[5px] rounded-full"
            style={{
              background: "#5A59AB",
              animation:  "pulse-dot 2s ease-in-out infinite",
            }}
          />
          Em construção
        </div>

        {/* Nome */}
        <p
          className="text-[13px] font-semibold tracking-[.16em] uppercase mb-4"
          style={{ color: "#3d4f72" }}
        >
          Leonardo Zamberlan
        </p>

        {/* Título */}
        <h1
          className="font-display font-bold leading-[1.05] tracking-[-0.02em] mb-4"
          style={{
            fontSize:  "clamp(40px, 6vw, 68px)",
            color:     "#dde4f7",
          }}
        >
          Desenvolvedor de{" "}
          <span style={{ color: "#7270c4" }}>Universos</span>
        </h1>

        {/* Subtítulo */}
        <p
          className="font-display text-lg font-normal mb-6"
          style={{ color: "#8899bb" }}
        >
          Full-Stack Developer · Multi-Artist · IA Developer
        </p>

        {/* Descrição */}
        <p
          className="text-[15px] leading-[1.85] mb-12 max-w-md"
          style={{ color: "#3d4f72" }}
        >
          Algo grandioso está sendo construído aqui. Uma experiência digital que integra código, design, dados e arte.
          <br />
          <span style={{ color: "#445577" }}>Volte em breve.</span>
        </p>

        {/* Divisor orbital */}
        <div
          className="w-full max-w-[200px] h-px mb-12"
          style={{
            background: "linear-gradient(to right, transparent, rgba(90,89,171,0.4), transparent)",
          }}
          aria-hidden="true"
        />

        {/* Links sociais */}
        <nav aria-label="Links sociais" className="flex items-center gap-4">
          {SOCIALS.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="group flex flex-col items-center gap-1 transition-all duration-200"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-[12px] font-bold transition-all duration-200"
                style={{
                  background: "rgba(90,89,171,0.09)",
                  border:     "1px solid rgba(90,89,171,0.22)",
                  color:      "#9291d4",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background   = "rgba(90,89,171,0.20)";
                  el.style.borderColor  = "rgba(90,89,171,0.50)";
                  el.style.color        = "#dde4f7";
                  el.style.transform    = "translateY(-2px)";
                  el.style.boxShadow    = "0 8px 24px rgba(90,89,171,0.20)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background   = "rgba(90,89,171,0.09)";
                  el.style.borderColor  = "rgba(90,89,171,0.22)";
                  el.style.color        = "#9291d4";
                  el.style.transform    = "translateY(0)";
                  el.style.boxShadow    = "none";
                }}
              >
                {icon}
              </div>
              <span
                className="text-[10px] font-medium tracking-[.06em] uppercase"
                style={{ color: "#3d4f72" }}
              >
                {label}
              </span>
            </a>
          ))}
        </nav>

        {/* Domain tag */}
        <div
          className="mt-14 text-[11px] font-medium tracking-[.1em]"
          style={{ color: "#2a3a5a" }}
        >
          leozdev.com · {new Date().getFullYear()}
        </div>
      </main>

      {/* ── Keyframes inline ──────────────────────────────── */}
      <style>{`
        @keyframes twinkle {
          from { opacity: 0.1; }
          to   { opacity: 0.7; }
        }
        @keyframes pulse-dot {
          0%,100% { opacity: 1; transform: scale(1); }
          50%     { opacity: 0.4; transform: scale(0.7); }
        }
      `}</style>
    </div>
  );
}
