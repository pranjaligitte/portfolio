import { Github, Linkedin, Mail } from 'lucide-react';
import { CelestialOrbit } from './CelestialOrbit';
import { profile } from '../data/certifications';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#D9D4E8]/15 bg-[#241D31] text-[#F8F3F3]">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[620px] -translate-x-1/2 rounded-full bg-[#A99BBF]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <CelestialOrbit size={38} tone="light" className="opacity-90" />
            <div>
              <p className="font-display text-2xl font-medium tracking-[0.02em] text-[#F8F3F3]">
                {profile.fullName}
              </p>
              <p className="mt-0.5 text-sm italic font-display tracking-[0.03em] text-[#D9D4E8]/75">
                {profile.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D9D4E8]/18 bg-white/5 px-4 py-2 text-xs font-mono tracking-[0.06em] text-[#E7E2F2] transition-all duration-300 hover:border-[#D9C398]/60 hover:bg-white/10"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D9D4E8]/18 bg-white/5 px-4 py-2 text-xs font-mono tracking-[0.06em] text-[#E7E2F2] transition-all duration-300 hover:border-[#D9C398]/60 hover:bg-white/10"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D9D4E8]/18 bg-white/5 px-4 py-2 text-xs font-mono tracking-[0.06em] text-[#E7E2F2] transition-all duration-300 hover:border-[#D9C398]/60 hover:bg-white/10"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </div>
        </div>

        <div className="mt-12 h-px w-full gold-hairline opacity-35" />

        <div className="mt-7 flex flex-col items-start justify-between gap-3 text-xs text-[#D9D4E8]/55 sm:flex-row sm:items-center font-mono tracking-[0.04em]">
          <p>© {year} {profile.fullName}. All rights reserved.</p>
          <p>Ethereal Cosmic Editorial • Built with care in Pune</p>
        </div>
      </div>
    </footer>
  );
}
