import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/projects';
import { ProjectCover } from './ProjectCover';
import { OrbitDivider } from './CelestialOrbit';

export function ProjectArchive() {
  const [featured, second, third] = projects;

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#30283E] pt-24 pb-28 text-[#F8F3F3] md:pt-32 md:pb-36"
    >
      {/* Dramatic flowing atmospheric washes */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[620px] w-[620px] rounded-full bg-[#A99BBF]/14 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[45%] -left-44 h-[560px] w-[560px] rounded-full bg-[#B69D9B]/12 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 right-1/4 h-[460px] w-[460px] rounded-full bg-[#C7B8CE]/10 blur-[140px]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 editorial-grain-dark" aria-hidden="true" />

      {/* Subtle sweeping golden orbital curves across the dark exhibition space */}
      <svg
        className="pointer-events-none absolute left-0 top-12 h-[1100px] w-full opacity-22"
        viewBox="0 0 1440 1100"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-80 240 C 320 40, 1020 440, 1520 180"
          stroke="#D9C398"
          strokeWidth="0.9"
        />
        <path
          d="M-120 760 C 440 940, 1040 520, 1540 820"
          stroke="#A99BBF"
          strokeWidth="0.85"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#E8D8B8]">
              02 — Selected Work
            </span>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,6vw,5rem)] font-light leading-[1.02] tracking-[0.01em] text-[#F8F3F3]">
              THE ORBIT ARCHIVE
            </h2>
          </div>
          <p className="max-w-sm font-display text-xl italic leading-relaxed text-[#D9D4E8]/85 md:text-right md:text-2xl">
            Every project has a story. Here&apos;s where mine live.
          </p>
        </motion.div>

        <OrbitDivider tone="dark" className="my-14" />

        {/* Exhibition Layout — Alternating bespoke compositions */}
        <div className="space-y-24 md:space-y-32">
          {/* PROJECT 01 — Featured Horizontal Flagship Layout */}
          <motion.article
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="lg:col-span-7">
              <ProjectCover project={featured} variant="featured" />
            </div>

            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.22em] text-[#E8D8B8]">
                  PROJECT {featured.number}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#D9C398]" aria-hidden="true" />
                <span className="rounded-full border border-[#D9C398]/40 bg-[#D9C398]/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8D8B8]">
                  {featured.badge}
                </span>
              </div>

              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7B8CE]">
                {featured.category}
              </p>

              <h3 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.1rem)] font-normal leading-[1.08] text-[#F8F3F3]">
                {featured.title}
              </h3>

              <p className="mt-5 text-[15px] leading-[1.78] text-[#D9D4E8]/85">
                {featured.shortDescription}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {featured.techPreview.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[#D9D4E8]/18 bg-white/5 px-3.5 py-1 font-mono text-[11px] text-[#E7E2F2]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to={featured.route}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#F8F3F3] px-6 py-3 text-sm font-medium text-[#30283E] transition-all duration-300 hover:bg-white hover:shadow-[0_12px_36px_rgba(217,195,152,0.22)]"
                >
                  <span>Explore Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <a
                  href={featured.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#D9D4E8]/85 transition-colors hover:text-[#E8D8B8]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </div>
          </motion.article>

          {/* PROJECT 02 — Contrasting Asymmetric Reversed Layout */}
          <motion.article
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.22em] text-[#E8D8B8]">
                  PROJECT {second.number}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#D9C398]" aria-hidden="true" />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#C7B8CE]">
                  {second.team}
                </span>
              </div>

              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7B8CE]">
                {second.category}
              </p>

              <h3 className="mt-3 font-display text-[clamp(2.4rem,4vw,3.35rem)] font-normal leading-[1.06] text-[#F8F3F3]">
                {second.title}
              </h3>

              <p className="mt-5 text-[15px] leading-[1.78] text-[#D9D4E8]/85">
                {second.shortDescription}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {second.techPreview.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[#D9D4E8]/18 bg-white/5 px-3.5 py-1 font-mono text-[11px] text-[#E7E2F2]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to={second.route}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#D9C398]/55 bg-[#D9C398]/12 px-6 py-3 text-sm font-medium text-[#F8F3F3] transition-all duration-300 hover:bg-[#F8F3F3] hover:text-[#30283E]"
                >
                  <span>Explore Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <a
                  href={second.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#D9D4E8]/85 transition-colors hover:text-[#E8D8B8]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-6">
              <ProjectCover project={second} variant="asymmetric" />
            </div>
          </motion.article>

          {/* PROJECT 03 — Large Editorial Image-and-Text Composition */}
          <motion.article
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="silk-panel-dark rounded-[36px] p-6 md:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <ProjectCover project={third} variant="editorial" />
              </div>

              <div className="lg:col-span-6 lg:pl-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-[#E8D8B8]">
                    PROJECT {third.number}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[#D9C398]" aria-hidden="true" />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#C7B8CE]">
                    {third.team}
                  </span>
                </div>

                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7B8CE]">
                  {third.category}
                </p>

                <h3 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.15rem)] font-normal leading-[1.08] text-[#F8F3F3]">
                  {third.title}
                </h3>

                <p className="mt-5 text-[15px] leading-[1.78] text-[#D9D4E8]/85">
                  {third.shortDescription}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {third.techPreview.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[#D9D4E8]/18 bg-white/5 px-3.5 py-1 font-mono text-[11px] text-[#E7E2F2]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    to={third.route}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#F8F3F3] px-6 py-3 text-sm font-medium text-[#30283E] transition-all duration-300 hover:bg-white"
                  >
                    <span>Explore Project</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <a
                    href={third.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#D9D4E8]/85 transition-colors hover:text-[#E8D8B8]"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Smooth Atmospheric Transition: Midnight Cosmos -> Pale Lavender Skills */}
      <div
        className="pointer-events-none relative mt-24 -mb-28 h-28 md:mt-28 md:-mb-36 md:h-36 w-full"
        style={{
          background:
            'linear-gradient(180deg, rgba(48,40,62,0) 0%, rgba(122,107,148,0.45) 45%, #E7E2F2 100%)',
        }}
        aria-hidden="true"
      />
    </section>
  );
}
