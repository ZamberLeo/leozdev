/* ══════════════════════════════════════════════════════════
   DRAFT — Portfólio completo (rota local /draft)
   ⚠️  Esta rota é para desenvolvimento local.
   Em produção, proteja com autenticação antes de usar.
══════════════════════════════════════════════════════════ */
import Hero     from "@/components/sections/Hero";
import About    from "@/components/sections/About";
import Galaxies from "@/components/sections/Galaxies";
import Projects from "@/components/sections/Projects";
import Footer   from "@/components/layout/Footer";

export default function Draft() {
  return (
    <>
      {/* Banner de aviso — visível apenas nesta rota */}
      <div
        className="sticky top-0 z-50 text-center py-2 text-[11px] font-semibold tracking-[.1em] uppercase"
        style={{
          background: "rgba(90,89,171,0.15)",
          borderBottom: "1px solid rgba(90,89,171,0.3)",
          color: "#9291d4",
        }}
      >
        ⚠️ Rascunho · Não indexado · Acesso local
      </div>
      <main>
        <Hero />
        <About />
        <Galaxies />
        <Projects />
        <Footer />
      </main>
    </>
  );
}
