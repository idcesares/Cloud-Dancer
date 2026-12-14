"use client";

import { ArrowUp } from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";

export function ScrollToTop() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;
  return (
    <Button asChild size="sm" variant="secondary" className="fixed bottom-6 right-6 z-40">
      <a href="#hero" aria-label="Scroll to top">
        <ArrowUp className="h-4 w-4" />
      </a>
    </Button>
  );
}
