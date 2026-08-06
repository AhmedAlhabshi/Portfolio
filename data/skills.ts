import type { SkillCategory } from "@/types/profile";

/**
 * Skills grouped by category, drawn from PORTFOLIO_CONTENT.md.
 * No proficiency percentages are used by design.
 */
export const skills: SkillCategory[] = [
  {
    category: "Artificial Intelligence",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "LLM Integration",
      "RAG",
      "OCR",
      "Prompt Engineering",
      "TensorFlow",
      "Data Processing",
    ],
  },
  {
    category: "Frontend Development",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Responsive Design",
      "RTL Interfaces",
    ],
  },
  {
    category: "Backend Development",
    skills: [
      "Node.js",
      "Express",
      "FastAPI",
      "REST APIs",
      "Authentication",
      "API Integration",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "Supabase", "Drizzle ORM", "Database Design"],
  },
  {
    category: "Automation",
    skills: [
      "n8n",
      "Webhooks",
      "Telegram Bots",
      "Google APIs",
      "Workflow Automation",
    ],
  },
  {
    category: "Tools & Deployment",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "Cloudflare",
      "VS Code",
    ],
  },
];
