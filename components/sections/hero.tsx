import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CloudBackground } from "@/components/cloud/cloud-background";
import { Container } from "@/components/common/container";
import { SocialLinks } from "@/components/common/social-links";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { isAvailable } from "@/content/sections";
import { siteConfig } from "@/content/site";

export function Hero() {
  const hero = siteConfig.hero;

  return (
    <section id="hero" className="section isolate relative overflow-hidden pt-24 sm:pt-32">
      <CloudBackground />
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <FadeIn className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground">
              {siteConfig.location}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-foreground sm:text-6xl">
              {siteConfig.name}
              <span className="block text-primary">{siteConfig.headline}</span>
            </h1>
            <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
              {siteConfig.shortBio}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {Object.values(siteConfig.ctas)
                .filter((cta) => isAvailable(cta.href))
                .map((cta) => (
                  <Button
                    key={cta.label}
                    asChild
                    size="lg"
                    className="max-sm:px-4 max-sm:text-sm"
                    variant={cta === siteConfig.ctas.primary ? "default" : "secondary"}
                  >
                    <Link href={cta.href}>{cta.label}</Link>
                  </Button>
                ))}
              <Link
                href="#about"
                className="hidden items-center gap-2 text-sm text-muted-foreground sm:inline-flex"
              >
                Scroll <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>
            <SocialLinks className="pt-2" />
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              {hero.statusChips.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2"
                >
                  {chip}
                </span>
              ))}
            </div>
          </FadeIn>
          <FadeIn className="space-y-4" delay={0.2}>
            <Card className="space-y-6 border-border/60 bg-card/80 card-padding">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  Now
                </p>
                <p className="text-base text-foreground">{hero.nowBlurb}</p>
              </div>
              <div className="grid gap-4">
                <div className="flex items-center justify-between gap-3 text-sm [&>*:last-child]:text-right">
                  <span className="text-muted-foreground">Availability</span>
                  <span className="text-foreground">{hero.availability}</span>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm [&>*:last-child]:text-right">
                  <span className="text-muted-foreground">Focus</span>
                  <span className="text-foreground">{hero.focus}</span>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm [&>*:last-child]:text-right">
                  <span className="text-muted-foreground">Contact</span>
                  <Link
                    href={`mailto:${siteConfig.links.email}`}
                    className="inline-flex items-center gap-1 text-foreground"
                  >
                    {siteConfig.links.email} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Card>
            <Card className="space-y-4 border-border/60 bg-card/80 card-padding">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Signals
              </p>
              <div className="grid gap-3 text-sm">
                {hero.signals.map((signal) => (
                  <div key={signal.label} className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">{signal.label}</span>
                    <span className="text-foreground">{signal.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
