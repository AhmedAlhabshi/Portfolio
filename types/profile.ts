/**
 * Types describing the personal profile, experience, education, skills and
 * contact information. Data lives in `data/` — never hardcode in components.
 */

export interface Language {
  name: string;
  /** e.g. "Native", "Fluent", "Intermediate" */
  level: string;
}

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface Profile {
  name: string;
  arabicName?: string;
  title: string;
  location: string;
  email: string;
  /** Optional — only display publicly if the owner has confirmed. */
  phone?: string;
  social: SocialLinks;
  /** Path to the downloadable CV under /public, or empty if not yet added. */
  cvUrl?: string;

  /** Hero + availability copy. */
  headline: string;
  shortIntro: string;
  availability?: string;

  /** About section. */
  aboutShort: string;
  aboutFull: string[];
  strengths: string[];

  languages: Language[];
}

export interface ExperienceItem {
  company: string;
  position: string;
  location: string;
  /** Human-readable range, e.g. "2024 — Present". Placeholder if unknown. */
  period: string;
  description?: string;
  responsibilities: string[];
  achievements?: string[];
}

export interface GraduationProject {
  name: string;
  category?: string;
  description: string;
  technologies?: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  topics?: string[];
  graduationProject?: GraduationProject;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  /** Public verification link — opened in a new tab. */
  credentialUrl?: string;
}

export interface Achievement {
  title: string;
  organizer?: string;
  date?: string;
  /** Related project, if any. */
  project?: string;
  description: string;
  /** Short outcome bullets. */
  highlights?: string[];
}

export interface ContactInfo {
  message: string;
  email: string;
  location: string;
  social: SocialLinks;
  phone?: string;
  preferredMethod?: string;
}
