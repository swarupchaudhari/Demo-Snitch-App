import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled ? "bg-ink/90 backdrop-blur border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-type text-xl tracking-wide">Snitch</span>
          <span className="hidden sm:inline font-mono text-[11px] text-manila/70 mt-1">
            / intake desk
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-mono text-[13px] text-paper/70">
          <a href="#how" className="hover:text-manila transition-colors focus-ring rounded">
            how it works
          </a>
          <a href="#evidence" className="hover:text-manila transition-colors focus-ring rounded">
            what's protected
          </a>
          <a href="#trust" className="hover:text-manila transition-colors focus-ring rounded">
            the guarantee
          </a>
        </nav>
        <a
          href="#file"
          className="font-mono text-[13px] border border-manila/50 text-manila px-4 py-1.5 rounded-sm hover:bg-manila hover:text-ink transition-colors focus-ring"
        >
          Open a case →
        </a>
      </div>
    </header>
  );
}
