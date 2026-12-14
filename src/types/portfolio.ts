export type ProjectMockupKind =
  | "busnett"
  | "loan-made-easy"
  | "desktoprealm"
  | "exosky"
  | "password-analyzer";

export type ProjectLayoutVariant = "featured" | "tall" | "standard";

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  tagline: string;
  shortDescription: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  technologies: string[];
  layout: ProjectLayoutVariant;
  accent: "blue" | "orange";
  mockup: ProjectMockupKind;
  liveUrl?: string;
  repoUrl?: string;
  caseStudy: {
    overview: string;
    challenge: string;
    approach: string[];
    designDecisions: string[];
    technicalNotes: string;
    outcomes: string[];
    metrics: CaseStudyMetric[];
  };
}

export type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Backend & Data"
  | "Design & Craft";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  note: string;
  code: string;
  accent?: "blue" | "orange";
}

export type ExperienceCategory =
  | "Internship"
  | "Leadership"
  | "Hackathon"
  | "Certification";

export interface ExperienceItem {
  id: string;
  category: ExperienceCategory;
  period: string;
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
  badge?: string;
}

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
  kind: "email" | "github" | "linkedin" | "dribbble" | "x";
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  score: string;
  notes?: string[];
}
