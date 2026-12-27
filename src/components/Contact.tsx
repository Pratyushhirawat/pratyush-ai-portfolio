import { useState, type ChangeEvent, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { personal } from "../data/resume";
import Faq from "./Faq";

const digits = personal.phone.replace(/\D/g, "");

const details = [
  { icon: Phone, label: "Phone", value: personal.phone, href: `tel:+${digits}` },
  { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: MapPin, label: "Location", value: personal.location },
  { icon: GithubIcon, label: "GitHub", value: "View profile", href: personal.github },
  { icon: LinkedinIcon, label: "LinkedIn", value: "View profile", href: personal.linkedin },
];

const box = "rounded-3xl border border-indigo/15 bg-paper-surface p-6 sm:p-9 dark:bg-surface";
const input =
  "mt-2 w-full rounded-xl border border-current/10 bg-current/5 px-4 py-3 outline-none transition-colors focus:border-indigo";

const empty = { name: "", email: "", phone: "", company: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);

  const bind = (name: keyof typeof empty) => ({
    id: name,
    value: form[name],
    className: input,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [name]: e.target.value })),
  });

  // visitor ka mail app khulta hai, saari details bhari hui
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const body = [
      form.message,
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      form.company && `Company: ${form.company}`,
    ]
      .filter((line) => line !== "")
      .join("\n");
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="relative">
      <header className="navy-glow px-5 pt-36 pb-16 text-center">
        <p className="text-sm font-bold tracking-widest text-indigo">Get in touch</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-5xl font-extrabold leading-tight sm:text-7xl">
          Got an Idea?{" "}
          <span className="bg-linear-to-r from-blue-800 to-blue-400 bg-clip-text text-transparent dark:from-blue-300 dark:to-blue-100">
            Let’s Make It Real
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-current/70">
          Tell me what you’re working on, whether it’s a job opening, a project or an AI idea.
        </p>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <div className={box}>
            <h2 className="font-display text-2xl font-bold">Contact information</h2>
            <ul className="mt-6 space-y-5">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo/10 text-indigo">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-current/50">{label}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className="break-all hover:text-indigo">
                        {value}
                      </a>
                    ) : (
                      <p>{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form onSubmit={handleSubmit} className={box}>
          <h2 className="font-display text-2xl font-bold">Send me a message</h2>
          <p className="mt-2 text-current/60">Fields marked * are required.</p>

          <div className="mt-7 grid gap-5 text-sm font-semibold sm:grid-cols-2">
            <label>Full name *<input required placeholder="Your full name" {...bind("name")} /></label>
            <label>Email address *<input required type="email" placeholder="you@company.com" {...bind("email")} /></label>
            <label>Phone number<input type="tel" placeholder="+91 XXXXX XXXXX" {...bind("phone")} /></label>
            <label>Company<input placeholder="Your company name" {...bind("company")} /></label>
            <label className="sm:col-span-2">Subject *<input required placeholder="What can I help you with?" {...bind("subject")} /></label>
            <label className="sm:col-span-2">Message *<textarea required rows={6} placeholder="Describe your project or role…" {...bind("message")} /></label>
          </div>

          <button type="submit" className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-800 to-blue-500 py-4 font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-0.5">
            Send message <Send size={18} />
          </button>
          <p className="mt-4 text-center text-sm text-current/50">This opens your email app with the message ready to send.</p>
        </form>
      </div>

      <div className="pt-20">
        <Faq />
      </div>
    </section>
  );
}