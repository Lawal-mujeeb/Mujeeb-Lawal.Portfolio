import { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { z } from "zod";
// 1. Core Formspree dependencies
import { useForm, ValidationError } from '@formspree/react';

// Zod Schema for client-side pre-validation checking
const schema = z.object({
  name: z.string().trim().min(1, "Please share your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  message: z.string().trim().min(10, "A little more detail helps").max(1000),
});

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // 2. Initialize the Formspree hook using your project specific endpoint ID
  const [state, handleSubmit] = useForm('xwvdygng');

  const handleValidationBeforeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
    };
    
    // Evaluate entries locally using your schema requirements first
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const map: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        map[String(i.path[0])] = i.message;
      });
      setErrors(map);
      return;
    }
    
    setErrors({});
    // 3. Forward the form submit event payload straight to Formspree servers
    handleSubmit(e);
  };

  // 4. Return success interface when the form resolves flawlessly
  if (state.succeeded) {
    return (
      <section id="contact" className="py-20 text-white border-t bg-[#060F15] border-slate-900 flex items-center justify-center">
        <div className="mx-auto max-w-6xl px-5 text-center space-y-4 w-full">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.1)]">
            <CheckCircle2 className="h-8 w-8 text-emerald-400" />
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">Message sent!</h3>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Thank you for reaching out. I&apos;ll get back to you shortly.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 text-white border-t bg-[#060F15] border-slate-900">
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header Block Section */}
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            07 · Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-white">
            Let&apos;s build something useful.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Looking for a full-stack engineer who ships? I&apos;m open to full-time, contract, and AgriTech collaborations.
          </p>
        </div>

        {/* Layout Grid Layout Grid split columns */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.2fr]">
          
          {/* Social Channels Side Panel */}
          <aside className="backdrop-blur-md bg-slate-900/40 border border-slate-800/80 flex flex-col justify-between rounded-2xl p-6">
            <div className="space-y-5">
              
              <a
                href="mailto:hello@mujeeblawal.dev"
                className="group flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/40 p-4 transition duration-200 hover:border-emerald-500/40"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Email</div>
                  <div className="truncate font-mono text-sm text-slate-300">hello@mujeeblawal.dev</div>
                </div>
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/40 p-4 transition duration-200 hover:border-emerald-500/40"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  {/* <Linkedin className="h-5 w-5" /> */}
                </span>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">LinkedIn</div>
                  <div className="font-mono text-sm text-slate-300">/in/mujeeblawal</div>
                </div>
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/40 p-4 transition duration-200 hover:border-emerald-500/40"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400">
                  {/* <Github className="h-5 w-5" /> */}
                </span>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">GitHub</div>
                  <div className="font-mono text-sm text-slate-300">@mujeeblawal</div>
                </div>
              </a>

            </div>
            
            <p className="mt-6 text-xs text-slate-500 font-medium">
              Average response time: under 24 hours.
            </p>
          </aside>

          {/* Form Interactive Input Panel */}
          <form onSubmit={handleValidationBeforeSubmit} className="backdrop-blur-md bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field id="name" label="Your name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  maxLength={100}
                  required
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-100 outline-none transition duration-200 focus:border-emerald-500 focus:bg-slate-950"
                  placeholder="Jane Recruiter"
                />
                <ValidationError field="name" prefix="Name" errors={state.errors} className="text-xs text-red-400 font-mono mt-1 block" />
              </Field>
              
              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  maxLength={255}
                  required
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-100 outline-none transition duration-200 focus:border-emerald-500 focus:bg-slate-950"
                  placeholder="jane@company.com"
                />
                <ValidationError field="email" prefix="Email" errors={state.errors} className="text-xs text-red-400 font-mono mt-1 block" />
              </Field>
            </div>

            <div className="mt-4">
              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={1000}
                  required
                  className="w-full resize-none rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2.5 text-sm text-slate-100 outline-none transition duration-200 focus:border-emerald-500 focus:bg-slate-950"
                  placeholder="Tell me about the role, team, or project you have in mind."
                />
                <ValidationError field="message" prefix="Message" errors={state.errors} className="text-xs text-red-400 font-mono mt-1 block" />
              </Field>
            </div>

            <button
              type="submit"
              disabled={state.submitting}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 shadow-md shadow-emerald-500/10 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state.submitting ? <CheckCircle2 className="h-4 w-4 animate-pulse" /> : <Send className="h-4 w-4" />}
              {state.submitting ? "Sending..." : "Send message"}
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="w-full">
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-slate-400 uppercase tracking-wide">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-400 font-medium">{error}</p>}
    </div>
  );
}