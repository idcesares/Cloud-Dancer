import { sections } from "@/content/sections";
import { siteConfig as site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const url = site.links.website;
  return new Response(
    [
      `# ${site.seo.title}`,
      "",
      `> ${site.seo.description}`,
      "",
      "## Pages",
      "",
      `- [Portfolio](${url}/)`,
      `- [Markdown](${url}/index.md)`,
      `- [Sitemap](${url}/sitemap.xml)`,
      "",
      "## Sections",
      "",
      ...sections.map(({ label, id }) => `- [${label}](${url}/#${id})`),
      "",
    ].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
