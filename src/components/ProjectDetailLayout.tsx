import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github, Users } from 'lucide-react';
import { projects, type ProjectData } from '../data/projects';
import { ProjectCover } from './ProjectCover';
import { ProjectGallery } from './ProjectGallery';
import { OrbitDivider } from './CelestialOrbit';

interface ProjectDetailLayoutProps {
  project: ProjectData;
}

export function ProjectDetailLayout({ project }: ProjectDetailLayoutProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = `${project.title} — Pranjali Gitte`;
  }, [project.title]);

  const isDark = project.theme === 'dark';
  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  const pageBg = isDark
    ? 'bg-gradient-to-b from-[#30283E] via-[#282135] to-[#241D31] text-[#F8F3F3]'
    : 'bg-gradient-to-b from-[#F8F3F3] via-[#F2EAF2] to-[#E7E2F2] text-[#30283E]';

  const mutedText = isDark ? 'text-[#D9D4E8]/80' : 'text-[#5E536E]';
  const labelColor = isDark ? 'text-[#E8D8B8]' : 'text-[#6B5A87]';
  const panelClass = isDark ? 'silk-panel-dark' : 'silk-panel';
  const dividerTone = isDark ? 'dark' : 'light';

  return (
    <article className={`min-h-screen pt-28 pb-24 md:pt-32 md:pb-28 ${pageBg}`}>
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Top Back Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            to="/#work"
            className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
              isDark
                ? 'border-[#D9D4E8]/22 bg-white/5 text-[#E7E2F2] hover:border-[#D9C398]/60 hover:bg-white/10'
                : 'border-[#A99BBF]/35 bg-white/65 text-[#30283E] hover:border-[#D9C398]/80 hover:bg-white'
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to The Orbit Archive</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-mono tracking-[0.06em] transition-all ${
                isDark
                  ? 'border-[#D9D4E8]/22 bg-white/5 text-[#F8F3F3] hover:border-[#D9C398]/65'
                  : 'border-[#30283E]/15 bg-white/75 text-[#30283E] hover:border-[#30283E]/40'
              }`}
            >
              <Github className="h-3.5 w-3.5" />
              <span>Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono tracking-[0.06em] transition-all ${
                  isDark
                    ? 'bg-[#F8F3F3] text-[#30283E] hover:bg-white'
                    : 'bg-[#30283E] text-[#F8F3F3] hover:bg-[#3f3454]'
                }`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{project.liveLabel ?? 'Live Demo'}</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* Project Hero Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className={`font-mono text-[11px] uppercase tracking-[0.24em] ${labelColor}`}>
              Project {project.number}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#D9C398]" aria-hidden="true" />
            <span className={`font-mono text-[11px] uppercase tracking-[0.16em] ${mutedText}`}>
              {project.category}
            </span>
            {project.badge && (
              <>
                <span className="h-1 w-1 rounded-full bg-[#D9C398]" aria-hidden="true" />
                <span
                  className={`rounded-full border px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${
                    isDark
                      ? 'border-[#D9C398]/45 bg-[#D9C398]/12 text-[#E8D8B8]'
                      : 'border-[#A99BBF]/40 bg-white/70 text-[#4D3E63]'
                  }`}
                >
                  {project.badge}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.1rem)] font-light leading-[1.03] tracking-[-0.02em]">
            {project.title}
          </h1>

          <p className={`mt-4 font-display text-2xl italic md:text-[28px] ${mutedText}`}>
            &ldquo;{project.tagline}&rdquo;
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
            <span className={`inline-flex items-center gap-2 ${mutedText}`}>
              <Users className="h-4 w-4 text-[#D9C398]" />
              {project.team}
            </span>
          </div>

          {project.liveNote && (
            <p
              className={`mt-5 max-w-3xl rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                isDark
                  ? 'border-[#D9C398]/25 bg-[#D9C398]/8 text-[#E7E2F2]/85'
                  : 'border-[#A99BBF]/30 bg-white/65 text-[#5E536E]'
              }`}
            >
              {project.liveNote}
            </p>
          )}
        </motion.header>

        {/* Project Editorial Cover */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="mt-10"
        >
          <ProjectCover project={project} variant="detail" />
        </motion.div>

        <OrbitDivider tone={dividerTone} className="my-16" />

        {/* Editorial Storytelling: Problem & The Idea */}
        <section className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <span className={`font-mono text-[10.5px] uppercase tracking-[0.24em] ${labelColor}`}>
              01 — Context
            </span>
            <h2 className="mt-2 font-display text-[34px] font-medium leading-tight">
              The Problem
            </h2>
            <div className={`mt-4 space-y-4 text-[15.5px] leading-[1.82] ${mutedText}`}>
              {project.problem.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <span className={`font-mono text-[10.5px] uppercase tracking-[0.24em] ${labelColor}`}>
              02 — Approach
            </span>
            <h2 className="mt-2 font-display text-[34px] font-medium leading-tight">
              The Idea
            </h2>
            <div className={`mt-4 space-y-4 text-[15.5px] leading-[1.82] ${mutedText}`}>
              {project.idea.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Application Screenshot Gallery */}
        <section className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <span className={`font-mono text-[10.5px] uppercase tracking-[0.24em] ${labelColor}`}>
                03 — Actual Interface
              </span>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-light leading-tight">
                Inside the Application
              </h2>
            </div>
            <p className={`text-sm ${mutedText}`}>
              Click any captured screenshot to inspect it full-screen.
            </p>
          </motion.div>

          <ProjectGallery screenshots={project.screenshots} tone={project.theme} />
        </section>

        <OrbitDivider tone={dividerTone} className="my-16" />

        {/* How It Works — Architecture Flow Diagram */}
        <section>
          <span className={`font-mono text-[10.5px] uppercase tracking-[0.24em] ${labelColor}`}>
            04 — System Flow
          </span>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] font-light leading-tight">
            How It Works
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {project.howItWorks.map((node, idx) => (
              <motion.div
                key={node.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={`${panelClass} relative rounded-3xl p-6`}
              >
                <span className={`font-mono text-[11px] tracking-[0.2em] ${labelColor}`}>
                  STEP {node.step}
                </span>
                <h3 className="mt-2 font-display text-[23px] font-medium leading-tight">
                  {node.label}
                </h3>
                <div className="my-3.5 h-px w-full gold-hairline-left opacity-70" />
                <p className={`text-[13.5px] leading-relaxed ${mutedText}`}>
                  {node.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Inside the Build + My Contribution */}
        <section className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className={`${panelClass} rounded-3xl p-7 md:p-9 lg:col-span-7`}
          >
            <span className={`font-mono text-[10.5px] uppercase tracking-[0.24em] ${labelColor}`}>
              05 — Architecture Notes
            </span>
            <h2 className="mt-2 font-display text-[32px] font-medium leading-tight">
              Inside the Build
            </h2>
            <ul className={`mt-5 space-y-3.5 text-[14.5px] leading-[1.72] ${mutedText}`}>
              {project.insideTheBuild.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9C398]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className={`${panelClass} rounded-3xl p-7 md:p-9 lg:col-span-5`}
          >
            <span className={`font-mono text-[10.5px] uppercase tracking-[0.24em] ${labelColor}`}>
              06 — Ownership
            </span>
            <h2 className="mt-2 font-display text-[32px] font-medium leading-tight">
              My Contribution
            </h2>
            <ul className={`mt-5 space-y-3.5 text-[14.5px] leading-[1.72] ${mutedText}`}>
              {project.contribution.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A99BBF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        {/* Tools Behind It & Lessons Along the Way */}
        <section className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className={`font-mono text-[10.5px] uppercase tracking-[0.24em] ${labelColor}`}>
              07 — Stack
            </span>
            <h2 className="mt-2 font-display text-[32px] font-medium leading-tight">
              Tools Behind It
            </h2>
            <div className="mt-6 space-y-5">
              {project.allTechnologies.map((group) => (
                <div
                  key={group.group}
                  className={`border-b pb-4 ${
                    isDark ? 'border-[#D9D4E8]/14' : 'border-[#A99BBF]/22'
                  }`}
                >
                  <p className={`font-mono text-[10.5px] uppercase tracking-[0.18em] ${labelColor}`}>
                    {group.group}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-full border px-3.5 py-1 font-mono text-[11px] ${
                          isDark
                            ? 'border-[#D9D4E8]/18 bg-white/5 text-[#F8F3F3]'
                            : 'border-[#A99BBF]/28 bg-white/75 text-[#30283E]'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className={`font-mono text-[10.5px] uppercase tracking-[0.24em] ${labelColor}`}>
              08 — Reflections
            </span>
            <h2 className="mt-2 font-display text-[32px] font-medium leading-tight">
              Lessons Along the Way
            </h2>
            <ul className={`mt-6 space-y-4 text-[14.5px] leading-[1.74] ${mutedText}`}>
              {project.lessons.map((lesson, idx) => (
                <li
                  key={idx}
                  className={`${panelClass} rounded-2xl p-5`}
                >
                  <span className={`font-mono text-[10px] tracking-[0.2em] ${labelColor}`}>
                    0{idx + 1}
                  </span>
                  <p className="mt-1.5">{lesson}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <OrbitDivider tone={dividerTone} className="my-16" />

        {/* Footer Navigation to Next Project */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <Link
            to="/#work"
            className={`group inline-flex items-center gap-2 text-sm font-medium transition-colors ${mutedText} hover:text-[#D9C398]`}
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to The Orbit Archive</span>
          </Link>

          <Link
            to={nextProject.route}
            className={`group inline-flex items-center gap-3 rounded-full border px-6 py-3 text-sm font-medium transition-all ${
              isDark
                ? 'border-[#D9C398]/45 bg-white/5 text-[#F8F3F3] hover:bg-[#F8F3F3] hover:text-[#30283E]'
                : 'border-[#30283E]/18 bg-[#30283E] text-[#F8F3F3] hover:bg-[#3f3454]'
            }`}
          >
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] opacity-75">
              Next: {nextProject.number}
            </span>
            <span>{nextProject.title}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
