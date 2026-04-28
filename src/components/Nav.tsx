import { Download, Terminal } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#projects", label: "projects" },
  { href: "#skills", label: "skills" },
  { href: "#contact", label: "contact" },
];

export function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/60 border-b border-border/50">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-bold text-primary text-glow">
          <Terminal className="h-5 w-5" />
          <span>aasiya@dev</span>
          <span className="blink text-primary">_</span>
        </a>
        <ul className="hidden md:flex items-center gap-1 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-2 rounded-md text-muted-foreground hover:text-primary hover:bg-accent/50 transition-colors"
              >
                ./{l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="/Aasiya_Ekram_Resume.pdf"
            download
            className="hidden sm:inline-flex items-center gap-2 px-3 h-10 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:scale-105 transition-transform box-glow"
          >
            <Download className="h-4 w-4" /> resume.pdf
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
