export const interests = [
  { icon: "⚙️", label: "Backend Development & Scalable Systems" },
  { icon: "🧩", label: "Data Structures, Algorithms & Problem Solving" },
  { icon: "🤖", label: "Machine Learning & Intelligent Applications" },
  { icon: "🏗️", label: "Software Engineering & System Design" },
  { icon: "🖥️", label: "System Design" },
  { icon: "🔌", label: "API Development with Java & Spring Boot" },
] as const;

export const courses = [
  {
    slug: "cpen-212",
    title: "CPEN 212: Computing Systems II",
    tag: "Systems",
    term: "Winter 2023 T2",
    summary:
      "Procedure calls, memory, VM, concurrency, linking, c files, and networks.",
    body: [
      "Procedure calls & calling conventions",
      "Memory & virtual memory",
      "Concurrency primitives and common pitfalls",
      "Linking & object files",
      "C file I/O and networking fundamentals",
    ],
  },
] as const;

export const projects = [
  {
    slug: "aicodeassistant",
    title: "AI Code Assistant",
    summary:
      "An assistant-focused project for code support and developer productivity workflows.",
    tag: "Java / AI",
    href: "https://github.com/rishikabarve/aicodeassistant",
    image: "/project-aicodeassistant.svg",
    body: [
      "Designed and implemented a coding assistant workflow.",
      "Focused on practical developer tooling and automation.",
      "Built for better productivity and code quality support.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/rishikabarve/aicodeassistant" },
    ],
  },
  {
    slug: "loan-approval-system",
    title: "Loan Approval System",
    summary:
      "A machine learning-driven system to evaluate loan applications and improve approval decision consistency.",
    tag: "ML / Backend",
    href: "/projects/loan-approval-system",
    image: "/project-loan-approval.svg",
    body: [
      "Built a predictive model for loan eligibility analysis.",
      "Used structured applicant and financial features for classification.",
      "Focused on improving decision speed, consistency, and practical usability.",
    ],
    links: [{ label: "Project Details", href: "#" }],
  },
] as const;

export type Course = (typeof courses)[number];
export type Project = (typeof projects)[number];

