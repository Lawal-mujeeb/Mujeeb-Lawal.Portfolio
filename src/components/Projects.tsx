import { useMemo, useState, useEffect } from "react";
import { ExternalLink } from "lucide-react";

interface ProjectItem {
  title: string;
  description: string;
  images: string[]; // Updated to accept multiple image URLs
  tags: string[];
  category: "Full-Stack" | "AgriTech";
  demo: string;
  github: string;
}

const projects: ProjectItem[] = [
  {
    title: "Car Rental Management System",
    description:
      "End-to-end rental platform featuring fleet management, live customer bookings, session handling, and admin analytics.",
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop",
      "miles.png" 
    ], 
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    category: "Full-Stack",
    demo: "https://milescar-rental.vercel.app/",
    github: "",
  },
  {
    title: "AgriTech Feed Formulation Tool",
    description:
      "Least-cost feed formulation system for livestock farmers — optimizing precision nutrition parameters against ingredient market pricing.",
    images: [
      "https://media.istockphoto.com/id/2150866881/photo/happy-free-range-chickens-enjoying-nature-in-the-lush-grass-in-the-evening-sun.jpg?s=612x612&w=0&k=20&c=MeB5PByqFxh18k6g1vKdEVhtyB0f5UUKdK4uExvpZ50=",
      "https://media.istockphoto.com/id/2238949206/photo/cattle-grazing-on-deforested-pasture-on-a-farm-in-the-amazon-rainforest-at-dusk-concept-of.jpg?s=612x612&w=0&k=20&c=6yR9ZG7SDFtHTYlyQ3Z1q93wk-yY_pRd-yRuS83BtWM=" // Example secondary image
    ],
    tags: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    category: "AgriTech",
    demo: "#",
    github: "#",
  },
  {
    title: "Clinicare Health Management System",
    description:
      "Comprehensive health management platform with patient records, appointment scheduling, and secure data handling.",
    images: [
      "clinicare.png",
      "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvc3BpdGFsfGVufDB8fDB8fHww",
    ],
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    category: "Full-Stack",
    demo: "https://clinicare-mern-client.vercel.app/",
    github: "#",
  },
  {
    title: "Task Duty",
    description: "A high-efficiency task tracking and productivity platform designed for structured workflow execution. Features state-driven board mechanics, custom lifecycle controls, and robust validation architectures to organize development operations smoothly.",
    images: [
      "Task.png",
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGFza3xlbnwwfHwwfHx8MA%3D%3D",
    ],
    tags: ["React", "Express.js", "REST APIs", "Node.js"],
    category: "Full-Stack",
    demo: "https://task-duty-frontend-rosy.vercel.app/",
    github: "#",
  },
];


const filters = ["All", "Full-Stack", "AgriTech"] as const;
type FilterType = (typeof filters)[number];

export function Projects() {
  const [active, setActive] = useState<FilterType>("All");
  
  // State mapping each project's title to its active image index
  const [imgIndices, setImgIndices] = useState<Record<string, number>>({});

  // Global interval tracking that rotates all cards every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setImgIndices((prev) => {
        const next = { ...prev };
        projects.forEach((p) => {
          const currentIdx = prev[p.title] ?? 0;
          next[p.title] = (currentIdx + 1) % p.images.length;
        });
        return next;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const visible = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <section id="projects" className="py-20 bg-[#060F15] text-white border-t border-slate-900">
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header Block Section */}
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            03 · Selected Work
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-white">
            Projects I&apos;ve shipped.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            A sample of the products I&apos;ve built — from production-ready web apps to domain-specific tools for agriculture.
          </p>
        </div>

        {/* Filter Navigation Buttons */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                active === f
                  ? "border-emerald-500 bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10"
                  : "border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((p) => {
            const activeIndex = imgIndices[p.title] ?? 0;
            const currentImgSrc = p.images[activeIndex] || p.images[0];

            return (
              <article
                key={p.title}
                className="backdrop-blur-md bg-[#08141C] border border-slate-800/80 group overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40"
              >
                {/* Image Window Container */}
                <div className="aspect-[16/10] overflow-hidden border-b border-slate-900 bg-slate-900 relative">
                  <img
                    key={`${p.title}-${activeIndex}`} // Triggers clear element re-mount animation on image change
                    src={currentImgSrc}
                    alt={`${p.title} preview`}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-all opacity-0 duration-700 group-hover:scale-103 animate-fade-in"
                    onLoad={(e) => e.currentTarget.classList.remove('opacity-0')}
                  />

                  {/* Indicator dots rendered only if a project has multiple views */}
                  {p.images.length > 1 && (
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full border border-white/5">
                      {p.images.map((_, dotIdx) => (
                        <span
                          key={dotIdx}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            dotIdx === activeIndex ? "bg-emerald-400 w-3" : "bg-white/30 w-1.5"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Meta details */}
                <div className="p-6">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-100">{p.title}</h3>
                    <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                      {p.category}
                    </span>
                  </div>
                  
                  <p className="text-sm leading-relaxed text-slate-400 min-h-[60px]">
                    {p.description}
                  </p>

                  {/* Tech Badges List */}
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-400"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Anchor Actions */}
                  <div className="mt-6 flex items-center gap-2">
                    <a
                      href={p.demo}
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}


   
   













   
   // interface ProjectItem {
//   id: string;
//   serviceTag: string;
//   title: string;
//   description: string;
//   tags: string[];
//   liveUrl: string;
//   previewDomain: string;
//   pingTime: string;
//   imagePath: string;
// }

// const PROJECTS_DATA: ProjectItem[] = [
//   {
//     id: "01",
//     serviceTag: "Project.01",
//     title: "Miles Car Rental",
//     description: "A modern car rental platform with a focus on user experience and operational efficiency. Features include real-time vehicle availability, secure booking processes, and a responsive design for seamless access across devices.",
//     tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "Zod"],
//     liveUrl: "https://milescar-rental.vercel.app/",
//     previewDomain: "milescar-rental.vercel.app",
//     pingTime: "22ms",
//     imagePath: "/miles.Car.png"
//   },
//   {
//     id: "02",
//     serviceTag: "Project.02",
//     title: "Laundry Wash Platform",
//     description: "A production-grade digital laundry service solution built with deep type-safety. Features an optimized booking management system, transparent item-tier calculations, reactive scheduling, and secure transactional pipelines.",
//     tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Zod"],
//     liveUrl: "https://laundrywash-client-nine.vercel.app/",
//     previewDomain: "laundrywash-client-nine.vercel.app",
//     pingTime: "16ms",
//     imagePath: "/laundryyyy.png"
//   },
//   {
//     id: "03",
//     serviceTag: "Project.03",
//     title: "Task Duty",
//     description: "A high-efficiency task tracking and productivity platform designed for structured workflow execution. Features state-driven board mechanics, custom lifecycle controls, and robust validation architectures to organize development operations smoothly.",
//     tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "Zod"],
//     liveUrl: "https://task-duty-app-swart.vercel.app/",
//     previewDomain: "task-duty-app-swart.vercel.app",
//     pingTime: "22ms",
//     imagePath: "/Taskdutyy.png"
//   }
// ];

// export function Projects() {
//   return (
//     <section id="services" className="w-full bg-[var(--PortfolioBlack)] py-24 border-b border-zinc-900">
//       <div className="max-w-9xl mx-auto px-4 sm:px-8 lg:px-16">

//         {/* Section Header */}
//         <div className="mb-20">
//           <p className="text-xs font-mono font-bold tracking-widest text-[var(--PortfolioPurple)] uppercase mb-3">
//             // Deployments
//           </p>
//           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[var(--PortfoliohWhite)]">
//             Featured Projects
//           </h2>
//         </div>

//         {/* Project Layout Grid */}
//         <div className="flex flex-col gap-16">
//           {PROJECTS_DATA.map((project, index) => {
//             const isEven = index % 2 === 0;
//             return (
//               <div
//                 key={project.id}
//                 className="w-full rounded-2xl border border-[var(--PortfolioPurple)]/20 bg-zinc-950/20 backdrop-blur-xs p-6 lg:p-8 flex flex-col lg:flex-row gap-8 items-stretch transition-all duration-300 hover:border-[var(--PortfolioPurple)]/40 hover:shadow-[0_0_30px_rgba(147,51,234,0.05)]"
//               >
//                 <div className={`flex-1 flex flex-col justify-between ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
//                   <div>
//                     <span className="font-mono text-xs font-semibold tracking-wider text-zinc-500 block mb-2">
//                       {project.serviceTag}
//                     </span>
//                     <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--PortfoliohWhite)] tracking-tight mb-4">
//                       {project.title}
//                     </h3>
//                     <p className="text-zinc-400 text-base sm:text-lg leading-relaxed font-normal mb-6 max-w-xl">
//                       {project.description}
//                     </p>

//                     {/*  Tags */}
//                     <div className="flex flex-wrap gap-2 mb-8">
//                       {project.tags.map((tag) => (
//                         <span
//                           key={tag}
//                           className="px-3 py-1 rounded-md bg-zinc-900/60 border border-zinc-800/60 text-zinc-400 font-mono text-xs font-medium"
//                         >
//                           {tag}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* View Live button */}
//                   <div>
//                     <a
//                       href={project.liveUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--PortfolioPurple)]/10 border border-[var(--PortfolioPurple)]/20 text-[var(--PortfolioPurple)] text-sm font-bold tracking-wide hover:bg-[var(--PortfolioPurple)] hover:text-[var(--PortfoliohWhite)] transition-all duration-300 shadow-sm shadow-purple-500/5 hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] active:scale-98"
//                     >
//                       <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
//                       </svg>
//                       <span>View Live</span>
//                     </a>
//                   </div>
//                 </div>

//                 {/* Right Side  */}
//                 <div className={`flex-1 min-h-[320px] sm:min-h-[380px] rounded-xl border border-[var(--PortfolioPurple)]/20 bg-zinc-950/40 flex flex-col overflow-hidden group relative ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>

//                   {/* Browser Header Bar */}
//                   <div className="flex items-center justify-between border-b border-zinc-900 bg-zinc-950/80 px-4 py-3 select-none shrink-0">
//                     <div className="flex items-center gap-4">
//                       <div className="flex items-center gap-1.5">
//                         <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
//                         <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
//                         <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
//                       </div>

//                       <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--PortfolioPurple)]/10 border border-[var(--PortfolioPurple)]/20">
//                         <span className="w-1 h-1 rounded-full bg-[var(--PortfolioPurple)] shadow-[0_0_4px_var(--PortfolioPurple)]" />
//                         <span className="text-[10px] text-[var(--PortfolioPurple)] font-mono font-bold tracking-wide uppercase">live preview</span>
//                       </div>
//                     </div>

//                     <div className="w-2/5 sm:w-1/2 bg-zinc-900/60 border border-zinc-800/80 rounded-md py-0.5 px-3 text-center text-[11px] font-mono text-zinc-500 tracking-wide truncate">
//                       https://{project.previewDomain}
//                     </div>

//                     <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--PortfolioPurple)]/5 border border-[var(--PortfolioPurple)]/10 shrink-0">
//                       <span className="w-1 h-1 rounded-full bg-[var(--PortfolioPurple)] animate-pulse shadow-[0_0_6px_rgba(147,51,234,0.7)]" />
//                       <span className="text-[10px] font-mono text-[var(--PortfolioPurple)]/80 font-bold">ONLINE • {project.pingTime}</span>
//                     </div>
//                   </div>

//                   <div className="flex-1 w-full bg-zinc-950/20 relative overflow-hidden flex items-center justify-center min-h-[240px] sm:min-h-[320px] lg:min-h-full">
//                     <img
//                       src={project.imagePath}
//                       alt={`${project.title} Application View Preview`}
//                       className="w-full h-auto max-h-full object-contain lg:object-cover lg:object-top transition-transform duration-500 group-hover:scale-[1.015]"
//                       loading="lazy"
//                     />
//                     <div className="absolute inset-0 bg-linear-to-t from-zinc-950/20 via-transparent to-transparent pointer-events-none" />
//                   </div>

//                 </div>

//               </div>
//             );
//           })}
//         </div>

//       </div>
//     </section>
//   );
// }

// export default Projects;