"use client";
import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const TITLES = ["Full-Stack Developer", "Multi-Artist", "IA Developer"];

export default function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center text-center px-6 overflow-hidden bg-surface-alt"
      aria-label="Apresentação"
    >
      {/* Nebula glow — estático, sem animação */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-120px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
        style={{ background: "radial-gradient(ellipse at center, rgba(90,89,171,0.14) 0%, rgba(90,89,171,0.04) 45%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-80px] right-[-60px] w-[300px] h-[300px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(114,112,196,0.07) 0%, transparent 65%)" }}
      />

      {/* Stagger container — orquestra a entrada de todos os filhos */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto"
        variants={prefersReduced ? undefined : staggerContainer}
        initial={prefersReduced ? false : "hidden"}
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={prefersReduced ? undefined : fadeInUp}>
          <div
            className="inline-flex items-center gap-2 mb-8 px-4 py-[6px] rounded-full text-[10px] font-semibold tracking-[.12em] uppercase text-accent-light"
            style={{ background: "var(--accent-soft)", border: "1px solid var(--accent-border)" }}
          >
            <span className="w-[5px] h-[5px] rounded-full bg-accent animate-pulse-dot" aria-hidden="true" />
            leozdev.com
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={prefersReduced ? undefined : fadeInUp}
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.02em] mb-2 text-content"
        >
          Desenvolvedor de{" "}
          <span className="text-accent-hover">Universos</span>
        </motion.h1>

        {/* Rotating subtitles */}
        <motion.div
          variants={prefersReduced ? undefined : fadeInUp}
          className="h-[2rem] overflow-hidden w-full mb-7"
          aria-label={TITLES.join(", ")}
        >
          <div className="flex flex-col animate-rotate-titles w-full">
            {TITLES.map((t, i) => (
              <span
                key={t}
                className={`h-[2rem] leading-[2rem] font-display text-lg sm:text-xl font-normal text-center block ${i === 0 ? "text-accent-light" : "text-content-muted"}`}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={prefersReduced ? undefined : fadeInUp}
          className="text-[15px] leading-[1.8] max-w-[480px] mx-auto mb-10 text-subtle"
        >
          Construo experiências digitais que integram código, design, dados e arte — do backend ao universo visual.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={prefersReduced ? undefined : fadeInUp}
          className="flex gap-3 justify-center flex-wrap"
        >
          <a
            href="#projects"
            className="inline-block px-7 py-[13px] rounded-sm text-sm font-medium text-white bg-accent hover:bg-accent-hover transition-colors duration-200"
          >
            Ver Projetos
          </a>
          <a
            href="#about"
            className="inline-block px-7 py-[13px] rounded-sm text-sm font-medium text-content-muted transition-colors duration-200 hover:text-content"
            style={{ border: "1px solid var(--border-strong)" }}
          >
            Sobre mim
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator — fade-in com delay após o stagger */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        aria-hidden="true"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
      >
        <div className="w-px h-8 bg-accent opacity-20" />
        <span className="text-[10px] tracking-[.12em] uppercase text-subtle">scroll</span>
      </motion.div>
    </section>
  );
}
