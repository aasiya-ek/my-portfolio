import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons/Brands";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" title="Contact" command="curl -X POST /hire-me">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="terminal-card p-10 md:p-14 text-center relative overflow-hidden"
      >
        <div
          className="absolute -top-20 -left-20 h-60 w-60 rounded-full blur-3xl opacity-40"
          style={{ background: "var(--color-primary)" }}
        />
        <div
          className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full blur-3xl opacity-30"
          style={{ background: "var(--color-cyan)" }}
        />
        <div className="relative">
          <p className="text-sm text-primary mb-3">{"// status: 200 OK"}</p>
          <h3 className="text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="gradient-text">build</span> something.
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Got a role, a project, or a wild idea? Drop a message — replies
            usually arrive faster than your CI pipeline.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:aasiyaekram@gmail.com"
              className="inline-flex items-center gap-2 px-6 h-12 rounded-md bg-primary text-primary-foreground font-semibold box-glow hover:scale-105 transition-transform"
            >
              <Mail className="h-4 w-4" /> Email Me
            </a>
            <a
              href="/Aasiya_Ekram_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 h-12 rounded-md neon-border bg-card/40 backdrop-blur font-semibold hover:bg-accent transition-colors"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
            <a
              href="https://github.com/aasiya-ek"
              target="_blank"
              rel="noreferrer"
              className="grid place-items-center h-12 w-12 rounded-md neon-border bg-card/40 hover:bg-accent transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/aasiya-ekram/"
              target="_blank"
              rel="noreferrer"
              className="grid place-items-center h-12 w-12 rounded-md neon-border bg-card/40 hover:bg-accent transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </motion.div>

      <footer className="mt-16 text-center text-xs text-muted-foreground">
        <span className="text-primary">{"<"}</span> built with React + framer-motion · © {new Date().getFullYear()} Aasiya Ekram <span className="text-primary">{"/>"}</span>
      </footer>
    </Section>
  );
}
