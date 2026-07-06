import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

interface NavLink {
  href: string;
  label: string;
}

const links: NavLink[] = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];


export  function Nav() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    // Check if window is defined (prevents SSR errors)
    if (typeof window === "undefined") return;

    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 transition-all duration-300 ${
          scrolled
  ? "bg-slate-900/70 backdrop-blur-xl border border-white/10 shadow-lg py-2.5"
  : "bg-transparent py-3"
        }`}
      >
        <a href="#top" className="text-lg font-bold tracking-tight">
          <span className="bg-gradient-to-r  from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Mujeeb
          </span>
         <span className="text-white/90">.dev</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-gray-600 dark:text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <a
          href="#contact"
          className="hidden rounded-full  bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 md:inline-flex"
        >
          Let's talk
        </a>

        {/* Mobile Toggle Button */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 text-gray-900 dark:text-white md:hidden hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl px-4 md:hidden">
          <ul className="backdrop-blur-md bg-white/95 dark:bg-black/95 border border-gray-200/40 dark:border-gray-800/40 shadow-lg flex flex-col gap-1 rounded-2xl p-3 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}