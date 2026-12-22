import type { ExperienceItem } from "@/types/profile";

/**
 * Work experience, drawn from PORTFOLIO_CONTENT.md.
 */
export const experience: ExperienceItem[] = [
  {
    company: "BTC Networks (Baud Telecom Company)",
    position: "Artificial Intelligence Specialist",
    location: "Saudi Arabia",
    period: "2026 - Present",
    responsibilities: [],
  },
  {
    company: "Diamond Tools & Equipment",
    position: "IT Engineer & Web Developer",
    location: "Jeddah, Saudi Arabia",
    period: "January 2026 — Present",
    description:
      "Responsible for supporting the company's IT operations while developing and improving its digital platforms. My work combines technical support, web development, product data management, and building internal and customer-facing systems that support daily operations and digital growth.",
    responsibilities: [
      "Develop and improve the company's existing website.",
      "Build a new bilingual e-commerce platform for industrial tools and equipment.",
      "Manage IT-related tasks, systems, and technical issues.",
      "Support employees with hardware, software, and access problems.",
      "Organize and maintain product information, images, categories, and digital content.",
      "Develop internal solutions that support business operations.",
      "Coordinate technical requirements with operational and business needs.",
      "Maintain and improve website features, customer journeys, and administrative tools.",
    ],
    achievements: [
      "Developed a full-stack bilingual e-commerce platform using Next.js, TypeScript, Supabase, and Tailwind CSS, covering product browsing, search, authentication, cart, checkout, and order management.",
      "Built an administrative dashboard for managing products, categories, brands, orders, companies, and quotation requests.",
      "Organized and migrated product data, images, categories, brands, and specifications into a structured digital system, reducing reliance on manual content management.",
    ],
  },
  {
    company: "Saudi Airlines",
    position: "IT Help Desk Intern",
    location: "Jeddah, Saudi Arabia",
    period: "June 2025 — July 2025",
    description:
      "Completed an IT Help Desk internship in a professional corporate environment, supporting users with common hardware, software, and access-related issues while gaining practical experience in technical support and day-to-day IT operations.",
    responsibilities: [
      "Supported users with basic hardware and software issues.",
      "Assisted with troubleshooting common technical problems.",
      "Helped with day-to-day IT support tasks.",
      "Escalated issues when they required higher-level technical support.",
      "Communicated with users to understand and resolve technical issues.",
      "Followed internal procedures and support workflows.",
    ],
    achievements: [
      "The internship was originally planned for one month and was extended for an additional month after I adapted quickly to the work environment and responsibilities.",
    ],
  },
];
