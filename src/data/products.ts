export type ProductStatus = "Live" | "Under Development" | "Completed";
export type ProductCategory = "Major" | "Minor";

export type Product = {
  id: string;
  name: string;
  description: string;
  image?: string; 
  stack: string[];
  aiTech: string[];
  github?: string;
  demo?: string;
  caseStudyUrl?: string;
  status: ProductStatus;
  category: ProductCategory;
  tags: string[]; 
};

export const filterTags = [
  "All",
  "Major",
  "Minor",
  "AI",
  "Machine Learning",
  "Data Science",
  "Full Stack",
  "Python",
] as const;

export const products: Product[] = [
  {
    id: "snapclass",
    name: "SnapClass",
    description:
      "Biometric classroom attendance combining face and voice recognition with a Supabase-backed data layer.",
     image: "/images/snapclass.png",
    stack: ["Python", "Streamlit", "Flask", "Supabase", "SQL"],
    aiTech: ["Deep Learning", "Face Recognition", "Voice Recognition", "SVC"],
    github: "https://github.com/Pratyushhirawat/snapclass",
    demo: "https://snapclass-alpha.vercel.app/",
    status: "Live",
    category: "Major",
    tags: ["AI", "Machine Learning", "Data Science", "Python"],
  },
  {
    id: "ai-gym-coach",
    name: "AI Gym Coach",
    description:
      "Real-time pose tracking and rep counting with LLM-generated coaching feedback, spoken back via gTTS.",
      image: "/images/ai-gym-coach.png",
    stack: ["Python", "Streamlit", "WebRTC", "MediaPipe", "OpenCV", "SQLite"],
    aiTech: ["Computer Vision", "Pose Detection", "LLM API", "gTTS"],
    github: "https://github.com/Pratyushhirawat/AI-GYM-COACH",
    demo: "https://ai-fitness-gym-coach.vercel.app/",
    status: "Live",
    category: "Major",
    tags: ["AI", "Data Science", "Machine Learning", "Python"],
  },
  {
    id: "interviewai",
    name: "InterviewAI",
    description:
      "An all-in-one AI career prep platform — resume builder with ATS scoring, an AI-generated learning roadmap, and a voice-based AI interviewer for technical and HR rounds, complete with a built-in code editor.",
      image: "/images/interviewDashboard.jpeg",
    stack: ["React", "Node.js", "Express", "MongoDB", "Redis", "Docker"],
    aiTech: ["AI Voice Interviewer", "LLM Agents", "ATS Resume Scoring", "Speech-to-Text"],
    github: "https://github.com/Pratyushhirawat/interviewAI",
    status: "Completed",
    category: "Major",
    tags: ["AI", "Full Stack", "Major"],
  },
  {
    id: "cloudcraft",
    name: "CloudCraft",
    description:
      "A microservices-based marketplace for digital products. Partners publish and sell, customers pay through Razorpay, and partners get AI-generated sales analytics.",
    image: "/images/cloudcraft.png",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Redis", "Docker"],
    aiTech: ["LangChain", "Groq", "AI Sales Analytics"],
    github: "https://github.com/Pratyushhirawat/CloudCraft",
    status: "Completed",
    category: "Major",
    tags: ["AI", "Full Stack", "Major"],
  },
  {
    id: "syntaxAI",
    name: "SyntaxAI",
    description:
      "Syntax.AI is a full-stack, Cursor-style online code editor. Instead of only suggesting code, its AI agent can actually modify your project: it reads your file tree, creates folders, writes files and updates existing code using tool calls.",
    stack: ["React", "Node.js", "Express", "MongoDB", "SocketIO", "Redux", "Redis", "Firebase", "Razorpay"],
    aiTech: ["Langchain", "Langgraph", "zod", "openrouter"],
    github: "https://github.com/Pratyushhirawat/Syntax.AI",
    status: "Completed",
    category: "Major",
    tags: ["AI", "Full Stack", "Major"],
  },

  // Add your next project here — same shape, new id.
];