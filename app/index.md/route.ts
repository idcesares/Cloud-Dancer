import { experience } from "@/content/experience";
import { faqs } from "@/content/faq";
import { principles } from "@/content/principles";
import { projects } from "@/content/projects";
import { type SectionId, sections } from "@/content/sections";
import { siteConfig as site } from "@/content/site";
import { templateConfig } from "@/content/template";
import { testimonials } from "@/content/testimonials";

export const dynamic = "force-static";

export function GET() {
  const { hero, about, contact, links } = site;
  const blocks: Record<SectionId, string[]> = {
    hero: [
      site.headline,
      site.shortBio,
      site.location,
      hero.nowBlurb,
      `Availability — ${hero.availability}`,
      hero.focus,
      ...hero.statusChips,
      ...hero.signals.map((s) => `${s.label} — ${s.value}`),
      site.socialProof.join(", "),
    ],
    about: [...about.paragraphs, ...about.quickFacts.map((f) => `${f.label} — ${f.value}`)],
    projects: projects.flatMap((p) => [
      `### ${p.title}`,
      p.description,
      p.tags.join(", "),
      ...(p.highlights ?? []),
      p.hrefLive ? `[Live](${p.hrefLive})` : "",
      p.hrefRepo ? `[Repository](${p.hrefRepo})` : "",
    ]),
    skills: site.skills.map((s) => `${s.label} — ${s.items.join(", ")}`),
    experience: experience.flatMap((e) => [
      `### ${e.role} · ${e.company}`,
      e.period,
      ...e.bullets,
      e.tech?.join(", ") ?? "",
    ]),
    testimonials: testimonials.map((t) => `> ${t.quote} — ${t.name}, ${t.role}`),
    principles: principles.map((p) => `**${p.title}** — ${p.description}`),
    faq: faqs.flatMap((f) => [`### ${f.question}`, f.answer]),
    contact: [
      contact.subtitle,
      ...contact.actions.map((a) => `[${a.label}](${new URL(a.href, links.website)})`),
      contact.helperText,
      links.website,
      links.github,
      links.linkedin,
      links.x,
    ],
  };
  const text = sections.flatMap(({ id, label }) => [
    id === "hero" ? `# ${site.name}` : `## ${label}`,
    ...blocks[id],
  ]);
  text.push(
    `Template by [${templateConfig.creator.name}](${templateConfig.creator.website}) · [${templateConfig.name}](${templateConfig.repo})`,
  );
  return new Response(`${text.filter(Boolean).join("\n\n")}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
