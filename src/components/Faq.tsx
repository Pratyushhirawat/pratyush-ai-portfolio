const faqs = [
  {
    q: "Can you build a project for me?",
    a: "Yes. I can build web apps with React and TypeScript, Python tools, dashboards and AI features. Tell me your idea and what it should do, and we can decide the scope together.",
  },
  {
    q: "Can you build an AI agent or chatbot?",
    a: "Yes. I work with LLM APIs, LangChain and RAG pipelines, so an agent or chatbot can answer from your own documents or carry out multi-step tasks.",
  },
  {
    q: "Can you train a machine learning model?",
    a: "Yes, for tasks like classification and regression. How well it works depends a lot on your data, so we would look at that first.",
  },
  {
    q: "You are a student or fresher. Can I trust you with my project?",
    a: "I recently completed my BCA in Data Science and have built working projects such as SnapClass and AI Gym Coach. You can try them and read the code before deciding.",
  },
  {
    q: "Do you help students with their college projects?",
    a: "I can guide you, explain the concepts and help you fix problems, so that you understand your own project and can present it.",
  },
  {
    q: "How much time and money will it take?",
    a: "It depends on the features. Send me the details through the form above and I will reply with an estimate.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="relative px-5 pb-28">
      <header className="text-center">
        <p className="text-sm font-bold tracking-widest text-indigo">FAQs</p>
        <h2 className="mt-4 font-display text-4xl font-extrabold sm:text-6xl">
          Common{" "}
          <span className="bg-linear-to-r from-blue-800 to-blue-400 bg-clip-text text-transparent dark:from-blue-300 dark:to-blue-100">
            Questions
          </span>
        </h2>
        <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-linear-to-r from-blue-800 to-blue-400" />
      </header>

      <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {faqs.map(({ q, a }) => (
          <article
            key={q}
            className="rounded-2xl border border-indigo/15 bg-paper-surface p-8 transition duration-300 hover:-translate-y-1 hover:border-indigo/40 hover:shadow-xl hover:shadow-blue-900/10 dark:bg-surface"
          >
            <h3 className="font-body text-lg font-bold">{q}</h3>
            <p className="mt-3 leading-relaxed text-current/60">{a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
