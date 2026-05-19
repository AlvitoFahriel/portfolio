"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { skillGroups } from "@/data/portfolio";

export function Skills() {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  return (
    <section id="skills" className="relative py-12">
      <div className="container-edge">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.34em] text-[#c7a28b]">SKILLS</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
            Skills I use in projects and coursework.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: "easeOut" }}
            >
              <Card className="group h-full transition duration-500 hover:-translate-y-2 hover:bg-white/6.5">
                <CardContent className="p-6">
                  <div className="mb-9 flex items-center justify-between">
                    <h3 className="font-serif text-3xl">{group.title}</h3>
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/8 text-[#c7a28b]">
                      <group.icon size={20} />
                    </span>
                  </div>
                  <div className="space-y-3">
                    {(expandedGroups[group.title]
                      ? group.skills
                      : group.skills.slice(0, 3)
                    ).map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-black/10 px-4 py-3"
                      >
                        <span className="text-sm text-primary/86">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}</span>
                      </div>
                    ))}
                  </div>
                  {group.skills.length > 3 && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedGroups((prev) => ({
                          ...prev,
                          [group.title]: !prev[group.title]
                        }))
                      }
                      className="mt-4 text-xs font-semibold tracking-[0.2em] text-[#c7a28b]/80 transition hover:text-[#c7a28b]"
                    >
                      {expandedGroups[group.title]
                        ? "TUTUP"
                        : `LIHAT ${group.skills.length - 3} LAINNYA`}
                    </button>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
