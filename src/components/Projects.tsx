import { useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Info } from "lucide-react";
import { GithubIcon } from "./icons";
import { projects, type Project } from "../data/resume";
import SectionHeading from "./SectionHeading";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 8 });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="border border-blue-200 rounded-3xl p-2"
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        className="rounded-[1.4rem] transition-transform duration-200 ease-out"
      >
        <div className="relative overflow-hidden rounded-[1.4rem] bg-linear-to-br from-blue-700 to-blue-900 p-7">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-linear-to-br from-indigo/25 to-teal/15 blur-3xl" />

          <div className="relative flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="mt-2 font-display text-2xl font-semibold text-paper">{project.title}</h3>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="mono-tag rounded-full bg-black/30 px-3 py-1 text-white/70">
                {project.category}
              </span>
              <span
                className={`mono-tag rounded-full px-3 py-1 ${
                  project.status === "Shipped"
                    ? "bg-teal/15 text-blue-300"
                    : "bg-coral/15 text-coral"
                }`}
              >
                {project.status}
              </span>
            </div>
          </div>

          <p className="relative mt-4 text-sm leading-relaxed text-paper/70">{project.tagline}</p>

          <div className="relative mt-5 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-paper/70"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="relative mt-6 flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 font-mono text-xs text-paper transition-colors hover:bg-white/20"
              >
                <GithubIcon size={14} /> Code
              </a>
            )}
            <a href={`#case-${project.id}`} className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 font-mono text-xs text-paper transition-colors hover:bg-white/20">
              <Info size={14} /> Details
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full bg-linear-to-r from-paper to-paper px-4 py-2 font-mono text-xs text-blue-800 transition-transform hover:scale-105"
              >
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
          </div>

        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="" title="Shipped AI projects" />
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}