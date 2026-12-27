import { motion } from "framer-motion";
import { experienceTimeline } from "../data/resume";

const gradient =
  "bg-linear-to-r from-blue-800 to-blue-400 bg-clip-text text-transparent dark:from-blue-300 dark:to-blue-100";

export default function Experience() {
  return (
    <section id="education" className="relative px-5 pt-36 pb-24">
      <header className="text-center">
        <p className="text-sm font-bold tracking-widest text-indigo">My journey</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-6xl">
          From Student to <span className={gradient}>AI Builder</span>
        </h1>
        <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-linear-to-r from-blue-800 to-blue-400" />
      </header>

      <ol className="relative mx-auto mt-16 max-w-4xl space-y-8">
        {/* beech wali line (mobile par left side) */}
        <div className="absolute top-0 bottom-0 left-2 w-px bg-indigo/40 md:left-1/2" />

        {experienceTimeline.map((item, i) => (
          <li key={item.title} className="relative pl-10 md:grid md:grid-cols-2 md:gap-20 md:pl-0">
            <span className="absolute top-8 left-2 h-3 w-3 -translate-x-1/2 rounded-full bg-indigo ring-4 ring-paper md:left-1/2 dark:ring-ink" />
            <motion.article
              initial={{ opacity: 0, x: i % 2 ? 24 : -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className={`rounded-2xl border border-indigo/10 bg-paper-surface p-7 transition-[border-color,box-shadow] hover:border-indigo/35 hover:shadow-xl hover:shadow-blue-900/10 dark:bg-surface ${
                i % 2 ? "md:col-start-2" : ""
              }`}
            >
              <p className="font-display text-2xl font-extrabold text-indigo">{item.period}</p>
              <h3 className="mt-2 font-body text-lg font-bold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-current/65">{item.description}</p>
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
}
