import type { IconName } from "../components/Icon";

export interface Project {
  id: number;
  title: string;
  description: string;
  /** Screenshot path. Projects without one show `icon` on a gradient instead. */
  image?: string;
  /** Line icon shown in the drawn phone when there is no screenshot */
  icon?: IconName;
  /** Two colours for the project's gradient panel */
  accent?: [string, string];
  /** Production work, shown as a full card; other projects show in "More projects" */
  featured?: boolean;
  /** Interactive scene shown instead of the drawn phone */
  demo?: "hotels-funnel";
  /** Real app screens that cycle inside the drawn phone */
  screens?: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  metrics?: {
    label: string;
    value: string;
  }[];
}

export interface Skill {
  name: string;
  category:
    | "iOS"
    | "frontend"
    | "backend"
    | "AI and Machine Learning"
    | "tools"
    | "soft";
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image?: string;
  rating: number;
  text: string;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string[];
  technologies?: string[];
  /** Leadership roles show as a compact list beside the job timeline */
  kind?: "job" | "leadership";
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  date: string;
}
