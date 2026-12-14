import type { Project, SectionCopy } from "@/content/types";

export const projectsSection = {
  eyebrow: "Featured",
  title: "Selected work with gentle ambition",
  subtitle: "Recent projects that balance clarity, craft, and measurable product outcomes.",
} satisfies SectionCopy;

export const projects: Project[] = [
  {
    title: "Aurora Console",
    preview: "/projects/aurora.svg",
    description: "A monitoring dashboard for distributed teams with calm, adaptive theming.",
    tags: ["Next.js", "TypeScript", "Edge"],
    featured: true,
    highlights: ["99.9% uptime", "12k weekly active users"],
  },
  {
    title: "Drift Commerce",
    preview: "/projects/drift.svg",
    description: "A lightweight commerce storefront with buttery page transitions.",
    tags: ["Tailwind", "Stripe", "Animation"],
    featured: true,
    highlights: ["+38% checkout conversion", "1.2s LCP"],
  },
  {
    title: "CalmKit",
    description: "A component system for serene, accessible UI foundations.",
    tags: ["Design System", "Radix", "Docs"],
    featured: false,
    highlights: ["Used by 40+ teams"],
  },
];
