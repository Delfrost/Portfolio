export type ProjectCategory =
  | "All"
  | "Data Analytics"
  | "Game Development"
  | "Enterprise"
  | "Machine Learning"
  | "Freelance"
  | "Infrastructure"
  | "Web Dev";

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  longDescription?: string;
  techStack: string[];
  category: string[];
  repoUrl?: string | null;
  liveUrl?: string | null;
  previewImage?: string;
  previewVideo?: string;
  featured?: boolean;
  status: "live" | "archived" | "in-progress";
}

export interface SkillCategory {
  category: string;
  accent: "web" | "game" | "data";
  icon: string;
  skills: string[];
}

export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  type: "education" | "training" | "freelance" | "role";
  status: "complete" | "in-progress" | "upcoming";
}
