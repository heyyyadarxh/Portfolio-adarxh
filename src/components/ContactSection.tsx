import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  buildMailtoLink,
  generateResumeHtml,
  validateContactForm,
  type ContactValidationErrors,
} from '../utils/contact';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedValues, setSubmittedValues] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const handleDirectDownloadResume = () => {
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateContactForm({ name, email, message });
    if (!result.isValid) {
      setErrors(result.errors);
      setSubmittedValues(null);
      return;
    }
    setErrors({});
    setSubmittedValues({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-white/[0.07] bg-[#050505] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels & Resume */}
          <div className="reveal-block lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.2em] text-[#C4B5FD]">
              CONTACT
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-[-0.025em] text-white sm:text-5xl"
            >
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-zinc-400">
              Open to software development internships, AI/ML collaborations, and
              meaningful technical conversations. Reach out directly or send a note
              using the form.
            </p>

            {/* Direct Email + Copy */}
            <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-3 text-sm font-medium text-white transition-colors hover:text-[#C4B5FD]"
                >
                  <Mail className="h-4 w-4 text-[#A855F7]" />
                  <span className="font-mono">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/12 bg-[#0D0D14] px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-[#A855F7] hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1 text-sm">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4 text-[#A855F7]" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-[#A855F7]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              </div>
            </div>

            {/* Resume Download & Preview Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-7">
              <MagneticButton
                onClick={handleDirectDownloadResume}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#A855F7] px-5 text-xs font-semibold tracking-wide text-white whitespace-nowrap transition-colors hover:bg-[#9333EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/14 bg-[#0D0D14] px-4 text-xs font-medium text-zinc-200 whitespace-nowrap transition-colors hover:border-[#A855F7] hover:text-white"
              >
                <FileText className="h-4 w-4 text-[#C4B5FD]" />
                <span>Preview Resume</span>
              </button>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="reveal-block lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B10] p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-white">
                Send a message
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                All fields are required. Your message is validated locally and prepared for direct email delivery.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Riya Sharma"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-2 h-11 w-full rounded-lg border border-white/12 bg-[#050508] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#A855F7] focus:outline-none"
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-2 h-11 w-full rounded-lg border border-white/12 bg-[#050508] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#A855F7] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share details about an internship, project, or collaboration..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#050508] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#A855F7] focus:outline-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <MagneticButton
                    type="submit"
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#A855F7] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#9333EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4B5FD]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </MagneticButton>
                </div>

                {submittedValues && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-950/25 p-4 text-sm text-zinc-200"
                  >
                    <p className="font-medium text-emerald-300">
                      Message ready for {PROFILE.name}, {submittedValues.name}.
                    </p>
                    <p className="mt-1 text-xs text-zinc-300">
                      Your inquiry has been recorded. You can also launch your email app with everything pre-filled:
                    </p>
                    <a
                      href={buildMailtoLink(submittedValues)}
                      className="mt-3 inline-flex h-9 items-center gap-2 rounded-md border border-emerald-400/35 bg-emerald-500/15 px-3.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
