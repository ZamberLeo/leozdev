import SectionLabel from "@/components/ui/SectionLabel";

const SKILLS = [
  "Next.js","React","TypeScript","Node.js",
  "Python","SQL","Docker","Figma",
  "Three.js","Power BI","TensorFlow","Linux",
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-surface" aria-labelledby="about-heading">
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="02" label="Sobre mim" />
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-start">

          {/* Avatar */}
          <div className="flex justify-center md:justify-start">
            <div
              className="w-40 h-40 md:w-52 md:h-52 rounded-md flex items-center justify-center text-4xl bg-card"
              style={{ border: "1px solid var(--border-strong)" }}
              aria-label="Foto de Leonardo Zamberlan (em breve)"
            >
              🧑‍🚀
            </div>
          </div>

          {/* Bio */}
          <div>
            <h2 id="about-heading" className="font-display text-2xl sm:text-3xl font-bold mb-4 text-content">
              Leonardo Zamberlan
            </h2>
            <p className="text-[15px] leading-[1.8] mb-4 text-content-muted">
              Desenvolvedor Full-Stack com uma visão multidisciplinar — onde tecnologia, design e arte se encontram. Construo sistemas completos, interfaces expressivas e experiências que deixam marcas.
            </p>
            <p className="text-[15px] leading-[1.8] mb-8 text-content-muted">
              Cada projeto é um universo com suas próprias regras e história. Minha missão é construir esses universos com cuidado, intenção e excelência técnica.
            </p>
            <div className="flex flex-wrap gap-2" aria-label="Tecnologias">
              {SKILLS.map((s) => (
                <span
                  key={s}
                  className="text-[11px] font-medium px-[10px] py-[4px] rounded-full text-accent-light"
                  style={{ background: "var(--accent-soft)", border: "1px solid var(--accent-border)" }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
