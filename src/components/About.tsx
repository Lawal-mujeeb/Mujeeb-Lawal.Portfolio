import { Sprout, Code2, Target } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Engineering Mindset",
    body: "Techstudio Academy trained full-stack developer focused on writing clean, maintainable JavaScript and TypeScript across the stack.",
  },
  {
    icon: Sprout,
    title: "AgriTech at Heart",
    body: "A Firstclass Animal Science degree from the University of Ibadan grounds my work in real agricultural problems worth solving.",
  },
  {
    icon: Target,
    title: "Recruiter-Ready",
    body: "Career objective: contribute to a forward-thinking engineering team building products at the intersection of tech, AgriTech, and impact.",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-[#060F15] text-white border-t border-slate-900">
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header Block Section */}
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            01 · About Me
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-white">
            From Animal Science to scalable software.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            I&apos;m a builder who started with livestock formulations and ended up writing the systems that calculate them. 
            My journey from the lab to the IDE shapes how I think about problems  pragmatic, data-driven, and obsessed 
            with shipping things that work in the real world.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="backdrop-blur-md bg-[#08141C] border border-slate-800/80 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-slate-900/60 group"
            >
              {/* Icon Container */}
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition-colors duration-300 group-hover:bg-emerald-500/20">
                <Icon className="h-5 w-5" />
              </div>
              
              {/* Pillar Title */}
              <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
              
              {/* Pillar Description */}
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}