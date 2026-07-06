import { GraduationCap, Award } from "lucide-react";

interface EducationItem {
  title: string;
  org: string;
  period: string;
  note: string;
}

const education: EducationItem[] = [
  {
    title: "B.Sc. Animal Science",
    org: "University of Ibadan",
    period: "Graduated",
    note: "Foundation in research, data analysis, and applied science — translated into engineering rigor.",
  },
  {
    title: "Software Development Training",
    org: "Self-directed & Bootcamp programs",
    period: "2023 — Present",
    note: "Full-stack JavaScript curriculum covering React, Node.js, databases, system design, and deployment.",
  },
];

const certs: string[] = [
  "Full-Stack JavaScript Development",
  "Front-End Web Development with React",
  "Backend Engineering with Node.js & Express",
  "Responsive Web Design",
];

export function EducationCerts() {
  return (
    <section id="education" className="py-20 bg-slate-950 text-white border-t border-slate-900">
      {/* Aligns perfectly to the grid boundaries set by your Nav bar wrapper */}
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header Block Section */}
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            05 · Education & Certifications
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-white">
            Trained in science. Sharpened in code.
          </h2>
        </div>

        {/* Two Column Side-by-Side Responsive Dashboard Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          
          {/* Left Column: Academic Credentials */}
          <div className="backdrop-blur-md bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 transition-colors duration-300 hover:border-slate-800">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-slate-100">Education</h3>
            </div>
            
            <ul className="space-y-6">
              {education.map((e) => (
                <li key={e.title} className="border-l-2 border-emerald-500/30 pl-4 transition-colors duration-200 hover:border-emerald-400">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-semibold text-slate-200 text-sm sm:text-base">{e.title}</span>
                    <span className="font-mono text-xs text-slate-500">{e.period}</span>
                  </div>
                  <div className="text-xs font-medium text-emerald-400/90 mt-0.5">{e.org}</div>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{e.note}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Professional Qualifications */}
          <div className="backdrop-blur-md bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 transition-colors duration-300 hover:border-slate-800">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <Award className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-slate-100">Certifications</h3>
            </div>
            
            <ul className="grid grid-cols-1 gap-3">
              {certs.map((c) => (
                <li
                  key={c}
                  className="group flex items-center gap-3 rounded-xl border border-slate-800/60 bg-slate-950/40 p-3.5 text-sm text-slate-300 transition-colors duration-200 hover:border-slate-700 hover:text-slate-100"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 transition-transform duration-300 group-hover:scale-125 group-hover:bg-emerald-400" />
                  <span className="font-medium">{c}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}