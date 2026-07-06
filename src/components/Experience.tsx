import { Briefcase, Users } from "lucide-react";

interface ExperienceItem {
  icon: React.ComponentType<{ className?: string }>;
  role: string;
  org: string;
  period: string;
  bullets: string[];
}

const items: ExperienceItem[] = [
  {
    icon: Briefcase,
    role: "Software Engineering Training",
    org: "Techstudio Academy",
    period: "2025 — Present",
    bullets: [
      "Built responsive web applications with React, Next.js, and Tailwind CSS.",
      "Developed RESTful APIs in Node.js & Express backed by MongoDB and PostgreSQL.",
      "Implemented authentication systems, including JWT and session-based flows.",
      "Deployed full-stack projects to Vercel and Render with CI/CD automation from GitHub.",
    ],
  },
  {
    icon: Users,
    role: "President, Department of Animal Science",
    org: "University of Ibadan",
    period: "2024 — 2025",
    bullets: [
      "Led the departmental student body and represented members across faculty initiatives.",
      "Coordinated cross-functional teams to deliver academic events and welfare programs.",
      "Organized symposia, project showcases, and industry engagement sessions.",
    ],
  },
  {
  icon: Users,
  role: "Assistant General Secretary",
  org: "Faculty of Agriculture Students' Association, University of Ibadan",
  period: "2021 — 2022",
  bullets: [
    "Led the Faculty Academic Committee, coordinating initiatives to enhance students' academic performance.",
    "Established a mentor–mentee program that strengthened peer support and contributed to improved academic outcomes.",
    "Organized academic, social, and orientation programs to support and engage students across the Faculty of Agriculture.",
  ],
},
];

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-[#060F15] text-white border-t border-slate-900">
      {/* Matches the layout boundary max-width and horizontal padding of your Nav bar exactly */}
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header Block Section */}
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            04 · Experience
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-white">
            Engineering training meets real leadership.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            A blend of hands-on software craft and tested leadership from running a university department.
          </p>
        </div>

        {/* Timeline Layout Area */}
        <div className="relative max-w-4xl">
          {/* Vertical Timeline Axis Line - perfectly pinned to the left grid boundary */}
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-800" />

          {/* Padding adjusted to anchor card nodes precisely against the viewport grid baseline */}
          <ol className="space-y-8 pl-10 md:pl-12">
            {items.map(({ icon: Icon, role, org, period, bullets }) => (
              <li key={role} className="relative">
                
                {/* Timeline Icon Node Dot */}
                <span className="absolute -left-13.5 md:-left-14.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-full border border-emerald-500/30 bg-slate-950 text-emerald-400 shadow-sm">
                  <Icon className="h-4 w-4" />
                </span>

                {/* Timeline Content Card */}
                <div className="backdrop-blur-md bg-[#08141C] border border-slate-800/80 rounded-2xl p-6 transition-all duration-300 hover:border-slate-700">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-slate-100">{role}</h3>
                    <span className="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      {period}
                    </span>
                  </div>
                  
                  <div className="mt-1 text-sm text-slate-400 font-medium">{org}</div>
                  
                  {/* Bullet Points */}
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                    {bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 items-start">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  );
}