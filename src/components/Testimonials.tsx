import { Quote } from "lucide-react";

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
}

const items: TestimonialItem[] = [
  {
    quote:
      "Mujeeb pairs a strong engineering instinct with an unusual depth of domain knowledge. He ships features that solve actual problems for the people using them.",
    name: "Akinola A., Software Engineer",
    role: "Collaborator ",
  },
  {
    quote:
      "Reliable, fast, and clean code. He picks up new stacks quickly and consistently delivers ahead of expectations.",
    name: "Charles O., Software Engineer",
    role: "Full-Stack Tutor",
  },
  {
    quote:
      "An exceptional leader in his university tenure .",
    name: "prof richard O.",
    role: "Professor of Animal Science, University of Ibadan",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-[#060F15] text-white border-t border-slate-900">
      {/* Aligns perfectly to the grid boundaries set by your Nav bar wrapper */}
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header Block Section */}
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            06 · What people say
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-white">
            Trusted by teams and mentors.
          </h2>
        </div>

        {/* Testimonials Responsive Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((t: TestimonialItem) => (
            <figure
              key={t.name}
              className="backdrop-blur-md bg-[#08141C] border border-slate-800/80 relative flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:border-slate-700 group"
            >
              {/* Highlighted Quote Mark Icon */}
              <Quote className="h-7 w-7 text-emerald-500/60 transition-colors duration-300 group-hover:text-emerald-400" />
              
              {/* Testimonial Quote Text block */}
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              
              {/* Author Attribution Metadata */}
              <figcaption className="mt-6 border-t border-slate-800/60 pt-4">
                <div className="text-sm font-semibold text-slate-100">{t.name}</div>
                <div className="text-xs text-slate-400 font-medium mt-0.5">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}