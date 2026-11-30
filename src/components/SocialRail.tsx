import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

export function SocialRail() {
  return (
    <aside
      aria-label="Social links"
      className="fixed bottom-10 left-6 z-30 hidden flex-col items-center gap-5 lg:flex xl:left-10"
    >
      <a
        href={PROFILE.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0F] text-zinc-400 transition-colors hover:border-[#A855F7] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A855F7]"
      >
        <Github className="h-4 w-4" />
      </a>
      <a
        href={PROFILE.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0F] text-zinc-400 transition-colors hover:border-[#A855F7] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A855F7]"
      >
        <Linkedin className="h-4 w-4" />
      </a>
      <span aria-hidden="true" className="h-12 w-px bg-white/15" />
    </aside>
  );
}

interface CircularContactStampProps {
  onClick: () => void;
}

export function CircularContactStamp({ onClick }: CircularContactStampProps) {
  return (
    <MagneticButton
      onClick={onClick}
      aria-label="Scroll to contact section"
      className="group relative flex h-24 w-24 items-center justify-center rounded-full border border-white/18 bg-[#07070B]/90 text-white transition-colors hover:border-[#A855F7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A855F7] sm:h-28 sm:w-28"
    >
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="animate-slow-spin h-full w-full p-1.5"
      >
        <defs>
          <path
            id="contactStampPath"
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          fill="#E4E4E7"
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="2.4"
          className="font-mono uppercase"
        >
          <textPath href="#contactStampPath">
            GET IN TOUCH • GET IN TOUCH •
          </textPath>
        </text>
      </svg>
      <ArrowUpRight className="absolute h-5 w-5 text-[#C4B5FD] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </MagneticButton>
  );
}
