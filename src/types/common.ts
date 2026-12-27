import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  /** Section id on the landing page. */
  id: string;
}

export interface Service {
  id: string;
  title: string;
  footerLabel?: string;
  description: string;
  icon: LucideIcon;
  image?: { src: string; alt: string; position?: string };
}

export interface Faq {
  question: string;
  answer: string;
}
