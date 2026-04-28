import { Section } from "./Section";

const ticker = [
  "React.js", "TypeScript", "Tailwind", "Ant Design", "Java", "Spring Boot",
  "MySQL", "REST APIs", "Git", "Vercel", "JavaScript", "Bootstrap",
];

export function Marquee() {
  const items = [...ticker, ...ticker];
  return (
    <div className="relative py-6 border-y border-border bg-card/30 backdrop-blur overflow-hidden">
      <div className="marquee flex gap-12 whitespace-nowrap text-2xl md:text-4xl font-bold text-muted-foreground/60">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            {t}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
