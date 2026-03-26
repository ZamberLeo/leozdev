"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { FIXED_GALAXIES, CAROUSEL_GALAXIES, type Galaxy } from "@/data/galaxies";
import { cardVariant } from "@/lib/motion";

const SLOTS = 2;
const INTERVAL = 3000;

function getSlice(pool: Galaxy[], start: number) {
  return Array.from({ length: SLOTS }, (_, i) => pool[(start + i) % pool.length]);
}

function AreaCard({
  galaxy,
  isCarousel,
  index = 0,
}: {
  galaxy: Galaxy;
  isCarousel?: boolean;
  index?: number;
}) {
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      variants={cardVariant}
      initial={prefersReduced ? false : "hidden"}
      animate="visible"
      exit={isCarousel && !prefersReduced ? "exit" : undefined}
      transition={{ delay: isCarousel || prefersReduced ? 0 : index * 0.07 }}
      whileHover={prefersReduced ? {} : { y: -3, transition: { duration: 0.2, ease: "easeOut" } }}
      className="relative overflow-hidden rounded-md p-6 flex flex-col cursor-pointer"
      style={{
        background: hovered ? "#13173a" : "#10132a",
        border: `1px solid ${galaxy.fixed || hovered ? "var(--accent-border)" : "var(--border-subtle)"}`,
        boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.5)" : "none",
        transition: "background 0.2s, box-shadow 0.2s, border-color 0.2s",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-md transition-opacity duration-300"
        style={{
          background: "radial-gradient(circle at 20% 20%, var(--accent-glow), transparent 60%)",
          opacity: hovered ? 1 : 0,
        }}
      />
      {galaxy.fixed && (
        <span
          className="absolute top-3 right-3 text-[9px] font-bold tracking-[.1em] uppercase px-2 py-[2px] rounded-full text-accent-light"
          style={{ background: "var(--accent-soft)" }}
        >
          Destaque
        </span>
      )}
      <span className="text-3xl mb-3 leading-none">{galaxy.icon}</span>
      <h3 className="font-display text-sm font-semibold mb-1 text-content">{galaxy.name}</h3>
      <p className="text-[11px] leading-[1.65] flex-1 text-content-muted">{galaxy.desc}</p>
      <span className="mt-3 text-[10px] font-semibold tracking-[.06em] uppercase text-accent-light">→ explorar</span>
    </motion.article>
  );
}

export default function Galaxies() {
  const [idx, setIdx] = useState(0);
  const [key, setKey] = useState(0);

  const advance = useCallback(() => {
    setIdx((p) => (p + SLOTS) % CAROUSEL_GALAXIES.length);
    setKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const t = setInterval(advance, INTERVAL);
    return () => clearInterval(t);
  }, [advance]);

  const slice = getSlice(CAROUSEL_GALAXIES, idx);
  const totalDots = Math.ceil(CAROUSEL_GALAXIES.length / SLOTS);
  const activeDot = Math.floor(idx / SLOTS);

  return (
    <section id="galaxies" className="py-24 px-6 bg-surface-alt" aria-labelledby="galaxies-heading">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-2 flex-wrap gap-4">
          <div className="flex-1">
            <SectionLabel number="03" label="Áreas de Atuação" />
            <h2 id="galaxies-heading" className="font-display text-2xl sm:text-3xl font-bold text-content">
              Galáxias de Conhecimento
            </h2>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex gap-[5px]">
              {Array.from({ length: totalDots }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIdx(i * SLOTS);
                    setKey((k) => k + 1);
                  }}
                  className="w-[5px] h-[5px] rounded-full transition-all duration-300"
                  style={{
                    background: i === activeDot ? "#5A59AB" : "var(--border-strong)",
                    transform: i === activeDot ? "scale(1.3)" : "scale(1)",
                  }}
                  aria-label={`Página ${i + 1}`}
                />
              ))}
            </div>
            <span className="text-[11px] text-subtle">
              {idx + 1}–{Math.min(idx + SLOTS, CAROUSEL_GALAXIES.length)} / {CAROUSEL_GALAXIES.length}
            </span>
          </div>
        </div>

        <div className="flex gap-5 mb-6 text-[11px] text-subtle">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-sm inline-block bg-accent opacity-60" />
            Fixo
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-sm inline-block" style={{ background: "var(--border-strong)" }} />
            Carrossel · 3s
          </span>
        </div>

        {/* Grid: cards fixos com stagger na montagem + AnimatePresence no carrossel */}
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>
          {FIXED_GALAXIES.map((g, i) => (
            <AreaCard key={g.id} galaxy={g} index={i} />
          ))}
          <AnimatePresence mode="popLayout">
            {slice.map((g) => (
              <AreaCard key={`${g.id}-${key}`} galaxy={g} isCarousel />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
