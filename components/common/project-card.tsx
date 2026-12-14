import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  title,
  description,
  tags,
  hrefLive,
  hrefRepo,
  highlights,
  featured,
  preview,
}: Project) {
  return (
    <Card
      className={cn(
        "group flex h-full flex-col justify-between overflow-hidden border-border/60 bg-card/80 transition hover:-translate-y-1 hover:shadow-hover motion-reduce:transform-none motion-reduce:transition-none card-padding",
        featured ? "shadow-soft ring-1 ring-accent/40" : "",
      )}
    >
      {preview && (
        <div className="relative mb-6 aspect-[20/9] overflow-hidden rounded-xl">
          <Image
            src={preview}
            alt=""
            fill
            sizes="(min-width: 1152px) 448px, (min-width: 768px) 44vw, 88vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
        </div>
      )}
      <CardHeader className="px-0 pt-0">
        {featured && (
          <span className="mb-2 text-xs font-semibold uppercase tracking-[.2em] text-muted-foreground">
            Featured
          </span>
        )}
        <CardTitle
          className={featured ? "font-display text-3xl font-semibold" : "text-xl font-semibold"}
        >
          {title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4 px-0 pb-0">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
        {highlights?.length ? (
          <ul className="space-y-1 text-sm text-muted-foreground">
            {highlights.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        ) : null}
        {(hrefRepo || hrefLive) && (
          <div className="flex items-center gap-3 text-sm">
            {hrefLive ? (
              <Link
                href={hrefLive}
                aria-label={`Live demo of ${title}`}
                className="inline-flex items-center gap-1 text-foreground hover:text-primary"
              >
                Live <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : null}
            {hrefRepo ? (
              <Link
                href={hrefRepo}
                aria-label={`Repository for ${title}`}
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
              >
                <Github className="h-4 w-4" /> Repo
              </Link>
            ) : null}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
