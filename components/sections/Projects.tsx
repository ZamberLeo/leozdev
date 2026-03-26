"use client";
import { motion, useReducedMotion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Chip from "@/components/ui/Chip";
import { PROJECTS } from "@/data/projects";
import { cardVariant, staggerContainer, scrollReveal } from "@/lib/motion";

export default function Projects() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="projects" className="py-24 px-6 bg-surface" aria-labelledby="projects-heading">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="04" label="Projetos em Destaque" />
        <h2 id="projects-heading" className="font-display text-2xl sm:text-3xl font-bold mb-10 text-content">
          Planetas do Universo
        </h2>

        {/* Stagger container com scrollReveal */}
        <motion.div
          className="flex flex-col gap-4"
          variants={prefersReduced ? undefined : staggerContainer}
          {...(prefersReduced ? {} : scrollReveal)}
        >
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.id}
              variants={prefersReduced ? undefined : cardVariant}
              className="flex gap-5 p-7 rounded-md transition-colors duration-200 bg-card"
              style={{ border: "1px solid var(--border-subtle)" }}
            >
              <div
                className="font-display text-3xl font-bold leading-none min-w-[32px] text-accent select-none"
                style={{ opacity: 0.22 }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold tracking-[.12em] uppercase mb-1 text-accent-light">{p.area}</p>
                <h3 className="font-display text-lg font-semibold mb-2 text-content">{p.name}</h3>
                <p className="text-[13px] leading-[1.75] mb-4 text-content-muted">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.techs.map((t) => (
                    <Chip key={t} label={t} />
                  ))}
                </div>
                <div className="flex gap-4">
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12px] font-medium text-subtle hover:text-accent-light transition-colors"
                    >
                      GitHub →
                    </a>
                  )}
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12px] font-medium text-subtle hover:text-accent-light transition-colors"
                    >
                      Demo →
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
