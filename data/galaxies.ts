export interface Galaxy {
  id: string;
  icon: string;
  name: string;
  desc: string;
  fixed?: boolean;
}

export const FIXED_GALAXIES: Galaxy[] = [
  {
    id: "fullstack",
    icon: "🌐",
    name: "Full Stack",
    desc: "Do servidor ao navegador — sistemas completos de ponta a ponta.",
    fixed: true,
  },
  {
    id: "frontend",
    icon: "⚡",
    name: "Front End",
    desc: "React, Next.js, interfaces rápidas, acessíveis e responsivas.",
    fixed: true,
  },
];

export const CAROUSEL_GALAXIES: Galaxy[] = [
  { id: "backend",    icon: "⚙️",  name: "Back End",      desc: "APIs REST, Node.js, bancos de dados e arquitetura de servidores." },
  { id: "design",     icon: "🎨",  name: "Design",         desc: "UX, UI, identidade visual e sistemas de design." },
  { id: "dados",      icon: "📊",  name: "Dados",          desc: "Python, SQL, Power BI e visualização de dados." },
  { id: "ia",         icon: "🤖",  name: "IA",             desc: "Machine Learning, modelos generativos e LLMs." },
  { id: "app",        icon: "📱",  name: "App",            desc: "Mobile e apps multiplataforma com React Native." },
  { id: "3dvfx",      icon: "🎬",  name: "3D / VFX",       desc: "Modelagem 3D, animação e efeitos visuais." },
  { id: "gamedev",    icon: "🎮",  name: "Game Dev",       desc: "Desenvolvimento de jogos, física e game design." },
  { id: "devops",     icon: "🔧",  name: "DevOps / Infra", desc: "Docker, CI/CD, cloud e automação de infraestrutura." },
  { id: "cybersec",   icon: "🔐",  name: "Cybersec",       desc: "Segurança ofensiva e defensiva, OWASP, pentest." },
  { id: "musica",     icon: "🎵",  name: "Música",         desc: "Composição, produção, IoT musical e ensino." },
  { id: "ilustracao", icon: "✏️",  name: "Ilustração",     desc: "2D, concept art, arte digital e identidade visual." },
];
