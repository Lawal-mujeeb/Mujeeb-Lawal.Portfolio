import { useEffect, useRef, useState } from "react";

interface SkillItem {
  name: string;
  level: number;
}

interface SkillGroup {
  label: string;
  items: SkillItem[];
}

const groups: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      { name: "JavaScript", level: 95 },
      { name: "TypeScript", level: 88 },
      { name: "React", level: 92 },
      { name: "Next.js", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML & CSS", level: 95 },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 88 },
      { name: "REST APIs", level: 90 },
      { name: "Authentication", level: 82 },
    ],
  },
  {
    label: "Database",
    items: [
      { name: "MongoDB", level: 85 },
      { name: "PostgreSQL", level: 80 },
    ],
  },
  {
    label: "Tools & Platforms",
    items: [
      { name: "Git & GitHub", level: 92 },
      { name: "Postman", level: 88 },
      { name: "Vercel", level: 90 },
      { name: "Render", level: 85 },
    ],
  },
];

export function Stack() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 } // Fires slightly earlier for snappier mobile loads
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 bg-[#060F15] text-white border-t border-slate-900">
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header Block Section */}
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            02 · Stack
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-white">
            A pragmatic JavaScript stack.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            The tools I reach for to ship production applications, from interface to infrastructure.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div ref={ref} className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {groups.map((g: SkillGroup) => (
            <div 
              key={g.label} 
              className="backdrop-blur-md bg-[#08141C] border border-slate-800/80 rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-100">{g.label}</h3>
                <span className="font-mono text-xs text-slate-500">
                  {g.items.length} skills
                </span>
              </div>
              
              <ul className="space-y-4">
                {g.items.map((s: SkillItem, i: number) => (
                  <li key={s.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="text-slate-300">{s.name}</span>
                      <span className="font-mono text-xs text-slate-400">
                        {s.level}%
                      </span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-linear-to-r from-emerald-500 to-teal-400 transition-[width] duration-1000 ease-out"
                        style={{
                          width: visible ? `${s.level}%` : "0%",
                          transitionDelay: `${i * 80}ms`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}