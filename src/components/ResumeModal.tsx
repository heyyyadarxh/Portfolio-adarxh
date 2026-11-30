import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  TECH_STACK,
} from '../data/portfolio';
import { generateResumeHtml } from '../utils/contact';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = () => {
    const html = generateResumeHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Adarsh_Kumar_Ray_Resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0A0A0F] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <h2 id="resume-modal-title" className="font-display text-2xl font-bold text-white">
              {PROFILE.name} — Resume
            </h2>
            <p className="mt-1 font-mono text-xs text-zinc-400">
              {PROFILE.location} · {PROFILE.email} · github.com/{PROFILE.githubHandle}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#A855F7] px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#9333EA]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print resume"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/12 bg-[#12121A] px-3.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#A855F7] hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-[#12121A] text-zinc-300 transition-colors hover:border-[#A855F7] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-7 text-sm text-zinc-300">
          <div>
            <h3 className="font-mono text-xs tracking-[0.16em] text-[#C4B5FD]">
              SUMMARY
            </h3>
            <p className="mt-2 leading-relaxed">{PROFILE.summary}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.16em] text-[#C4B5FD]">
              TECHNICAL SKILLS
            </h3>
            <p className="mt-2 leading-relaxed text-zinc-300">
              {TECH_STACK.map((t) => t.name).join(' · ')} · C · C++ · DBMS · SQLite · Flask · Keras · OpenCV · EfficientNetB0 · PHP · Jupyter Notebook
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.16em] text-[#C4B5FD]">
              EXPERIENCE
            </h3>
            <div className="mt-3 space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="border-t border-white/[0.06] pt-3 first:border-t-0 first:pt-0">
                  <div className="flex flex-wrap justify-between gap-2">
                    <p className="font-semibold text-white">
                      {exp.role} — {exp.organization}
                    </p>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{exp.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.16em] text-[#C4B5FD]">
              PROJECTS
            </h3>
            <div className="mt-3 space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <p className="font-semibold text-white">
                    {proj.title} · <span className="font-normal text-zinc-400">{proj.subtitle}</span>
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#C4B5FD]">
                EDUCATION
              </h3>
              <ul className="mt-2 space-y-2 text-xs">
                {EDUCATION.map((ed) => (
                  <li key={ed.id}>
                    <p className="font-semibold text-white">{ed.degree}</p>
                    <p className="text-zinc-400">
                      {ed.institution} · {ed.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs tracking-[0.16em] text-[#C4B5FD]">
                ACHIEVEMENTS
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a.id}>
                    {a.title} ({a.year})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
