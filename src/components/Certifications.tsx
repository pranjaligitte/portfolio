import { motion } from 'framer-motion';
import { Award, Sparkles } from 'lucide-react';
import { activities, certifications } from '../data/certifications';

export function Certifications() {
  return (
    <section className="relative overflow-hidden bg-[#F8F3F3] py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 editorial-grain" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2.5">
              <Award className="h-4 w-4 text-[#C9AE7A]" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#6B5A87]">
                Certifications &amp; Learning
              </span>
            </div>
            <h3 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-light text-[#30283E]">
              Continuous Exploration
            </h3>

            <div className="mt-7 divide-y divide-[#A99BBF]/22 border-y border-[#A99BBF]/22">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-display text-[22px] font-medium text-[#30283E]">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-sm text-[#5E536E]">
                      Issued by {cert.provider}
                    </p>
                  </div>
                  <span className="w-fit rounded-full border border-[#A99BBF]/30 bg-[#E7E2F2]/60 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#4D3E63]">
                    {cert.category}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hackathons & Competitions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="silk-panel h-full rounded-3xl p-7 md:p-8 shadow-[0_14px_40px_rgba(48,40,62,0.05)]">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#C9AE7A]" />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#6B5A87]">
                  Beyond the Classroom
                </span>
              </div>
              <h3 className="mt-3 font-display text-[28px] font-medium text-[#30283E]">
                Hackathons &amp; Events
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E536E]">
                Collaborating under pressure, turning ideas into working prototypes and sharpening problem-solving fundamentals.
              </p>

              <div className="my-5 h-px w-full gold-hairline-left opacity-70" />

              <ul className="space-y-4">
                {activities.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#A99BBF]/20 bg-white/55 px-4 py-3.5"
                  >
                    <span className="font-medium text-[14.5px] text-[#30283E]">
                      {item.title}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7EA6]">
                      {item.type}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
