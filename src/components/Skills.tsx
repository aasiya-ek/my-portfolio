import { motion } from "framer-motion";
import { Section } from "./Section";

const skills = {
  Frontend: ["React.js", "JavaScript ES6+", "Tailwind CSS", "Ant Design", "HTML5", "CSS3", "Bootstrap"],
  "Backend / Core": ["Java", "JSP", "Servlet", "Spring", "Spring Boot", "JDBC", "Hibernate"],
  Databases: ["MySQL"],
  Tooling: ["Git", "GitHub", "VS Code", "Apache Tomcat", "Vercel"],
};

export function Skills() {
  return (
    <Section id="skills" title="Skills" command="cat ~/skills.json">
      <div className="grid md:grid-cols-2 gap-5">
        {Object.entries(skills).map(([cat, list], i) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="terminal-card p-6 group"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-primary text-glow">{cat}</h3>
              <span className="text-xs text-muted-foreground">{list.length} items</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {list.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 text-xs rounded-md bg-secondary/60 border border-border hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
