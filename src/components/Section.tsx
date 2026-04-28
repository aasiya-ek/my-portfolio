import { motion } from "framer-motion";
import { ReactNode } from "react";

export function Section({
  id,
  title,
  command,
  children,
}: {
  id: string;
  title: string;
  command: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="mb-12"
      >
        <div className="text-sm text-primary/70 mb-2">
          <span className="text-muted-foreground">$</span> {command}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          <span className="text-primary text-glow">#</span>{" "}
          <span className="gradient-text">{title}</span>
        </h2>
        <div className="mt-4 h-px w-24 bg-gradient-to-r from-primary to-transparent" />
      </motion.div>
      {children}
    </section>
  );
}
