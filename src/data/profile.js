import { projects } from "./projects";

export const profile = {
  name: "Taha",
  fullName: "Muhammad Taha Irfan",
  email: "tahairfan549@gmail.com",
  github: "https://github.com/Taha-tech05",
  githubLabel: "github.com/Taha-tech05",
  linkedin: "https://linkedin.com/in/taha-irfan05",
  linkedinLabel: "linkedin.com/in/taha-irfan05",
  intro:
    "Computer Science student at FAST‑NUCES Islamabad and Full‑Stack Developer building scalable web apps and AI‑driven systems with React, Next.js, Node.js, PostgreSQL, C++ and Python.",
  bio: "I'm Muhammad Taha Irfan, a results-driven Computer Science student at FAST NUCES Islamabad (CGPA 3.75/4.0) and Full-Stack Developer. I architect scalable web applications with React.js, Next.js and Node.js, with deep proficiency in PostgreSQL, C++ and Python. I'm experienced across the Machine Learning lifecycle (data preprocessing, model fine-tuning, evaluation) and in integrating intelligent agents into high-performance systems. A proactive builder, I merge 3D visualizations with clean code to solve complex, unstructured problems through collaborative research.",
  metrics: [
    { num: String(projects.length), label: "projects built" },
    { num: "2–3", label: "schools served by live CMS" },
    { num: "5", label: "role-based dashboards in CMS" },
    { num: "1,000+", label: "students supported by CMS" },
  ],
  focus: [
    { title: "Full‑Stack Development", text: "React, Next.js, Node/Express, Postgres/Prisma" },
    { title: "AI/ML Systems", text: "LangGraph agents, Gemini API, applied ML" },
    { title: "Backend Developer", text: "REST APIs, relational schemas, auth, real-time" },
    { title: "C++ Developer", text: "Systems & simulation: scheduling, pathfinding" },
    { title: "Parallel Computing", text: "Batched queries, parallel migration pipelines" },
    { title: "3D Visualization / AI Agents", text: "React Three Fiber, multi-agent orchestration" },
  ],
};
