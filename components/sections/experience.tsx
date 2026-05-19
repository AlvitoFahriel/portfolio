"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { experiences } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".timeline-line", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top 72%",
          end: "bottom 35%",
          scrub: 0.8
        }
      });

      gsap.from(".timeline-item", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 65%"
        }
      });
    },
    { scope: root }
  );

  return (
    <section id="experience" ref={root} className="relative py-16">
      <div className="container-edge grid gap-12 lg:grid-cols-[0.7fr_1fr]">
        <div>
          <p className="text-xs font-semibold tracking-[0.34em] text-[#c7a28b]">EXPERIENCE</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
            Education, independent study, and internship experience.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-[1.05rem] top-2 h-[calc(100%-1rem)] w-px bg-white/10" />
          <div className="timeline-line absolute left-[1.05rem] top-2 h-[calc(100%-1rem)] w-px bg-[#9f4d46]" />
          <div className="space-y-8">
            {experiences.map((item) => (
              <article key={item.year} className="timeline-item relative pl-12">
                <span className="absolute left-0 top-1 grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-background text-[0.65rem] text-[#c7a28b]">
                  {item.badge}
                </span>
                <div className="rounded-4xl border border-white/10 bg-white/4.5 p-7 backdrop-blur-xl">
                  <p className="text-sm tracking-[0.24em] text-primary/42">{item.year}</p>
                  <h3 className="mt-3 font-serif text-3xl">{item.role}</h3>
                  <p className="mt-4 leading-7 text-muted-foreground">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
