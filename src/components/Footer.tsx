import { Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { personal } from "../data/resume";
import { products } from "../data/products";

const pages = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

const services = ["AI applications", "AI agents & chatbots", "RAG systems", "Machine learning models", "Data dashboards"];

const contacts = [
  { icon: Phone, text: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
  { icon: Mail, text: personal.email, href: `mailto:${personal.email}` },
  { icon: MapPin, text: personal.location },
];

const socials = [
  { icon: LinkedinIcon, href: personal.linkedin, label: "LinkedIn" },
  { icon: GithubIcon, href: personal.github, label: "GitHub" },
  { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
];

const link = "text-current/65 transition hover:text-indigo hover:underline underline-offset-4";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-current/10">
      {/* niche beech wala navy glow */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_45%_100%_at_50%_100%,rgba(43,85,196,0.22),transparent)]" />

      <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <img src="/favicon.png" alt="" className="h-11 w-11" />
              <span className="font-display text-xl font-bold text-indigo">PH Studios</span>
            </a>
            <p className="mt-5 max-w-xs leading-relaxed text-current/65">
              I’m {personal.name}, a Data Science graduate building apps with AI, machine learning and LLMs.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {contacts.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon size={16} className="shrink-0 text-indigo" />
                  {href ? <a href={href} className={`${link} break-all`}>{text}</a> : <span className="text-current/65">{text}</span>}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-current/15 transition hover:-translate-y-0.5 hover:border-indigo hover:text-indigo">
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold">Explore</h3>
            <ul className="mt-5 space-y-3">
              {pages.map((p) => (
                <li key={p.label}><a href={p.href} className={link}>{p.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold">Projects</h3>
            <ul className="mt-5 space-y-3">
              {products.map((p) => (
                <li key={p.name}><a href="#products" className={link}>{p.name}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold">What I build</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s}><a href="#contact" className={link}>{s}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-current/10 pt-6 text-sm text-current/55">
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <a href="/resume.pdf" download className={link}>Download resume</a>
        </div>
      </div>
    </footer>
  );
}