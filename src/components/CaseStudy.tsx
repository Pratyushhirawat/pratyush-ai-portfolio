import { useState, type ReactNode } from "react";
import { products } from "../data/products";
import { GithubIcon } from "./icons";

type Pairs = [string, string][];
type Study = {
  tagline: string; problem: string; solution: string; motive: string;
  use: string[]; features: Pairs; flow: string[]; steps: Pairs;
  mix: [string, number][]; // har layer mein kitni technologies
  code?: [string, number][]; // repo mein code ki lines (Dec 2026)
  video: string; // jaise "/videos/snapclass.mp4"
  challenges: string[]; learned: string[];
};

export const studies: Record<string, Study> = {
  snapclass: {
    tagline: "Attendance with face and voice",
    problem: "Calling attendance by hand takes class time, and one student can answer for another.",
    solution: "SnapClass identifies students by face and voice and stores their attendance.",
    motive: "To make classroom attendance quicker and harder to fake by checking who the student actually is.",
    use: ["Open the app from the landing page.", "Enrol students with their face and voice.", "Start attendance and let students verify themselves.", "View the saved attendance records."],
    features: [["Face recognition", "Identifies a student from the camera."], ["Voice recognition", "A second check using the student’s voice."], ["Saved records", "Attendance is kept in Supabase."], ["Web interface", "Built with Streamlit, with a Flask landing page."]],
    flow: ["Camera and microphone", "Streamlit app", "Face and voice models", "SVC classifier", "Supabase attendance record"],
    steps: [["Capture", "The app takes the face and voice input."], ["Recognise", "Models turn them into features and an SVC picks the student."], ["Record", "The result is saved as attendance."]],
    mix: [["Languages", 2], ["App framework", 2], ["AI / ML", 4], ["Data", 1]],
    video: "/videos/snapclass.mp4", challenges: [], learned: [],
  },
  "ai-gym-coach": {
    tagline: "A webcam trainer that counts and corrects",
    problem: "People training alone often cannot tell whether their form is right.",
    solution: "AI Gym Coach counts reps, checks form through your webcam and speaks feedback for five exercises.",
    motive: "To give form feedback during a workout to people who do not have a trainer beside them.",
    use: ["Log in to the app.", "Choose an exercise, sets and reps.", "Allow the camera and keep your body in view.", "Exercise and listen to the coach."],
    features: [["Pose detection", "Tracks body landmarks in live video."], ["Rep and set counting", "Based on joint angles."], ["Form checks", "Squats, push-ups, curls, shoulder press and lunges."], ["Voice coach", "Short spoken corrections, at least 5 seconds apart."]],
    flow: ["Webcam", "WebRTC video stream", "MediaPipe pose landmarks", "Joint angles and form check", "LLM feedback through Groq", "Speech with gTTS"],
    steps: [["Detect", "MediaPipe finds body points in each frame."], ["Measure", "Angles decide the stage; a squat goes below 100° and back to 160° for one rep."], ["Coach", "A form issue goes to the LLM and the reply is spoken."]],
    mix: [["Languages", 1], ["App and video", 2], ["Vision / AI", 4], ["Data", 1]],
    code: [["Exercise detectors", 378], ["Services (coaching, vision, data)", 674], ["App and styling", 360]],
    video: "/videos/GymCoachVideo.mp4", challenges: [], learned: [],
  },
  interviewai: {
    tagline: "Resume, roadmap and mock interview in one place",
    problem: "Job preparation is usually split across separate tools for the resume, study plan and practice.",
    solution: "InterviewAI combines a resume builder with ATS scoring, a learning roadmap and a voice interviewer.",
    motive: "To let a candidate prepare for a job from start to finish on one platform.",
    use: ["Sign in.", "Build or upload your resume and check the ATS score.", "Generate a roadmap and open its videos and articles.", "Start a technical or HR interview and answer by voice or typing.", "Read your feedback on the dashboard."],
    features: [["ATS checker", "A score with suggestions for your resume."], ["AI roadmap", "Steps with YouTube lectures and articles."], ["Voice interview", "Technical and HR rounds."], ["Code editor", "Speak or type coding answers."]],
    flow: ["React frontend", "API gateway", "Auth, Resume, Roadmap, Interview, Billing", "LangGraph agents and LLM", "MongoDB and Redis"],
    steps: [["Roadmap", "One agent writes the roadmap and a second adds resources."], ["Interview", "A graph routes to the question agent or the feedback agent."], ["Summary", "When the interview ends, a summary agent writes the report."]],
    mix: [["Frontend", 1], ["Backend", 2], ["Data and DevOps", 3], ["AI", 4]],
    code: [["Frontend", 3231], ["Interview service", 1092], ["Roadmap service", 494], ["Resume service", 346], ["Auth service", 184], ["Billing service", 163]],
    video: "/videos/interviewAI.mp4", challenges: [], learned: [],
  },
  cloudcraft: {
    tagline: "A marketplace for digital products",
    problem: "Creators need one place to sell digital products, get paid and understand their sales.",
    solution: "A microservices marketplace with roles for customers, partners and admins.",
    motive: "To build a complete selling flow: publishing, payment, delivery, payouts and analytics.",
    use: ["Sign in with Google.", "Partners publish products from their dashboard.", "Customers browse, pay with Razorpay and download.", "Admins manage partners and record payouts."],
    features: [["Partner dashboard", "Create products and see sales."], ["Payments", "Razorpay checkout with email confirmation."], ["Admin panel", "Activate partners and view orders."], ["AI analytics", "Sales insights written by a model."]],
    flow: ["React frontend", "API gateway", "Auth, Product, Order, AI", "MongoDB and Redis", "Razorpay, email and Groq"],
    steps: [["Gateway", "Applies CORS and rate limiting, then forwards the request."], ["Services", "Each service handles one job."], ["After payment", "The customer can download and gets an email."]],
    mix: [["Frontend", 2], ["Backend", 2], ["Data and DevOps", 3], ["AI", 3]],
    code: [["Frontend", 4436], ["Auth service", 594], ["Order service", 490], ["Product service", 390], ["AI service", 188]],
    video: "/videos/CloudCraft.mp4", challenges: [], learned: [],
  },
  syntaxAI: {
    tagline: "A browser IDE with an agent that edits files",
    problem: "Many coding assistants only suggest code and leave the file changes to you.",
    solution: "Syntax.AI is an online editor whose agent creates and updates your project files.",
    motive: "To explore how AI agents, a live terminal, payments and services work together in one product.",
    use: ["Sign in with Google and create a project.", "Ask the AI chat for what you want to build.", "Check the files in the explorer and editor.", "Preview the result or use the terminal."],
    features: [["AI agent", "Creates, updates and deletes files with tools."], ["Monaco editor", "With a nested file explorer."], ["Terminal", "A real shell in the browser."], ["Preview and credits", "Live preview; top up with Razorpay."]],
    flow: ["React and Monaco editor", "API gateway", "Project, File, AI, Terminal, Payment", "LangGraph agent ⇄ file tools", "Updated files and live preview"],
    steps: [["Read", "The agent looks at the file tree and needed files."], ["Act", "It calls tools to change the project."], ["Loop", "Results return to the model until no more tools are called."]],
    mix: [["Frontend", 2], ["Backend", 4], ["Data and services", 4], ["AI", 4]],
    code: [["Frontend", 2313], ["AI service", 937], ["File service", 274], ["Terminal service", 205], ["Payment service", 180], ["Auth service", 173], ["Project service", 171]],
    video: "/videos/SyntaxAI.mp4", challenges: [], learned: [],
  },
};

// squat ke ek rep mein knee angle (samjhane ke liye example, measured data nahi)
function SquatChart() {
  const y = (angle: number) => 200 - angle;
  return (
    <figure className="rounded-2xl border border-indigo/10 bg-paper-surface p-5 dark:bg-surface">
      <svg viewBox="0 0 400 200" className="w-full" role="img" aria-label="Knee angle falling below 100 degrees and rising above 160 degrees">
        {[160, 100].map((a) => (
          <g key={a}>
            <line x1="0" x2="400" y1={y(a)} y2={y(a)} className="stroke-current/30" strokeDasharray="5 5" />
            <text x="4" y={y(a) - 5} className="fill-current text-[11px]">{a}°</text>
          </g>
        ))}
        <path d={`M30 ${y(175)} C110 ${y(175)} 130 ${y(80)} 200 ${y(80)} S290 ${y(175)} 380 ${y(175)}`} fill="none" strokeWidth="3" className="stroke-indigo" />
        <text x="175" y="140" className="fill-current text-[11px]">down</text>
        <text x="335" y="18" className="fill-current text-[11px]">1 rep</text>
      </svg>
      <figcaption className="mt-3 text-sm text-current/55">Example of one squat: the knee angle drops below 100°, then returns above 160°.</figcaption>
    </figure>
  );
}

const card = "rounded-2xl border border-indigo/10 bg-paper-surface p-6 dark:bg-surface";
const colors = ["#1b2f5e", "#3d5a94", "#8fa6d0", "#bccbe6"];

function Section({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="mt-20">
      <p className="text-sm font-bold tracking-widest text-indigo">{label}</p>
      <h2 className="mt-2 mb-7 font-display text-3xl font-extrabold">{title}</h2>
      {children}
    </section>
  );
}

function Donut({ data }: { data: [string, number][] }) {
  const total = data.reduce((sum, [, n]) => sum + n, 0);
  let start = 0;
  const stops = data.map(([, n], i) => {
    const from = start;
    start += (n / total) * 100;
    return `${colors[i]} ${from}% ${start}%`;
  });
  return (
    <figure className={card}>
      <figcaption className="font-bold">Technologies by layer</figcaption>
      <div className="mx-auto mt-5 flex h-44 w-44 items-center justify-center rounded-full" style={{ background: `conic-gradient(${stops.join(",")})` }}>
        <span className="flex h-28 w-28 items-center justify-center rounded-full bg-paper-surface text-3xl font-bold dark:bg-surface">{total}</span>
      </div>
      <ul className="mt-5 space-y-2 text-sm">
        {data.map(([name, n], i) => (
          <li key={name} className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: colors[i] }} />{name}<span className="ml-auto">{n}</span></li>
        ))}
      </ul>
    </figure>
  );
}

function Bars({ data }: { data: [string, number][] }) {
  const max = Math.max(...data.map(([, n]) => n));
  return (
    <figure className={card}>
      <figcaption className="font-bold">Lines of code by part</figcaption>
      {data.map(([name, n]) => (
        <div key={name} className="mt-4 text-sm">
          <p className="flex justify-between gap-3"><span>{name}</span><span>{n.toLocaleString()}</span></p>
          <div className="mt-1 h-2.5 rounded-full bg-indigo/10"><div className="h-full rounded-full bg-indigo" style={{ width: `${(n / max) * 100}%` }} /></div>
        </div>
      ))}
      <p className="mt-4 text-xs text-current/50">Non-blank lines counted from the GitHub repo.</p>
    </figure>
  );
}

export default function CaseStudy({ id }: { id: string }) {
  const product = products.find((p) => p.id === id);
  const study = studies[id];
  const [noVideo, setNoVideo] = useState(false);
  if (!product || !study) return null;

  return (
    <article className="pb-24">
      <header className="navy-glow px-5 pt-36 pb-12 text-center">
        <a href="#products" className="text-sm font-semibold text-indigo hover:underline">← All products</a>
        <h1 className="mt-6 font-display text-5xl font-extrabold sm:text-7xl">{product.name}</h1>
        <p className="mt-4 text-xl text-current/70">{study.tagline}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-semibold">
          {product.demo && <a href={product.demo} target="_blank" rel="noreferrer" className="rounded-xl bg-blue-700 px-6 py-3 text-white">Live Demo</a>}
          {product.github && <a href={product.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl border border-current/15 px-6 py-3 hover:text-indigo"><GithubIcon size={16} /> GitHub</a>}
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5">
        {/* video ho to player, warna project ka naam */}
        {study.video && !noVideo ? (
          <video
            key={study.video}
            src={study.video}
            onError={() => setNoVideo(true)}
            poster={product.image}
            controls
            playsInline
            preload="metadata"
            className="aspect-video w-full rounded-2xl bg-ink"
          />
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl bg-linear-to-br from-blue-900 to-blue-600 px-6 text-center text-white">
            <p className="font-display text-4xl font-extrabold sm:text-6xl">{product.name}</p>
            <p className="mt-3 text-white/75">Video coming soon</p>
          </div>
        )}

        <Section label="Why" title="Why this project">
          <div className="grid gap-5 md:grid-cols-3">
            {[["The problem", study.problem], ["The motive", study.motive], ["What I built", study.solution]].map(([title, text]) => (
              <div key={title} className={card}><h3 className="font-body font-bold text-indigo">{title}</h3><p className="mt-3 leading-relaxed text-current/70">{text}</p></div>
            ))}
          </div>
        </Section>

        <Section label="Usage" title="How to use it">
          <ol className="space-y-3">
            {study.use.map((step, i) => (
              <li key={step} className={`${card} flex items-center gap-4`}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 font-bold text-white">{i + 1}</span>{step}
              </li>
            ))}
          </ol>
        </Section>

        <Section label="Features" title="What it can do">
          <div className="grid gap-5 sm:grid-cols-2">
            {study.features.map(([title, text]) => (
              <div key={title} className={`${card} transition hover:-translate-y-1 hover:border-indigo/35 hover:shadow-xl`}><h3 className="font-body font-bold">{title}</h3><p className="mt-2 text-current/65">{text}</p></div>
            ))}
          </div>
        </Section>

        <Section label="Architecture" title="How it works">
          <div className="grid items-start gap-6 md:grid-cols-2">
            <ol className={`${card} flex flex-col items-center`}>
              {study.flow.map((step, i) => (
                <li key={step} className="flex w-full flex-col items-center">
                  {i > 0 && <span aria-hidden className="py-1 text-indigo">↓</span>}
                  <span className="w-full rounded-xl border border-indigo/25 bg-indigo/10 px-4 py-3 text-center text-sm font-semibold">{step}</span>
                </li>
              ))}
            </ol>
            <div className="space-y-4">
              {study.steps.map(([title, text]) => (
                <div key={title} className={card}><h3 className="font-body font-bold">{title}</h3><p className="mt-2 text-current/65">{text}</p></div>
              ))}
            </div>
          </div>
        </Section>

        <Section label="Graphs" title="The project in numbers">
          <div className="grid items-start gap-6 md:grid-cols-2">
            <Donut data={study.mix} />
            {study.code && <Bars data={study.code} />}
            {id === "ai-gym-coach" && <SquatChart />}
          </div>
        </Section>

        <Section label="Tools" title="Tech stack">
          <ul className="flex flex-wrap gap-2">
            {[...product.stack, ...product.aiTech].map((t) => <li key={t} className="rounded-full border border-indigo/20 bg-indigo/10 px-4 py-2 text-sm font-semibold">{t}</li>)}
          </ul>
        </Section>

        {[["Challenges I faced", study.challenges] as const, ["What I learned", study.learned] as const].map(([title, items]) =>
          items.length > 0 && (
            <Section key={title} label="Reflection" title={title}>
              <ul className={`${card} list-disc space-y-2 pl-10`}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
            </Section>
          ),
        )}
      </div>
    </article>
  );
}