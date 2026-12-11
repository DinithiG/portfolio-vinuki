export interface Link {
  text: string;
  href: string;
}

export interface SiteConfig {
  title: string;
  description: string;
  lang: string;
  author: string;
  initials: string;
  navLinks: Link[];
  socialLinks: Link[];
  socialImage: string;
  resume?: string;
}

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  location?: string;
  summary: string[];
  tags?: string[];
}

export interface Project {
  name: string;
  subtitle?: string;
  summary: string;
  image?: string;
  category?: string;
  links?: Link[];
}

export interface Education {
  title: string;
  place: string;
  years: string;
  note?: string;
}

export interface SiteContent {
  hero: {
    greeting: string;
    headline: string;
    highlight: string;
    summary: string;
    image: string;
    location: string;
    available: boolean;
    availableText: string;
  };
  now: { emoji: string; text: string }[];
  stats: { value: string; label: string }[];
  skills: { group: string; items: string[] }[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  about: {
    paragraphs: string[];
    funFacts: string[];
    email?: string;
    phone?: string;
  };
}
