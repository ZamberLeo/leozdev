const LINKS = [
  { label: "GitHub",   href: "https://github.com/leozamberlan" },
  { label: "LinkedIn", href: "https://linkedin.com/in/leozamberlan" },
  { label: "Email",    href: "mailto:leozamberlan66@gmail.com" },
];

export default function Footer() {
  return (
    <footer
      id="blackhole"
      className="py-16 px-6 bg-surface-alt"
      style={{ borderTop: "1px solid var(--border-subtle)" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-semibold mb-1 text-content">leozdev.com</p>
          <p className="text-[12px] text-subtle">© {new Date().getFullYear()} Leonardo Zamberlan · All rights reserved</p>
        </div>
        <nav aria-label="Links externos">
          <ul className="flex items-center gap-6">
            {LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-[13px] font-medium text-content-muted hover:text-accent-light transition-colors duration-150"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
