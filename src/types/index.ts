/**
 * Shared types for the Lliffton Analytica site
 */

export interface NavItem {
  label: string;
  href: string;
  children?: readonly { label: string; href: string }[];
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  href: string;
  icon?: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface Stat {
  value: string | number;
  label: string;
  suffix?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  href: string;
}

export interface SolutionCard {
  id: string;
  title: string;
  description: string;
  href: string;
  step?: number;
}
