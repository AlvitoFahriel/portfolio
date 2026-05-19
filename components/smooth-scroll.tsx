"use client";

import Lenis from "lenis";
import { ReactNode, useEffect } from "react";

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.1,
      smoothWheel: true
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    const scrollToHash = (hash: string, immediate = false) => {
      const target = hash ? document.querySelector(hash) : null;
      if (target) {
        const top = (target as HTMLElement).getBoundingClientRect().top + window.scrollY;

        if (immediate) {
          window.scrollTo({ top, behavior: "auto" });
        }

        lenis.scrollTo(top, {
          immediate,
          offset: 0
        });
      }
    };

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href^='#']");
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#") return;

      event.preventDefault();
      history.pushState(null, "", hash);
      scrollToHash(hash);
    };

    const onHashChange = () => scrollToHash(window.location.hash);

    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHashChange);

    frame = requestAnimationFrame(raf);
    window.setTimeout(() => scrollToHash(window.location.hash, true), 80);
    window.setTimeout(() => scrollToHash(window.location.hash, true), 450);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return children;
}
