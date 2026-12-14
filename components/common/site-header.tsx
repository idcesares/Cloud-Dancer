"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SocialLinks } from "@/components/common/social-links";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/content/site";
import type { NavItem } from "@/content/types";

export function SiteHeader({ navigation }: { navigation: NavItem[] }) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const targets = navigation.flatMap(({ href }) => {
      const element = href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
      return element ? [element] : [];
    });
    function update() {
      const marker = window.innerHeight * 0.35;
      const active = targets.find((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= marker && rect.bottom > marker;
      });
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setCurrent(end ? "#contact" : active ? `#${active.id}` : "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [navigation]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link href="#hero" className="font-display text-lg font-semibold">
          {siteConfig.name}
        </Link>
        <nav
          className="hidden items-center gap-6 text-sm text-muted-foreground md:flex"
          aria-label="Primary"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current === item.href ? "location" : undefined}
              className="section-link hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="interactive-controls flex items-center gap-2">
          <SocialLinks className="hidden lg:flex" />
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined}>
              <SheetHeader>
                <SheetTitle>{siteConfig.name}</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 text-sm">
                {navigation.map((item) => (
                  <SheetClose key={item.href} asChild>
                    <Link
                      href={item.href}
                      aria-current={current === item.href ? "location" : undefined}
                      className="section-link w-fit text-muted-foreground"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <noscript>
        <style>{" .interactive-controls {display:none} "}</style>
        <nav
          aria-label="Sections"
          className="flex gap-4 overflow-x-auto px-6 pb-2 text-sm md:hidden"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </noscript>
    </header>
  );
}
