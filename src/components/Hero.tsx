import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail, Rocket, Award } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { personal } from "../data/resume";

const socials = [
  { icon: GithubIcon, href: personal.github, label: "GitHub" },
  { icon: LinkedinIcon, href: personal.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
];

const card =
  "absolute flex items-center gap-3 rounded-2xl border border-current/10 bg-paper-surface/95 px-4 py-3 shadow-xl shadow-blue-900/10 dark:bg-surface/95";

export default function Hero() {
  const still = useReducedMotion();

  // upar-niche float karne wala animation
  const float = (distance: number, seconds: number) =>
    still
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration: seconds, repeat: Infinity, ease: "easeInOut" as const },
        };

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-16">
      <div className="grid-noise pointer-events-none absolute inset-0 opacity-50 mask-[radial-gradient(closest-side,black,transparent)]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-indigo/25 bg-indigo/10 px-4 py-2 text-xs font-semibold text-indigo">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo" />
            Data Science graduate, {personal.location}
          </p>

          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            Building AI that
            <span className="block w-fit bg-linear-to-r from-blue-800 to-blue-400 bg-clip-text pb-1 text-transparent dark:from-blue-300 dark:to-blue-100">
              Solves
            </span>
            Real Problems
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-current/70">
            I’m {personal.name}. I build apps with machine learning, LLMs and RAG pipelines,
            from the model to the screen you use.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-800 to-blue-500 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-900/25 transition hover:-translate-y-0.5">
              Explore Projects <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf" download className="flex items-center gap-2 rounded-xl border border-current/20 px-7 py-4 font-semibold transition hover:-translate-y-0.5 hover:border-indigo hover:text-indigo">
              Download Resume <Download size={18} />
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-current/15 transition hover:scale-110 hover:text-indigo">
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <motion.div {...float(16, 5)} className="relative mx-auto w-full max-w-sm">
          <div className="rounded-4xl border border-indigo/20 bg-paper-surface p-2 shadow-2xl shadow-blue-900/15 dark:bg-surface">
            <img src="/images/portrait.png" alt={personal.name} className="aspect-4/5 w-full rounded-[1.6rem] object-cover" />
          </div>

          <motion.div {...float(10, 3.5)} className={`${card} -top-5 right-0 sm:-right-8`}>
            <Rocket size={20} className="text-indigo" />
            <p className="text-sm font-semibold">3+ Projects</p>
          </motion.div>

          <motion.div {...float(12, 4)} className={`${card} bottom-8 left-0 sm:-left-10`}>
            <Award size={20} className="text-indigo" />
            <p className="text-sm font-semibold">4+ Certifications</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
