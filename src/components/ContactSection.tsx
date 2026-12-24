import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { CelestialOrbit } from './CelestialOrbit';
import { ResumeButton } from './ResumeButton';
import { profile } from '../data/certifications';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F3F3] via-[#F0DFE5]/65 to-[#E7E2F2] py-24 md:py-32"
    >
      {/* Flowing atmospheric background washes */}
      <div
        className="pointer-events-none absolute -top-24 right-10 h-[440px] w-[440px] rounded-full bg-[#C7B8CE]/45 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-[#E8CDD6]/65 blur-[120px]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 editorial-grain" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[36px] border border-white/65 bg-gradient-to-br from-white/75 via-[#F8F3F3]/80 to-[#E7E2F2]/75 px-7 py-14 text-center shadow-[0_30px_90px_rgba(48,40,62,0.1)] backdrop-blur-2xl md:px-16 md:py-20"
        >
          {/* Delicate orbital artwork behind CTA */}
          <svg
            className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[760px] -translate-x-1/2 -translate-y-1/2 opacity-50"
            viewBox="0 0 760 540"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="380"
              cy="270"
              rx="340"
              ry="120"
              transform="rotate(-14 380 270)"
              stroke="#D9C398"
              strokeOpacity="0.65"
              strokeWidth="0.9"
            />
            <ellipse
              cx="380"
              cy="270"
              rx="250"
              ry="180"
              transform="rotate(22 380 270)"
              stroke="#A99BBF"
              strokeOpacity="0.32"
              strokeWidth="0.9"
            />
            <circle cx="660" cy="195" r="3.5" fill="#D9C398" />
            <circle cx="115" cy="340" r="2.5" fill="#A99BBF" />
          </svg>

          <div className="relative flex flex-col items-center">
            <CelestialOrbit size={42} tone="gold" className="mb-6" />

            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#6B5A87]">
              04 — Contact
            </span>

            <h2 className="mt-4 font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#30283E]">
              Have an idea?{' '}
              <span className="italic font-normal text-[#5E4C7A]">
                Let&apos;s connect.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-[15.5px] leading-[1.8] text-[#5E536E]">
              I&apos;m always interested in learning, collaborating and exploring opportunities to build something meaningful.
            </p>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${profile.contact.email}`}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#30283E] px-7 py-3.5 text-sm font-medium text-[#F8F3F3] shadow-[0_14px_34px_rgba(48,40,62,0.22)] transition-all duration-300 hover:bg-[#3f3454] hover:shadow-[0_18px_40px_rgba(48,40,62,0.28)]"
              >
                <Mail className="h-4 w-4 text-[#E8D8B8]" />
                <span>Get in Touch</span>
              </a>

              <ResumeButton variant="primary" label="Download Resume" showOpenHint />
            </div>

            {/* Direct links */}
            <div className="mt-10 h-px w-full max-w-md gold-hairline" />

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-7">
              <a
                href={`mailto:${profile.contact.email}`}
                className="group inline-flex items-center gap-2 text-sm text-[#4D3E63] transition-colors hover:text-[#30283E]"
              >
                <Mail className="h-4 w-4 text-[#A99BBF]" />
                <span>{profile.contact.email}</span>
              </a>

              <span className="hidden h-1 w-1 rounded-full bg-[#D9C398] md:inline-block" aria-hidden="true" />

              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-[#4D3E63] transition-colors hover:text-[#30283E]"
              >
                <Linkedin className="h-4 w-4 text-[#A99BBF]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <span className="hidden h-1 w-1 rounded-full bg-[#D9C398] md:inline-block" aria-hidden="true" />

              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-[#4D3E63] transition-colors hover:text-[#30283E]"
              >
                <Github className="h-4 w-4 text-[#A99BBF]" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
