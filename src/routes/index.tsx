import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { CursorGlow } from "@/components/CursorGlow";
import { Marquee } from "@/components/Marquee";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aasiya Ekram — Frontend Developer Portfolio" },
      {
        name: "description",
        content:
          "Geeky portfolio of Aasiya Ekram — Frontend Developer specializing in React.js, Tailwind CSS, Ant Design, and Java Full Stack.",
      },
      { property: "og:title", content: "Aasiya Ekram — Frontend Developer" },
      {
        property: "og:description",
        content:
          "React.js, Tailwind, Ant Design. Java Full Stack background. Building responsive, high-performance interfaces.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="relative min-h-screen">
      <CursorGlow />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
