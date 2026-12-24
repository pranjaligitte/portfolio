import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import heroSilk from '../assets/artwork/hero-celestial-silk.jpg';
import referenceSilk from '../assets/artwork/cosmic-silk-ref.jpg';
import { CelestialOrbit, OrbitDivider } from './CelestialOrbit';
import { ResumeButton } from './ResumeButton';
import { profile } from '../data/certifications';

const PARTICLE_DOTS = [
  { top: '14%', left: '12%', size: 3, delay: '0s', gold: true },
  { top: '28%', left: '84%', size: 4, delay: '1.2s', gold: true },
  { top: '52%', left: '8%', size: 2.5, delay: '2.1s', gold: false },
  { top: '68%', left: '78%', size: 3, delay: '0.6s', gold: true },
  { top: '82%', left: '22%', size: 2.5, delay: '3s', gold: false },
  { top: '22%', left: '66%', size: 2, delay: '1.8s', gold: true },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const artworkY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const artworkScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const silkAccentY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F3F3] via-[#F2EAF2] to-[#E7E2F2] pt-28 pb-20 md:pt-32 md:pb-28"
    >
      {/* Atmospheric soft radial gradients */}
      <div
        className="pointer-events-none absolute -top-40 -left-32 h-[560px] w-[560px] rounded-full bg-[#E8CDD6]/55 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-16 -right-40 h-[620px] w-[620px] rounded-full bg-[#C7B8CE]/45 blur-[140px]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 editorial-grain" aria-hidden="true" />

      {/* Delicate floating ambient light particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PARTICLE_DOTS.map((dot, idx) => (
          <span
            key={idx}
            className="animate-drift-gentle absolute rounded-full"
            style={{
              top: dot.top,
              left: dot.left,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              animationDelay: dot.delay,
              backgroundColor: dot.gold ? '#D9C398' : '#A99BBF',
              boxShadow: dot.gold
                ? '0 0 12px rgba(217, 195, 152, 0.9)'
                : '0 0 10px rgba(169, 155, 191, 0.7)',
            }}
          />
        ))}
      </div>

      {/* Main Hero Grid */}
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex items-center gap-3"
            >
              <CelestialOrbit size={24} tone="gold" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6B5A87]">
                {profile.roleLabel}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(3.2rem,6vw,5.4rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#30283E]"
            >
              Hello, I&apos;m{' '}
              <span className="block font-normal italic text-[#4D3E63]">
                Pranjali Gitte.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[clamp(1.65rem,2.6vw,2.2rem)] font-normal italic text-[#7B6994]"
            >
              {profile.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-[15.5px] leading-[1.78] text-[#4E435F] md:text-[16.5px]"
            >
              {profile.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={scrollToWork}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#30283E] px-7 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F8F3F3] shadow-[0_14px_34px_rgba(48,40,62,0.2)] transition-all duration-300 hover:bg-[#3f3454] hover:shadow-[0_18px_40px_rgba(48,40,62,0.26)]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 text-[#E8D8B8] transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <ResumeButton variant="primary" label="Download Resume" />
            </motion.div>

            {/* Professional Status */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.52 }}
              className="mt-10 flex items-center gap-3 border-t border-[#A99BBF]/25 pt-5 max-w-lg"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9C398] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C9AE7A]" />
              </span>
              <p className="text-[13px] leading-relaxed text-[#5E536E]">
                {profile.status}
              </p>
            </motion.div>
          </div>

          {/* Right Atmospheric Celestial Silk Artwork */}
          <div className="relative lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: artworkY }}
              className="relative w-full max-w-[490px]"
            >
              {/* Soft outer celestial halo */}
              <div
                className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-[#30283E]/25 via-[#A99BBF]/25 to-[#E8CDD6]/30 blur-2xl"
                aria-hidden="true"
              />

              {/* Rotating fine golden orbital ring */}
              <motion.svg
                style={{ rotate: orbitRotate }}
                className="pointer-events-none absolute -inset-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)] text-[#D9C398]"
                viewBox="0 0 500 620"
                fill="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="250"
                  cy="310"
                  rx="238"
                  ry="118"
                  transform="rotate(-28 250 310)"
                  stroke="currentColor"
                  strokeOpacity="0.48"
                  strokeWidth="0.9"
                />
                <circle cx="445" cy="185" r="4" fill="#E8D8B8" />
                <circle cx="62" cy="438" r="2.5" fill="#A99BBF" />
              </motion.svg>

              {/* Main Silk Frame */}
              <div className="relative overflow-hidden rounded-[220px_220px_32px_32px] border border-white/40 bg-[#30283E] shadow-[0_32px_80px_rgba(48,40,62,0.28)] aspect-[4/5]">
                <motion.img
                  style={{ scale: artworkScale }}
                  src={heroSilk}
                  alt="Abstract translucent lavender organza silk with fine champagne gold orbital threads"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#30283E]/55 via-transparent to-[#E8CDD6]/12"
                  aria-hidden="true"
                />
                {/* Subtle glass caption inside arch */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/15 bg-[#241D31]/45 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <CelestialOrbit size={20} tone="light" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E7E2F2]/90">
                      B.E. Computer Engineering
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#E8D8B8]">
                    2024–2028
                  </span>
                </div>
              </div>

              {/* Secondary cropped inset referencing the user's original visual inspiration */}
              <motion.div
                style={{ y: silkAccentY }}
                className="hidden sm:block absolute -bottom-7 -left-10 w-36 overflow-hidden rounded-2xl border border-white/55 bg-[#30283E] p-1 shadow-[0_20px_48px_rgba(48,40,62,0.24)] backdrop-blur-md"
              >
                <div className="overflow-hidden rounded-xl aspect-[3/4]">
                  <img
                    src={referenceSilk}
                    alt="Smoky lavender silk detail inspired by ethereal cosmic aesthetic"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-16 flex justify-center lg:mt-20"
        >
          <button
            type="button"
            onClick={scrollToWork}
            className="group inline-flex cursor-pointer flex-col items-center gap-2 text-[#6B5A87] transition-colors hover:text-[#30283E]"
            aria-label="Scroll to The Orbit Archive"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
              Scroll to explore
            </span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A99BBF]/45 bg-white/40 backdrop-blur-sm"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </motion.div>

        {/* Short About-style introduction + compact Education detail */}
        <OrbitDivider tone="light" className="mt-14 mb-14" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start"
        >
          <div className="md:col-span-7">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#8C7EA6]">
              01 — Introduction
            </span>
            <p className="mt-4 font-display text-[clamp(1.55rem,2.4vw,2.15rem)] font-light leading-[1.42] text-[#30283E]">
              {profile.aboutIntro}
            </p>
          </div>

          <div className="md:col-span-5 md:pl-6">
            <div className="silk-panel rounded-3xl p-6 md:p-7 shadow-[0_14px_40px_rgba(48,40,62,0.06)]">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B5A87]">
                  Education
                </span>
                <span className="rounded-full border border-[#D9C398]/55 bg-[#FBF7F4]/80 px-3 py-0.5 font-mono text-[10.5px] text-[#4D3E63]">
                  {profile.education.period}
                </span>
              </div>
              <h2 className="mt-3 font-display text-[26px] font-medium leading-tight text-[#30283E]">
                {profile.education.degree}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5E536E]">
                {profile.education.institution}
              </p>
              <div className="mt-5 h-px w-full gold-hairline-left" />
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#8C7EA6]">
                  CGPA
                </span>
                <span className="font-mono text-sm font-bold text-[#30283E]">
                  {profile.education.cgpa}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Smooth Atmospheric Transition: Light Pearl/Lavender -> Midnight Cosmos */}
      <div
        className="pointer-events-none relative mt-20 h-32 md:h-40 w-full -mb-20 md:-mb-28"
        style={{
          background:
            'linear-gradient(180deg, rgba(231,226,242,0) 0%, rgba(169,155,191,0.32) 38%, rgba(48,40,62,0.92) 86%, #30283E 100%)',
        }}
        aria-hidden="true"
      >
        {/* Subtle extending golden arc across the transition */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M-60 120 C 360 15, 1080 145, 1500 30"
            stroke="#D9C398"
            strokeOpacity="0.38"
            strokeWidth="1"
          />
          <circle cx="720" cy="83" r="3" fill="#E8D8B8" fillOpacity="0.85" />
        </svg>
      </div>
    </section>
  );
}
