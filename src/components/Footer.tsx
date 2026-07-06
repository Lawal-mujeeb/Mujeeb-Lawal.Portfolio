import { Mail,  } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#060F15] text-white border-t border-slate-900 py-10">
      {/* Aligns perfectly to the grid boundaries set by your Nav bar wrapper */}
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 md:flex-row">
        
        {/* Dynamic Copyright String */}
        <div className="text-sm text-slate-500 font-medium">
          &copy; {new Date().getFullYear()} Mujeeb Lawal. Built with React & Tailwind CSS.
        </div>
        
        {/* Social Navigation Anchors */}
        <div className="flex items-center gap-5 text-slate-400">
          <a 
            aria-label="GitHub" 
            href="https://github.com/" 
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-200 hover:text-emerald-400"
          >
            {/* <Github className="h-4 w-4" /> */}
          </a>
          <a 
            aria-label="LinkedIn" 
            href="https://linkedin.com/" 
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-200 hover:text-emerald-400"
          >
            {/* <Linkedin className="h-4 w-4" /> */}
          </a>
          <a 
            aria-label="Email" 
            href="mailto:hello@mujeeblawal.dev" 
            className="transition-colors duration-200 hover:text-emerald-400"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}