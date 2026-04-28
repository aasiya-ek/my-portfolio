import { motion } from "framer-motion";
import { Section } from "./Section";

export function About() {
  const stats = [
    { k: "1+", v: "Years Coding" },
    { k: "10+", v: "Tech Stack" },
    { k: "3+", v: "Live Projects" },
    { k: "2", v: "Certifications" },
  ];
  return (
    <Section id="about" title="About" command="whoami --verbose">
      <div className="grid md:grid-cols-[1.4fr_1fr] gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="terminal-card p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-8 bg-secondary/50 border-b border-border flex items-center gap-2 px-4">
            <span className="h-3 w-3 rounded-full bg-destructive/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-primary/80" />
            <span className="text-xs text-muted-foreground ml-2">~/about.md</span>
          </div>
          <div className="pt-8 space-y-4 text-sm md:text-base leading-relaxed">
            <p>
              <span className="text-primary">{"const"}</span>{" "}
              <span className="text-cyan">aasiya</span> = {"{"}
            </p>
            <p className="pl-6">
              <span className="text-magenta">role</span>:{" "}
              <span className="text-foreground">"Frontend Developer"</span>,
            </p>
            <p className="pl-6">
              <span className="text-magenta">focus</span>: [
              <span>"React.js"</span>, <span>"Tailwind"</span>,{" "}
              <span>"Ant Design"</span>],
            </p>
            <p className="pl-6 text-muted-foreground">
              <span className="text-magenta">bio</span>:{" "}
              <span>
                "Detail-oriented developer transitioning from Java Full Stack to
                specialize in responsive, high-performance UIs. Experienced with
                REST APIs and scalable web apps. Eager to ship seamless user
                experiences."
              </span>,
            </p>
            <p className="pl-6">
              <span className="text-magenta">status</span>:{" "}
              <span className="text-primary">"open_to_opportunities"</span>,
            </p>
            <p>{"};"}</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.v}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="terminal-card p-6 text-center"
            >
              <div className="text-4xl font-bold gradient-text">{s.k}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
