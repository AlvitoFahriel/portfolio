"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { storyFrames } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function AboutStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const frames = gsap.utils.toArray<HTMLElement>(".story-frame");

        gsap.set(frames, { opacity: 0, visibility: "hidden" });
        gsap.set(frames[0], { opacity: 1, visibility: "visible" });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: `+=${frames.length * 78}%`,
            scrub: 0.9,
            pin: true
          }
        });

        frames.forEach((frame, index) => {
          if (index > 0) {
            const prev = frames[index - 1];
            tl.to(prev, { opacity: 0, duration: 0.2 }, index)
              .set(prev, { visibility: "hidden" }, index + 0.2)
              .set(frame, { visibility: "visible" }, index + 0.2)
              .fromTo(frame, { opacity: 0 }, { opacity: 1, duration: 0.28 }, index + 0.2)
              .to(".story-index", { width: `${((index + 1) / frames.length) * 100}%` }, index);
          }
        });
      });

      mm.add("(max-width: 767px)", () => {
        const frames = gsap.utils.toArray<HTMLElement>(".story-frame");
        gsap.set(frames, { opacity: 1, visibility: "visible", clearProps: "transform" });
        gsap.from(frames, {
          scrollTrigger: { trigger: root.current, start: "top 75%" },
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="relative min-h-screen overflow-hidden py-16 md:py-0">
      <div className="container-edge grid min-h-screen items-center gap-12 md:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="text-xs font-semibold tracking-[0.34em] text-[#c7a28b]">ABOUT</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-primary md:text-6xl">
            About me
          </h2>
          <p className="mt-6 max-w-md leading-7 text-muted-foreground">
            A short summary of my background from study, web projects, machine learning, and internship work.
          </p>
          <div className="mt-8 h-px w-full bg-white/10">
            <div className="story-index h-px w-1/4 bg-[#9f4d46]" />
          </div>
        </div>

        <div className="relative min-h-112">
          {storyFrames.map((frame, index) => (
            <article
              key={frame.eyebrow}
              className="story-frame mb-8 rounded-4xl border border-white/10 bg-white/4.5 p-7 backdrop-blur-xl md:absolute md:inset-0 md:mb-0 md:flex md:flex-col md:justify-center md:p-12"
              style={{ zIndex: storyFrames.length - index }}
            >
              <p className="text-xs font-semibold tracking-[0.28em] text-[#c7a28b]">{frame.eyebrow}</p>
              <h3 className="mt-5 font-serif text-3xl leading-tight text-primary md:text-5xl">
                {frame.title}
              </h3>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{frame.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
