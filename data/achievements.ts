import type { Achievement } from "@/types/profile";

/**
 * Achievements, drawn from PORTFOLIO_CONTENT.md.
 */
export const achievements: Achievement[] = [
  {
    title: "AMAD FinTech Hackathon",
    organizer: "Tuwaiq Academy",
    date: "July 2026",
    project: "Misnad — AI-Powered Financial Contract Analysis Platform",
    description:
      "Reached the final stage of the AMAD FinTech Hackathon with Misnad, a Generative AI-powered platform that helps users understand financial contracts before signing. During the hackathon I contributed to building an end-to-end contract analysis system spanning OCR, LLM-based extraction, and a bilingual Arabic/English interface.",
    highlights: [
      "Reached the final stage of the hackathon.",
      "Developed a functional bilingual Generative AI FinTech MVP.",
      "Built the product experience in both Arabic and English.",
      "Gained practical experience applying Generative AI to financial technology.",
    ],
  },
];
