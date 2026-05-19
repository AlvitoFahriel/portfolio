"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection(navItems.map((item) => item.href));

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        className={cn(
          "container-edge flex h-16 items-center justify-between rounded-full border px-4 transition-all duration-500 md:px-6",
          isScrolled
            ? "border-white/12 bg-[#171512]/70 shadow-2xl shadow-black/20 backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        )}
      >
        <a href="#home" className="group flex items-center gap-3" aria-label="Go home">

          <span className="text-sm tracking-[0.22em] text-primary/82">
            PORTFOLIO
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm text-primary/64 transition hover:text-primary",
                activeSection === item.href && "text-primary"
              )}
            >
              {activeSection === item.href && (
                <motion.span
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-full bg-white/8"
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/8 text-primary md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="container-edge mt-3 rounded-3xl border border-white/12 bg-[#171512]/88 p-3 shadow-2xl shadow-black/30 backdrop-blur-2xl md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm text-primary/78 hover:bg-white/8 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
