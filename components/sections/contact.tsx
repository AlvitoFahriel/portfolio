"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import { GithubMark } from "@/components/github-mark";
import { Button } from "@/components/ui/button";
import { contactLinks } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-16">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/14 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="container-edge"
      >
        <div className="soft-spotlight overflow-hidden rounded-4xl border border-white/10 p-8 text-center shadow-2xl shadow-black/30 md:p-16">
          <p className="text-xs font-semibold tracking-[0.34em] text-[#c7a28b]">CONTACT</p>
          <h2 className="mx-auto mt-6 max-w-4xl text-balance font-serif text-5xl leading-[0.98] md:text-7xl">
            Get in touch
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">
            You can reach me through email or see my work on GitHub.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {contactLinks.map((link) => (
              <Button key={link.label} asChild variant={link.label === "GitHub" ? "default" : "secondary"}>
                <a href={link.href}>
                  {link.label === "GitHub" ? (
                    <GithubMark className="h-[1.1rem] w-[1.1rem]" />
                  ) : link.icon ? (
                    <link.icon size={18} />
                  ) : null}
                  {link.label}
                </a>
              </Button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
