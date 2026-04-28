import { motion } from "framer-motion";
import { Section } from "./Section";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const items = [
  {
    icon: Briefcase,
    title: "Java Full Stack Developer Trainee",
    org: "Cetpa Infotech Pvt. Ltd. — Noida, U.P.",
    date: "Sept 2025 — Present",
    bullets: [
      "Developing responsive web interfaces using HTML, CSS, JavaScript, and Bootstrap.",
      "Building backend logic and database connectivity using Java, JDBC, and Spring Framework.",
      "Applying OOP principles and Core Java to build efficient, scalable components.",
    ],
  },
  {
    icon: GraduationCap,
    title: "Bachelor of Computer Applications (BCA)",
    org: "Prince Institute of Innovative Technology — Greater Noida",
    date: "July 2022 — July 2025 · 65%",
    bullets: ["Foundation in CS, software engineering, DBMS, and modern web stack."],
  },
  {
    icon: GraduationCap,
    title: "Higher Secondary (Class XII)",
    org: "Vishal International School — Greater Noida",
    date: "Completed",
    bullets: [],
  },
  {
    icon: Award,
    title: "Java Full Stack Developer · Alpha Course (Java)",
    org: "Cetpa InfoTech · Apna College",
    date: "July 2024 · Jan 2025",
    bullets: ["Hands-on certifications covering Java fundamentals to full-stack delivery."],
  },
];

export function Experience() {
  return (
    <Section id="experience" title="Timeline" command="git log --oneline --graph">
      <div className="relative pl-6 md:pl-10 border-l border-dashed border-primary/40">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative mb-8 group"
          >
            <div className="absolute -left-[34px] md:-left-[46px] top-2 h-4 w-4 rounded-full bg-primary box-glow ring-4 ring-background" />
            <div className="terminal-card p-6">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-start gap-3">
                  <it.icon className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-bold text-lg">{it.title}</h3>
                    <p className="text-sm text-muted-foreground">{it.org}</p>
                  </div>
                </div>
                <span className="text-xs text-primary font-mono px-2 py-1 rounded bg-primary/10 border border-primary/30">
                  {it.date}
                </span>
              </div>
              {it.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {it.bullets.map((b, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="text-primary">▸</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
