import { useState } from "react";
import { ArrowRight, Bot, Cloud, CircleCheck, Code, Dumbbell, Info, Mic, ScanFace } from "lucide-react";
import { GithubIcon } from "./icons";
import { products } from "../data/products";

const filters = ["All", "AI", "Machine Learning", "Data Science", "Full Stack", "Python"];

// har product ka icon, field, tagline aur features
const details = {
  snapclass: {
    icon: ScanFace, field: "Education", tagline: "Face · Voice · Attendance",
    features: ["Face recognition", "Voice recognition", "Classroom attendance", "Supabase database"],
  },
  "ai-gym-coach": {
    icon: Dumbbell, field: "Fitness", tagline: "Track · Count · Coach",
    features: ["Real-time pose tracking", "Rep counting", "AI coaching feedback", "Spoken responses"],
  },
  interviewai: {
    icon: Mic, field: "Career", tagline: "Prepare · Practise · Improve",
    features: ["Resume builder with ATS score", "AI learning roadmap", "Voice AI interviewer", "Built-in code editor"],
  },
  cloudcraft: {
    icon: Cloud, field: "Marketplace", tagline: "Publish · Sell · Analyse",
    features: ["Microservices architecture", "Razorpay payments", "Partner and admin dashboards", "AI sales analytics"],
  },
  syntaxAI: {
    icon: Code, field: "Developer tools", tagline: "Read · Write · Update",
    features: ["Online code editor", "Reads the file tree", "Creates and writes files", "Updates code with tool calls"],
  },
};

const fallback = { icon: Bot, field: "AI", tagline: "", features: [] as string[] };

const gradient =
  "bg-linear-to-r from-blue-800 to-blue-400 bg-clip-text text-transparent dark:from-blue-300 dark:to-blue-100";
const primary =
  "flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-800 to-blue-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:brightness-125";
const secondary =
  "flex items-center gap-2 rounded-xl border border-current/10 bg-current/5 px-6 py-3.5 font-semibold transition hover:border-indigo hover:text-indigo";

export default function Products() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.tags.includes(active));

  return (
    <section id="products" className="relative pb-28">
      <header className="navy-glow px-5 pt-36 pb-16 text-center">
        <p className="text-sm font-bold tracking-widest text-indigo">Product suite</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-5xl font-extrabold leading-tight sm:text-7xl">
          AI Projects for <span className={gradient}>Real Problems</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-current/70">
          {products.length} products I have built, from attendance and fitness to interview practice and code editing.
        </p>
      </header>

      <div className="border-y border-current/10 bg-current/3">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5 py-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
                active === f ? "border-indigo/40 bg-indigo/10 text-indigo" : "border-transparent text-current/60 hover:text-indigo"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-8 px-5 lg:grid-cols-2">
        {filtered.map((p) => {
          const { icon: Icon, field, tagline, features } = details[p.id as keyof typeof details] ?? fallback;
          return (
            <article
              key={p.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-indigo/10 bg-paper-surface transition duration-300 hover:-translate-y-1.5 hover:border-indigo/35 hover:shadow-xl hover:shadow-blue-900/10 dark:bg-surface"
            >
              {p.image && (
                <img src={p.image} alt={`${p.name} screenshot`} className="h-48 w-full border-b border-indigo/10 object-cover object-top" />
              )}
              <div className="flex flex-1 flex-col p-8">
                <div className="flex items-center gap-5">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-indigo/15 bg-indigo/10 text-indigo">
                    <Icon size={28} />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-widest text-indigo">{field}</p>
                    <h2 className="mt-1 font-display text-2xl font-bold">{p.name}</h2>
                    <p className="mt-1 text-sm italic text-current/55">{tagline}</p>
                  </div>
                </div>

                <p className="mt-6 leading-relaxed text-current/70">{p.description}</p>

                <ul className="mt-6 grid gap-3 text-sm text-current/70 sm:grid-cols-2">
                  {features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <CircleCheck size={17} className="shrink-0 text-indigo" /> {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 mb-7 flex flex-wrap items-center gap-2 text-sm">
                  <span className="text-current/55">Built with:</span>
                  {p.stack.slice(0, 5).map((s) => (
                    <span key={s} className="rounded-full border border-current/10 bg-current/5 px-3 py-1 font-semibold">{s}</span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-3">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className={primary}>Live Demo <ArrowRight size={17} /></a>
                  )}
                  {/* live nahi hai to GitHub hi main button */}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className={p.demo ? secondary : primary}>
                      <GithubIcon size={16} /> {p.demo ? "Code" : "GitHub"}
                    </a>
                  )}
                  <a href={`#case-${p.id}`} className={secondary}>
                    <Info size={16} /> Details
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}