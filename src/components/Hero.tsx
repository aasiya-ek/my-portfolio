import { motion } from "framer-motion";
import { Download, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons/Brands";
import profile from "@/assets/profile.png";
import { MatrixRain } from "./MatrixRain";
import { useEffect, useState } from "react";

const roles = ["Frontend Developer", "React.js Engineer", "UI Craftsman", "Java Full Stack"];

function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = roles[i];
    const speed = del ? 50 : 100;
    const t = setTimeout(() => {
      if (!del && text === word) {
        setTimeout(() => setDel(true), 1500);
        return;
      }
      if (del && text === "") {
        setDel(false);
        setI((i + 1) % roles.length);
        return;
      }
      setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="text-primary text-glow">
      {text}
      <span className="blink">▊</span>
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <MatrixRain />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.3fr_1fr] gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neon-border bg-card/60 backdrop-blur text-xs text-primary mb-6">
            <span className="h-2 w-2 rounded-full bg-primary blink" />
            available_for_hire == true
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-4">
            <span className="text-muted-foreground text-2xl block mb-2">{"// hello world, I'm"}</span>
            <span className="gradient-text">Aasiya Ekram</span>
          </h1>

          <p className="text-2xl md:text-3xl mb-6 font-mono">
            <span className="text-muted-foreground">{"<"}</span>
            <Typewriter />
            <span className="text-muted-foreground">{" />"}</span>
          </p>

          <p className="text-muted-foreground max-w-xl mb-8 leading-relaxed">
            Detail-oriented developer crafting responsive, high-performance interfaces with{" "}
            <span className="text-primary">React.js</span>, <span className="text-primary">Tailwind</span>, and{" "}
            <span className="text-primary">Ant Design</span>. Java Full Stack background, frontend obsessed.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="/Aasiya_Ekram_Resume.pdf"
              download
              className="group inline-flex items-center gap-2 px-6 h-12 rounded-md bg-primary text-primary-foreground font-semibold box-glow hover:scale-105 transition-transform"
            >
              <Download className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
              Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 h-12 rounded-md neon-border bg-card/40 backdrop-blur font-semibold hover:bg-accent transition-colors"
            >
              {"> view_projects"}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <a href="mailto:aasiyaekram@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="h-4 w-4" /> aasiyaekram@gmail.com
            </a>
            <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 9534475425</span>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Noida, U.P.</span>
            <a href="https://github.com/aasiya-ek" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><GithubIcon className="h-4 w-4" /></a>
            <a href="https://www.linkedin.com/in/aasiya-ekram/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><LinkedinIcon className="h-4 w-4" /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="relative float-slow">
            <div
              className="absolute -inset-6 rounded-full blur-3xl opacity-60"
              style={{ background: "radial-gradient(circle, var(--color-primary), transparent 70%)" }}
            />
            <div className="relative h-72 w-72 md:h-80 md:w-80 rounded-full overflow-hidden neon-border box-glow">
              <img
                src={profile}
                alt="Aasiya Ekram"
                className="h-full w-full object-cover"
                style={{
                  filter: "saturate(1.1) contrast(1.05)",
                }}
              />
              <div
                className="absolute inset-0 mix-blend-color"
                style={{ background: "color-mix(in oklab, var(--color-primary) 45%, transparent)" }}
              />
              <div className="absolute inset-0 scanlines" />
            </div>
            <div className="absolute -bottom-3 -left-3 px-3 py-1 rounded-md bg-card border border-primary/40 text-xs text-primary font-bold">
              {"<dev />"}
            </div>
            <div className="absolute -top-3 -right-3 px-3 py-1 rounded-md bg-card border border-primary/40 text-xs text-primary font-bold">
              {"{ react }"}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
