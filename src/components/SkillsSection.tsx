import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Sparkles,
  LineChart,
  Database,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import { OrbitDivider } from './CelestialOrbit';

const ICON_MAP: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  'ai-ml': Sparkles,
  data: LineChart,
  databases: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-gradient-to-b from-[#E7E2F2] via-[#F2EBF3] to-[#F8F3F3] py-24 md:py-32"
    >
      {/* Subtle atmospheric orbs */}
      <div
        className="pointer-events-none absolute top-24 -left-28 h-[420px] w-[420px] rounded-full bg-[#D9D4E8]/60 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 -right-24 h-[420px] w-[420px] rounded-full bg-[#E8CDD6]/50 blur-[120px]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 editorial-grain" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#6B5A87]">
              03 — Capabilities
            </span>
            <h2 className="mt-3 font-display text-[clamp(2.6rem,5vw,4.2rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#30283E]">
              Tools I Work With
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#5E536E] md:text-right">
            Technologies I use to build, experiment and bring ideas to life.
          </p>
        </motion.div>

        <OrbitDivider tone="light" className="my-12" />

        {/* Editorial Bento-style translucent skill panels — NO fake percentage bars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, idx) => {
            const Icon = ICON_MAP[group.id] ?? Code2;
            const isWide = group.id === 'tools';
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group silk-panel rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#D9C398]/55 hover:shadow-[0_20px_50px_rgba(48,40,62,0.08)] ${
                  isWide ? 'lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A99BBF]/30 bg-white/65 text-[#4D3E63] transition-colors duration-300 group-hover:border-[#D9C398]/70 group-hover:bg-[#30283E] group-hover:text-[#F8F3F3]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#8C7EA6]">
                        {group.index}
                      </span>
                      <h3 className="font-display text-[25px] font-medium leading-tight text-[#30283E]">
                        {group.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-[#5E536E]">
                  {group.subtitle}
                </p>

                <div className="my-5 h-px w-full gold-hairline-left opacity-70" />

                <ul className={`flex flex-wrap gap-2.5 ${isWide ? 'lg:gap-3' : ''}`}>
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-[#A99BBF]/28 bg-[#FBF7F4]/85 px-4 py-1.5 font-mono text-[11.5px] tracking-[0.03em] text-[#30283E] transition-all duration-300 hover:border-[#D9C398]/80 hover:bg-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
