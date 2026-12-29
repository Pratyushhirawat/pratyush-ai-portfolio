import { BrainCircuit, Code, Database, Server } from "lucide-react";
import SectionHeading from "./SectionHeading";

// sirf wahi skills jo projects aur portfolio se match karti hain
const groups = [
  { icon: BrainCircuit, title: "AI & Machine Learning", items: ["Machine Learning", "LLMs", "RAG", "AI Agents", "LangChain", "Computer Vision"] },
  { icon: Code, title: "Languages & Libraries", items: ["Python", "TypeScript", "Pandas", "NumPy", "Scikit-learn", "OpenCV"] },
  { icon: Server, title: "Web Development", items: ["React", "Node.js", "Express", "Flask", "Streamlit", "REST APIs"] },
  { icon: Database, title: "Data & Tools", items: ["MongoDB", "SQL", "Supabase", "Redis", "Docker", "Git & GitHub"] },
];

export default function Skills() {
  return (
    <section id="skills" className="relative pb-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="" title="Skills & tools" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {groups.map(({ icon: Icon, title, items }) => (
            <article
              key={title}
              className="rounded-2xl border border-indigo/10 bg-paper-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo/35 hover:shadow-xl hover:shadow-blue-900/10 dark:bg-surface"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo/10 text-indigo">
                  <Icon size={22} />
                </span>
                <h3 className="font-display text-xl font-bold">{title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="rounded-full border border-current/10 bg-current/5 px-4 py-1.5 text-sm transition-colors hover:border-indigo hover:text-indigo">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}