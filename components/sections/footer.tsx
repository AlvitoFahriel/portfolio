export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/12 to-transparent" />
      <div className="container-edge flex flex-col items-center gap-6 text-center text-sm text-primary/58 md:flex-row md:items-center md:justify-between md:text-left">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <p className="text-xs uppercase tracking-[0.34em] text-[#c7a28b]/80">Portfolio</p>
          <p className="text-sm text-primary/70">© 2026 Alvito Fahriel. Crafted with care.</p>
        </div>
        <div className="flex flex-col items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary/46 md:items-end">
          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-end">
            <span>Design</span>
            <span className="h-px w-6 bg-white/10" />
            <span>Develop</span>
            <span className="h-px w-6 bg-white/10" />
            <span>Learn</span>
          </div>
          <p className="text-[0.65rem] tracking-[0.22em] text-primary/52">
            Built with passion for web & AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
