"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { GithubMark } from "@/components/github-mark";
import { LinkedInMark } from "@/components/linkedin-mark";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const swing = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=120%",
            scrub: 1,
            pin: true
          }
        });

        tl.to(".hero-stage", { scale: 1.03, ease: "none" }, 0)
          .to(".hero-copy", { y: -22, opacity: 0.78, ease: "none" }, 0)
          .to(".hero-light", { opacity: 0.84, scale: 1.14, ease: "none" }, 0);
      });

      mm.add("(max-width: 767px)", () => {
        gsap.from(".hero-copy > *", {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out"
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  const handleSwing = () => {
    const target = swing.current;
    if (!target) return;

    gsap.killTweensOf(target);

    const base = gsap.utils.random(-4, 4);
    const amplitude = gsap.utils.random(10, 16);
    const swings = 5;

    const tl = gsap.timeline();
    tl.to(target, { rotate: base + amplitude, duration: 0.14, ease: "power2.out" });

    for (let index = 0; index < swings; index += 1) {
      const decay = 1 - index * 0.18;
      const direction = index % 2 === 0 ? -1 : 1;
      tl.to(target, {
        rotate: base + direction * amplitude * decay,
        duration: 0.36,
        ease: "power1.inOut"
      });
    }

    tl.to(target, { rotate: 0, duration: 0.4, ease: "power2.out" });
  };

  return (
    <section
      ref={root}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div className="hero-light absolute left-1/2 top-1/2 h-192 w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,240,232,0.14),transparent_62%)] opacity-60 blur-2xl" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-background to-transparent" />


      <div className="hero-stage container-edge relative grid items-center gap-12 pb-20 md:grid-cols-[1fr_0.82fr]">
        <div className="hero-copy max-w-3xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.34em] text-[#c7a28b]">
            INFORMATICS STUDENT
          </p>
          <h1 className="text-balance font-serif text-5xl leading-[0.92] tracking-normal text-primary sm:text-7xl lg:text-8xl">
            Alvito Fahriel
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-primary/82 md:text-2xl">
            Informatics Student & Frontend Web Developer
          </p>
          <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
            Informatics student at Sebelas Maret University with experience in web
            programming, Laravel-based products, and TensorFlow machine learning models.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 text-sm text-primary/70">
            <span className="text-xs font-semibold tracking-[0.26em] text-[#c7a28b]">
              CONNECT WITH ME
            </span>
            <div className="flex items-center gap-2">
              <Button asChild variant="icon" size="icon">
                <a href="https://github.com/AlvitoFahriel" aria-label="GitHub">
                  <GithubMark />
                </a>
              </Button>
              <Button asChild variant="icon" size="icon">
                <a href="https://www.linkedin.com/in/alvito-fahriel" aria-label="LinkedIn">
                  <LinkedInMark />
                </a>
              </Button>
            </div>
          </div>
          <div className="mt-6 grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="#projects">
                Explore Projects <MoveRight size={18} />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
              <a href="/cv.pdf" download>
                Download CV
              </a>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-88 md:max-w-100">
          <div className="absolute -left-10 top-10 h-40 w-28 rounded-full border border-white/10 bg-white/[0.035] blur-sm" />
          <div
            ref={swing}
            role="button"
            tabIndex={0}
            onClick={handleSwing}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleSwing();
              }
            }}
            className="group relative mx-auto flex w-full origin-top cursor-grab flex-col items-center outline-none active:cursor-grabbing"
          >
            <div className="pointer-events-none absolute -top-10 flex h-10 w-44 items-start justify-center">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full border border-white/20 bg-white/10" />
              <span className="absolute left-[28%] top-1 h-10 w-px origin-top rotate-[-18deg] bg-white/18" />
              <span className="absolute right-[28%] top-1 h-10 w-px origin-top rotate-18 bg-white/18" />
            </div>
            <span className="pointer-events-none absolute top-0 h-3 w-6 rounded-full border border-white/15 bg-white/8" />
            <div className="portrait-frame luxury-border relative aspect-4/5 w-full overflow-hidden rounded-4xl bg-[#1f1b16] p-4 transition-transform duration-700 group-hover:rotate-0">
              <div className="absolute inset-0 bg-linear-to-br from-white/12 via-transparent to-[#7a2d2d]/18" />
              <div className="absolute -right-20 top-12 h-56 w-56 rounded-full bg-[#7a2d2d]/22 blur-3xl transition group-hover:scale-125" />
              <div className="relative h-full overflow-hidden rounded-[1.45rem] border border-white/10 bg-[linear-gradient(140deg,#2a251f,#11100e_48%,#3a3027)]">
                <Image
                  src="/profile-v2.jpg"
                  alt="Portrait of Alvito Fahriel"
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 28vw"
                  className="object-cover object-[47%_44%] saturate-[0.86] contrast-[0.96]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#11100e]/76 via-transparent to-[#11100e]/18" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_28%,transparent_0%,transparent_28%,rgba(17,16,14,0.38)_74%)]" />
                <div className="absolute inset-6 rounded-[1.2rem] border border-white/10" />
                <p className="vertical-jp absolute bottom-7 right-6 text-[0.6rem] tracking-[0.26em] text-primary/32">
                  Profile
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
