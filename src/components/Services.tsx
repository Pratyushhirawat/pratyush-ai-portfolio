import { ArrowRight, Bot, BrainCircuit, Code, Eye, LineChart, Network } from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  { icon: Code, category: "Development", title: "AI Web Apps", text: "Full stack apps with React, TypeScript and Python, with AI features built in." },
  { icon: Bot, category: "Agentic AI", title: "AI Agents & Chatbots", text: "Assistants that chat, use tools and complete multi-step tasks using LLM APIs." },
  { icon: Network, category: "Generative AI", title: "RAG Systems", text: "Answers grounded in your own documents and data through retrieval pipelines." },
  { icon: BrainCircuit, category: "Machine Learning", title: "ML Models", text: "Classification and regression models, from feature engineering to evaluation." },
  { icon: Eye, category: "Computer Vision", title: "Vision Projects", text: "Real-time pose and face recognition features, like the ones in my projects." },
  { icon: LineChart, category: "Data", title: "Analytics Dashboards", text: "Raw data turned into clear charts and dashboards that people can use." },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="" title="What I can build" />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, category, title, text }) => (
            <article
              key={title}
              className="group flex flex-col rounded-2xl border border-indigo/10 bg-paper-surface p-8 transition duration-300 hover:-translate-y-1.5 hover:border-indigo/35 hover:shadow-xl hover:shadow-blue-900/10 dark:bg-surface"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-indigo/15 bg-indigo/10 text-indigo transition-transform duration-300 group-hover:scale-110">
                <Icon size={24} />
              </span>
              <p className="mt-6 text-xs font-bold tracking-widest text-indigo">{category}</p>
              <h3 className="mt-2 font-display text-xl font-bold">{title}</h3>
              <p className="mt-3 mb-7 leading-relaxed text-current/60">{text}</p>

              <div className="mt-auto flex gap-3 text-sm font-semibold">
                <a href="#contact" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-800 to-blue-500 py-3.5 text-white shadow-lg shadow-blue-900/20 transition hover:brightness-125">
                  Discuss <ArrowRight size={16} />
                </a>
                <a href="#projects" className="rounded-xl border border-current/10 bg-current/5 px-4 py-3.5 transition hover:border-indigo hover:text-indigo">
                  My work
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}