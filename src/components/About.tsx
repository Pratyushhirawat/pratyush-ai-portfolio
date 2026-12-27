import { Target, Brain, Compass, Zap } from "lucide-react";

const stats = [
  { value: "3+", label: "Projects shipped" },
  { value: "4+", label: "Certifications" },
  { value: "20+", label: "Technologies used" },
];

const gradient =
  "bg-linear-to-r from-blue-800 to-blue-400 bg-clip-text text-transparent dark:from-blue-300 dark:to-blue-100";

const cards = [
  { icon: Target, title: "My Goal", body: "A Data Scientist, ML Engineer or GenAI Developer role where I can build useful, data-driven products." },
  { icon: Brain, title: "Why AI", body: "It brings statistics, code and real problems together, from raw data all the way to a working product." },
  { icon: Compass, title: "My Vision", body: "To grow into an engineer who ships AI systems people actually use, not just notebooks." },
  { icon: Zap, title: "How I Work", body: "Understand the problem, build something that works, then keep learning and improving it." },
];

export default function About() {
  return (
    <section id="about" className="relative pb-28">
      <header className="navy-glow px-5 pt-36 pb-20 text-center">
        <h1 className="font-display text-5xl font-extrabold leading-tight sm:text-7xl">
          From Data to
          <span className={`block pb-2 ${gradient}`}>Working AI Products</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-current/70">
          I’m Pratyush, a Data Science graduate who likes finishing what I start. I build AI apps you can
          actually open, click and use.
        </p>
        <a href="#contact" className="mt-8 inline-block rounded-xl bg-linear-to-r from-blue-800 to-blue-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5">
          Work With Me →
        </a>
      </header>

      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-widest text-indigo">Who I am</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
            More Than Code, <span className={gradient}>I Build Solutions</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-current/70">
            I studied BCA with a specialization in Data Science at Jagannath University, Delhi. Along the way I
            built SnapClass for face and voice attendance, AI Gym Coach for real-time exercise feedback and
            InterviewAI for interview practice.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-current/70">
            My approach is simple: understand the problem first, build something that works, and keep improving
            it. I work with Python, machine learning, LLMs, RAG pipelines, React and TypeScript.
          </p>
        </div>

        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-sm text-current/60">{stat.label}</dt>
              <dd className={`font-display text-4xl font-extrabold ${gradient}`}>{stat.value}</dd>
            </div>
          ))}
        </dl>

        <header className="mt-28 text-center">
          <p className="text-sm font-bold tracking-widest text-indigo">What drives me</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
            The Values I <span className={gradient}>Build With</span>
          </h2>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-linear-to-r from-blue-800 to-blue-400" />
        </header>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="group rounded-2xl border border-indigo/10 bg-paper-surface p-8 transition duration-300 hover:-translate-y-1.5 hover:border-indigo/35 hover:shadow-xl hover:shadow-blue-900/10 dark:bg-surface"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo/10 text-indigo transition-transform duration-300 group-hover:scale-110">
                <Icon size={24} />
              </span>
              <h3 className="mt-6 font-body text-lg font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-current/60">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
