import { experience } from "./experience";
import { faqs } from "./faq";
import { principles } from "./principles";
import { projects } from "./projects";
import { siteConfig } from "./site";
import { testimonials } from "./testimonials";

const catalog = [
  { id: "hero", label: "Home", visible: true },
  { id: "about", label: "About", visible: true },
  { id: "projects", label: "Projects", visible: projects.length > 0 },
  { id: "skills", label: "Skills", visible: siteConfig.skills.length > 0 },
  { id: "experience", label: "Experience", visible: experience.length > 0 },
  { id: "testimonials", label: "Testimonials", visible: testimonials.length > 0 },
  { id: "principles", label: "Principles", visible: principles.length > 0 },
  { id: "faq", label: "FAQ", visible: faqs.length > 0 },
  { id: "contact", label: "Contact", visible: true },
] as const;

export type SectionId = (typeof catalog)[number]["id"];
export const sections = catalog.filter((section) => section.visible);

export function isAvailable(href: string) {
  return !href.startsWith("#") || sections.some((section) => href === `#${section.id}`);
}

export const navigation = siteConfig.nav.filter((item) => isAvailable(item.href));
