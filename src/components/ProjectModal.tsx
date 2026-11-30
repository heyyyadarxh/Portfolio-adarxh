import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Github,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PHYTO_SAMPLES, type ProjectItem } from '../data/portfolio';
import {
  analyzeUrl,
  PHISHGUARD_PRESETS,
  type PhishAnalysisResult,
} from '../utils/phishguard';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  // PhishGuard interactive demo state
  const [urlInput, setUrlInput] = useState<string>(PHISHGUARD_PRESETS[0].url);
  const [phishResult, setPhishResult] = useState<PhishAnalysisResult | null>(() => {
    const initial = analyzeUrl(PHISHGUARD_PRESETS[0].url);
    return 'error' in initial ? null : initial;
  });
  const [phishError, setPhishError] = useState<string | null>(null);

  // PhytoScope interactive demo state
  const [sampleId, setSampleId] = useState<string>(PHYTO_SAMPLES[0].id);
  const [showHeatmap, setShowHeatmap] = useState<boolean>(true);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeSample =
    PHYTO_SAMPLES.find((s) => s.id === sampleId) ?? PHYTO_SAMPLES[0];

  const handlePhishSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = analyzeUrl(urlInput);
    if ('error' in res) {
      setPhishError(res.error);
      setPhishResult(null);
    } else {
      setPhishError(null);
      setPhishResult(res);
    }
  };

  const runPreset = (url: string) => {
    setUrlInput(url);
    const res = analyzeUrl(url);
    if ('error' in res) {
      setPhishError(res.error);
      setPhishResult(null);
    } else {
      setPhishError(null);
      setPhishResult(res);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0A0A0F] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <p className="font-mono text-xs text-[#C4B5FD]">
              {project.index} · {project.category}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title} — {project.subtitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#12121A] text-zinc-300 transition-colors hover:border-[#A855F7] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A855F7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Interactive Demo Body by Project Type */}
        <div className="mt-6">
          {project.demoType === 'phishguard' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-zinc-300">
                  Test how PhishGuard evaluates structural, TLD, IP-literal, and brand-spoofing cues in real time.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {PHISHGUARD_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => runPreset(preset.url)}
                      className="h-8 rounded-md border border-white/12 bg-[#12121B] px-3 text-xs font-medium text-zinc-200 transition-colors hover:border-[#A855F7] hover:text-white"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handlePhishSubmit} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="phishguard-url-input" className="sr-only">
                  URL to analyze
                </label>
                <input
                  id="phishguard-url-input"
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com/login"
                  className="h-11 flex-1 rounded-lg border border-white/14 bg-[#050508] px-4 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-[#A855F7] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-11 rounded-lg bg-[#A855F7] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#9333EA]"
                >
                  Analyze URL
                </button>
              </form>

              {phishError && (
                <p role="alert" className="text-sm text-rose-400">
                  {phishError}
                </p>
              )}

              {phishResult && (
                <div className="space-y-5 rounded-xl border border-white/[0.08] bg-[#06060A] p-5">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                      {phishResult.level === 'safe' ? (
                        <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-400" />
                      ) : phishResult.level === 'suspicious' ? (
                        <AlertTriangle className="h-6 w-6 shrink-0 text-amber-400" />
                      ) : (
                        <ShieldAlert className="h-6 w-6 shrink-0 text-rose-400" />
                      )}
                      <div>
                        <p className="font-display text-lg font-semibold text-white">
                          {phishResult.verdict}
                        </p>
                        <p className="font-mono text-xs text-zinc-400">
                          Host: {phishResult.hostname}
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-mono text-xs text-zinc-500">Risk Score</p>
                      <p className="font-mono text-2xl font-bold text-white tabular-nums">
                        {phishResult.score} / 100
                      </p>
                    </div>
                  </div>

                  {/* Calibrated risk bar */}
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full transition-all duration-300 ${
                        phishResult.level === 'safe'
                          ? 'bg-emerald-400'
                          : phishResult.level === 'suspicious'
                            ? 'bg-amber-400'
                            : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.max(4, phishResult.score)}%` }}
                    />
                  </div>

                  {/* Signal Breakdown */}
                  <ul className="divide-y divide-white/[0.06]">
                    {phishResult.signals.map((sig) => (
                      <li
                        key={sig.label}
                        className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="text-sm font-medium text-white">{sig.label}</p>
                          <p className="text-xs text-zinc-400">{sig.detail}</p>
                        </div>
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            sig.impact === 'critical'
                              ? 'text-rose-400'
                              : sig.impact === 'warning'
                                ? 'text-amber-300'
                                : 'text-emerald-400'
                          }`}
                        >
                          {sig.points > 0 ? `+${sig.points} risk` : 'Verified'}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {project.demoType === 'phytoscope' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-zinc-300">
                  Interactive walkthrough of PhytoScope AI&apos;s EfficientNetB0 classification and OpenCV lesion severity pipeline.
                </p>
                <div
                  role="tablist"
                  aria-label="Select crop leaf scan sample"
                  className="flex flex-wrap gap-1.5"
                >
                  {PHYTO_SAMPLES.map((sample) => {
                    const active = sample.id === activeSample.id;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSampleId(sample.id)}
                        className={`h-9 rounded-md px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#A855F7] text-white'
                            : 'border border-white/10 bg-[#12121B] text-zinc-300 hover:text-white'
                        }`}
                      >
                        {sample.crop}: {sample.condition.split(' (')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                {/* Visual Scan & OpenCV Heatmap Overlay */}
                <div className="md:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#050508]">
                    <img
                      src={project.image}
                      alt={`${activeSample.crop} leaf optical scan preview`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    {showHeatmap && activeSample.severityPercent > 0 && (
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <defs>
                          <radialGradient id="lesionHeat">
                            <stop offset="0%" stopColor={activeSample.heatmapZone.color} />
                            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                          </radialGradient>
                        </defs>
                        <ellipse
                          cx={activeSample.heatmapZone.cx}
                          cy={activeSample.heatmapZone.cy}
                          rx={activeSample.heatmapZone.rx}
                          ry={activeSample.heatmapZone.ry}
                          fill="url(#lesionHeat)"
                        />
                        <rect
                          x={activeSample.heatmapZone.cx - activeSample.heatmapZone.rx * 0.85}
                          y={activeSample.heatmapZone.cy - activeSample.heatmapZone.ry * 0.85}
                          width={activeSample.heatmapZone.rx * 1.7}
                          height={activeSample.heatmapZone.ry * 1.7}
                          fill="none"
                          stroke="#C4B5FD"
                          strokeWidth="0.6"
                          strokeDasharray="2 1.5"
                        />
                      </svg>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowHeatmap((prev) => !prev)}
                    className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-white/12 bg-[#12121B] px-3 text-xs font-medium text-zinc-200 transition-colors hover:border-[#A855F7] hover:text-white"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#C4B5FD]" />
                    <span>
                      {showHeatmap ? 'Hide OpenCV Lesion Heatmap' : 'Show OpenCV Lesion Heatmap'}
                    </span>
                  </button>
                </div>

                {/* Diagnostic Metrics & Treatment */}
                <div className="space-y-4 md:col-span-7">
                  <div className="rounded-xl border border-white/[0.08] bg-[#06060A] p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="font-mono text-xs text-zinc-500">
                          Predicted Diagnosis · EfficientNetB0
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold text-white">
                          {activeSample.condition}
                        </h3>
                      </div>
                      <span
                        className={`font-mono text-xs font-medium ${
                          activeSample.status === 'Healthy'
                            ? 'text-emerald-400'
                            : activeSample.status === 'Moderate'
                              ? 'text-amber-300'
                              : 'text-rose-400'
                        }`}
                      >
                        Severity: {activeSample.status} ({activeSample.severityPercent}%)
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {activeSample.visualMarkers}
                    </p>

                    <div className="mt-4 space-y-2.5 border-t border-white/[0.07] pt-4">
                      {activeSample.secondaryPredictions.map((pred) => (
                        <div key={pred.label}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-zinc-200">{pred.label}</span>
                            <span className="font-mono text-zinc-400 tabular-nums">
                              {pred.score.toFixed(1)}%
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full bg-[#A855F7]"
                              style={{ width: `${pred.score}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#06060A] p-5">
                    <p className="font-mono text-xs text-[#C4B5FD]">
                      Recommended Treatment Guidance
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                      {activeSample.treatment.map((step) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {project.demoType === 'hoodcam' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050508]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <p className="mt-3 font-mono text-xs text-zinc-400">
                  Status: Active Development — live demo will be published once the camera pose pipeline is complete.
                </p>
              </div>
              <div className="space-y-4 md:col-span-7">
                <div className="rounded-xl border border-white/[0.08] bg-[#06060A] p-5">
                  <p className="font-mono text-xs text-[#C4B5FD]">
                    Architecture &amp; Development Milestones
                  </p>
                  <ul className="mt-4 divide-y divide-white/[0.07]">
                    <li className="py-3 first:pt-0">
                      <p className="text-sm font-semibold text-white">
                        01. Real-Time Pose Keypoint Detection
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        Lightweight skeletal landmark extraction to track shoulder, torso, and head alignment inside the live viewfinder.
                      </p>
                    </li>
                    <li className="py-3">
                      <p className="text-sm font-semibold text-white">
                        02. Visual Framing Overlay Guides
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        Minimalist geometric silhouette arcs that highlight alignment cues without blocking the photographer&apos;s frame.
                      </p>
                    </li>
                    <li className="py-3 last:pb-0">
                      <p className="text-sm font-semibold text-white">
                        03. Smooth Shutter Assist (Next Milestone)
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        Calibrating low-latency mobile inference and optional auto-capture feedback when target composition aligns.
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Shared Project Highlights & Footer Links */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-zinc-400">
            Stack: {project.stack.join(' · ')}
          </p>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/14 bg-[#12121A] px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-[#A855F7] hover:bg-[#A855F7]/20"
          >
            <Github className="h-4 w-4" />
            <span>{project.githubLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
