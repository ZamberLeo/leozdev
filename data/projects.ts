export interface Project {
  id: string;
  area: string;
  name: string;
  desc: string;
  techs: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "project-01",
    area: "Full Stack",
    name: "Projeto em breve",
    desc: "Este espaço será preenchido com seu primeiro projeto de destaque. Uma descrição clara do problema, solução e impacto.",
    techs: ["Next.js", "TypeScript", "PostgreSQL"],
    githubUrl: "https://github.com/leozamberlan",
  },
  {
    id: "project-02",
    area: "IA · Dados",
    name: "Projeto em breve",
    desc: "Este espaço será preenchido com um projeto de IA ou análise de dados. Contexto direto e impactante.",
    techs: ["Python", "TensorFlow", "Power BI"],
    githubUrl: "https://github.com/leozamberlan",
  },
];
