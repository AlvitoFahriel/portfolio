"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GithubMark } from "@/components/github-mark";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsGallery() {
  const root = useRef<HTMLElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const onChange = () => setIsMobile(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px)", () => {
        const trackEl = track.current;
        const containerEl = container.current;
        if (!trackEl || !containerEl) return;

        const getDistance = () => {
          const containerWidth = containerEl.clientWidth;
          const trackWidth = trackEl.scrollWidth;
          return Math.max(0, trackWidth - containerWidth);
        };

        gsap.to(trackEl, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 0.9,
            invalidateOnRefresh: true
          }
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="projects" ref={root} className="relative overflow-hidden py-12 lg:min-h-screen lg:py-0">
      <div ref={container} className="container-edge flex min-h-screen flex-col justify-center py-16">
        <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.34em] text-[#c7a28b]">PROJECTS</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Projects I have worked on.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Practical builds across web interfaces, machine learning, ticketing systems, and e-commerce.
          </p>
        </div>

        <div ref={track} className="grid gap-6 md:grid-cols-2 lg:flex lg:w-max lg:grid-cols-none">
          {(isMobile && !showAllMobile ? projects.slice(0, 3) : projects).map((project, index) => (
            <article
              key={project.title}
              className="group relative min-h-108 overflow-hidden rounded-4xl border border-white/10 bg-white/4.5 p-4 shadow-2xl shadow-black/25 backdrop-blur-xl transition duration-500 hover:-translate-y-1 lg:w-100"
            >
              <div
                className={cn(
                  "relative mb-4 aspect-21/10 overflow-hidden rounded-[1.55rem] bg-linear-to-br",
                  project.accent
                )}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 32vw"
                    className="object-cover"
                  />
                ) : null}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_20%,rgba(245,240,232,0.3),transparent_24%),linear-gradient(135deg,transparent,rgba(255,255,255,0.08))] transition duration-700 group-hover:scale-110"/>
                <div className="absolute bottom-4 left-4 flex items-center justify-center rounded-full border border-white/12 bg-black/30 px-3 py-1 text-[0.6rem] tabular-nums tracking-normal text-primary/60 backdrop-blur-xl">
                  0{index + 1}
                </div>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-primary">{project.title}</h3>
                  <p className="mt-3 text-xs leading-5 text-muted-foreground">{project.description}</p>
                </div>
                <Button asChild variant="icon" size="icon" className="shrink-0">
                  <a href={project.github} aria-label={`${project.title} GitHub`}>
                    <GithubMark className="h-[1.1rem] w-[1.1rem]" />
                  </a>
                </Button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-primary/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="mt-4 border-t border-white/10 pt-4 text-xs tracking-[0.22em] text-primary/44">
                ROLE / {project.role}
              </p>
            </article>
          ))}
        </div>
        {isMobile && projects.length > 3 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllMobile((value) => !value)}
              className="rounded-full border border-white/10 bg-white/6 px-5 py-2 text-xs font-semibold tracking-[0.22em] text-[#c7a28b]/80 transition hover:text-[#c7a28b]"
            >
              {showAllMobile ? "TUTUP" : `LIHAT ${projects.length - 3} LAINNYA`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
