/**
 * Types describing a portfolio project.
 * Data lives in `data/projects.ts` — never hardcode content in components.
 */

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectTechGroup {
  /** e.g. "Frontend", "Backend & Database", "AI & Data" */
  category: string;
  items: string[];
}

export interface Project {
  /** URL-safe unique identifier, used for routing: /projects/[slug] */
  slug: string;
  name: string;
  /** Optional Arabic name for bilingual display. */
  arabicName?: string;
  category: string;
  /** Optional category wording used only on the project card. */
  cardCategory?: string;
  /** Short one-line summary shown on cards. */
  summary: string;
  /** Path under /public, e.g. "/images/projects/misnad/misnad-cover.png" */
  coverImage: string;
  /** Controls how the homepage cover fits its fixed media frame. */
  cardImageFit?: "cover" | "contain";
  status?: string;
  /** Optional concise achievement label used only on the project card. */
  cardAchievement?: string;
  featured: boolean;

  /** Long-form fields for the individual project page. */
  problem?: string;
  solution?: string;
  role?: string[];
  features?: string[];
  technologies?: ProjectTechGroup[];
  challenges?: string[];
  /** Narrative of how the challenges were addressed. */
  howSolved?: string[];
  result?: string;

  /** Additional screenshots for the project page (paths under /public). */
  gallery?: string[];
  links?: ProjectLink[];
}
