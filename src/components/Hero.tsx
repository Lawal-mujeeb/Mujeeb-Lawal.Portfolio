import { ArrowRight, Download, Mail,  MapPin } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 bg-[#060F15] text-white">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-[28rem] w-[28rem] rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(16,185,129,0.05),transparent_60%)]" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 md:grid-cols-[1.4fr_1fr]">
        <div>
          {/* Availability Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for full-time & contract roles
          </div>

          {/* Headline */}
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl font-sans">
            Mujeeb{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Lawal
            </span>
          </h1>

          <p className="mt-4 text-xl font-medium text-slate-200 md:text-2xl">
            Full-Stack JavaScript Developer
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
            I design and build scalable web applications with React, Node.js, and modern
            JavaScript — bridging a background in Agriculture with engineering to ship
            AgriTech products that solve real-world problems.
          </p>

          {/* Location */}
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-emerald-400" />
            Lagos, Nigeria   <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /> Open to remote
            
          </div>

          {/* Primary CTA Action Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/LawalMujeeb.resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-300 transition hover:text-white"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-4 text-slate-500">
            <a aria-label="GitHub" href="https://github.com/Lawal-mujeeb" target="_blank" rel="noreferrer" className="transition hover:text-emerald-400">
             <img src="github.png" className="h-5 w-5  bg-white  " />
            </a>
            <a aria-label="LinkedIn" href="https://www.linkedin.com/in/lawal-mujeeb-8ab984186/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BjRSTIbcyRuqOSapZR0ntQA%3D%3D" target="_blank" rel="noreferrer" className="transition hover:text-emerald-400">
                <img src="linkedin.png" className="h-5 w-5  bg-white  " />
            </a>
            <span className="text-xs uppercase tracking-widest font-mono">// Let&apos;s build something</span>
          </div>
        </div>

        {/* Profile Card Showcase */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-linear-to-br from-emerald-500/20 to-teal-500/10 blur-2xl" />
          <div className="backdrop-blur-md bg-slate-900/60 border border-slate-800 relative overflow-hidden rounded-3xl p-2">
            <img
              src="Lawal.jpeg" 
              alt="Portrait of Mujeeb Lawal"
              width={768}
              height={768}
              className="aspect-square w-full rounded-2xl object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl bg-slate-950/80 border border-slate-800/50 px-3 py-2 text-xs backdrop-blur-sm">
              <div>
                <div className="font-mono text-emerald-400">~/lawal</div>
                <div className="text-slate-400">Currently building AgriTech tools</div>
              </div>
              <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 font-mono text-[10px] text-emerald-400">v2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}