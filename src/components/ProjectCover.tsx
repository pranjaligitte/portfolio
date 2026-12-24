import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectData } from '../data/projects';
import { CelestialOrbit } from './CelestialOrbit';

interface ProjectCoverProps {
  project: ProjectData;
  variant?: 'featured' | 'asymmetric' | 'editorial' | 'detail';
  className?: string;
}

/**
 * Custom editorial project cover combining bespoke Ethereal Cosmic artwork,
 * whisper-thin golden orbital details, and expressive Cormorant Garamond typography.
 */
export function ProjectCover({
  project,
  variant = 'featured',
  className = '',
}: ProjectCoverProps) {
  const isLightCover = project.coverTheme !== 'midnight';
  const aspectClass =
    variant === 'detail'
      ? 'aspect-[16/9] md:aspect-[21/9]'
      : variant === 'featured'
      ? 'aspect-[16/10]'
      : 'aspect-[4/3]';

  const overlayGradient =
    project.coverTheme === 'midnight'
      ? 'bg-gradient-to-tr from-[#20192b]/92 via-[#30283E]/55 to-transparent'
      : project.coverTheme === 'pearl-rose'
      ? 'bg-gradient-to-tr from-[#F8F3F3]/90 via-[#F8F3F3]/42 to-transparent'
      : 'bg-gradient-to-tr from-[#F8F3F3]/92 via-[#E7E2F2]/40 to-transparent';

  const titleColor = isLightCover ? 'text-[#30283E]' : 'text-[#F8F3F3]';
  const subColor = isLightCover ? 'text-[#5E536E]' : 'text-[#E7E2F2]/82';
  const badgeStyle = isLightCover
    ? 'border-[#30283E]/15 bg-white/75 text-[#4D3E63]'
    : 'border-[#D9C398]/45 bg-[#241D31]/60 text-[#E8D8B8]';

  const content = (
    <div
      className={`group relative w-full overflow-hidden rounded-[28px] border shadow-[0_28px_72px_rgba(18,12,28,0.28)] ${aspectClass} ${
        isLightCover ? 'border-white/65 bg-[#F8F3F3]' : 'border-[#D9D4E8]/18 bg-[#241D31]'
      } ${className}`}
    >
      {/* Bespoke Artwork */}
      <img
        src={project.coverImage}
        alt={`${project.title} editorial cover artwork`}
        className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
      />

      {/* Carefully balanced editorial readability veil */}
      <div className={`pointer-events-none absolute inset-0 ${overlayGradient}`} aria-hidden="true" />

      {/* Delicate SVG orbital hairline accent */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55 transition-opacity duration-700 group-hover:opacity-85"
        viewBox="0 0 800 500"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="620"
          cy="150"
          rx="260"
          ry="82"
          transform="rotate(-18 620 150)"
          stroke="#D9C398"
          strokeOpacity={isLightCover ? '0.55' : '0.42'}
          strokeWidth="0.9"
        />
        <circle
          cx="435"
          cy="228"
          r="3"
          fill={isLightCover ? '#B69D9B' : '#E8D8B8'}
          fillOpacity="0.85"
        />
      </svg>

      {/* Top Metadata Bar */}
      <div className="absolute left-6 right-6 top-6 flex items-center justify-between gap-3 md:left-8 md:right-8 md:top-7">
        <div className="flex items-center gap-2.5">
          <CelestialOrbit size={22} tone={isLightCover ? 'gold' : 'light'} />
          <span
            className={`font-mono text-[10.5px] uppercase tracking-[0.2em] ${
              isLightCover ? 'text-[#5E536E]' : 'text-[#D9D4E8]/85'
            }`}
          >
            Archive {project.number}
          </span>
        </div>

        {project.badge && (
          <span
            className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] backdrop-blur-md ${badgeStyle}`}
          >
            {project.badge}
          </span>
        )}
      </div>

      {/* Bottom Cover Typography */}
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 md:bottom-8 md:left-8 md:right-8">
        <div className="max-w-lg">
          <p
            className={`font-display text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.06] tracking-[0.02em] ${titleColor}`}
          >
            {project.title}
          </p>
          <p className={`mt-2 font-display text-base italic md:text-lg ${subColor}`}>
            &ldquo;{project.tagline}&rdquo;
          </p>
        </div>

        {variant !== 'detail' && (
          <span
            className={`hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 group-hover:scale-105 ${
              isLightCover
                ? 'border-[#30283E]/20 bg-white/75 text-[#30283E] group-hover:bg-[#30283E] group-hover:text-[#F8F3F3]'
                : 'border-[#D9C398]/45 bg-[#241D31]/60 text-[#E8D8B8] group-hover:bg-[#F8F3F3] group-hover:text-[#30283E]'
            }`}
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        )}
      </div>
    </div>
  );

  if (variant === 'detail') {
    return content;
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <Link to={project.route} className="block" aria-label={`Explore ${project.title}`}>
        {content}
      </Link>
    </motion.div>
  );
}
