import { skillCategories } from "../data/resume";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="relative pb-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="" title="Skills & tools" />

        <div className="mt-10 divide-y divide-current/10 border-y border-current/10">
          {skillCategories.map((cat) => (
            <div key={cat.category} className="grid gap-3 py-6 sm:grid-cols-[220px_1fr] sm:items-baseline">
              <h3 className="font-display text-lg font-semibold">{cat.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-full border border-current/15 px-4 py-1.5 text-sm transition-colors hover:border-indigo hover:text-indigo"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
