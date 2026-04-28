import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./icons/Brands";
import { Section } from "./Section";
import { useRef, MouseEvent } from "react";

const projects = [
  {
    name: "Free Game Browser",
    desc: "Modern web app for browsing free-to-play games with advanced filtering and real-time data via Free Game API.",
    tech: ["React", "Tailwind CSS", "Ant Design", "REST API"],
    live: "https://free-games-browser.vercel.app/",
    repo: null,
    date: "Jan 2026",
  },
  {
    name: "Complaint Management System",
    desc: "Web platform for secure user registration and real-time complaint tracking with JSP/Servlets and MySQL.",
    tech: ["Java", "JSP", "Servlet", "MySQL", "JDBC"],
    live: null,
    repo: "https://github.com/aasiya-ek/Complaint-Management-System",
    date: "Jan 2026",
  },
  {
    name: "GitHub Profile Card Maker",
    desc: "Generates dynamic profile cards by fetching real-time GitHub user data. Fully responsive vanilla JS UI.",
    tech: ["HTML5", "CSS3", "JavaScript", "GitHub API"],
    live: null,
    repo: "https://github.com/aasiya-ek/GitHub_API_Project",
    date: "Jan 2026",
  },
];

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y / r.height) - 0.5) * -8;
    const ry = ((x / r.width) - 0.5) * 8;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="terminal-card p-6 h-full relative overflow-hidden group transition-transform duration-200"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background:
              "radial-gradient(400px circle at var(--mx) var(--my), color-mix(in oklab, var(--color-primary) 25%, transparent), transparent 60%)",
          }}
        />
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-muted-foreground font-mono">$ ./project_{String(i + 1).padStart(2, "0")}</span>
            <span className="text-xs text-primary">{p.date}</span>
          </div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
            {p.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{p.desc}</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {p.tech.map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/30">
                {t}
              </span>
            ))}
          </div>
          <div className="flex gap-3">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
              >
                Live <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
              >
                <GithubIcon className="h-4 w-4" /> Code
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects" command="ls ./projects/">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} p={p} i={i} />
        ))}
      </div>
    </Section>
  );
}
