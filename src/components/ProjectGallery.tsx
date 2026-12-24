import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X, Camera } from 'lucide-react';

export interface ProjectScreenshot {
  id: string;
  src?: string;
  alt: string;
  title: string;
  caption: string;
  sourceLabel?: string;
  placeholderNote?: string;
  aspect?: 'landscape' | 'tall' | 'wide';
  objectPosition?: 'top' | 'center';
}

interface ProjectGalleryProps {
  screenshots: ProjectScreenshot[];
  tone?: 'dark' | 'light';
}

export function ProjectGallery({ screenshots, tone = 'light' }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const realShots = screenshots.filter((s) => Boolean(s.src));

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % realShots.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + realShots.length) % realShots.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, realShots.length]);

  const cardSurface =
    tone === 'dark'
      ? 'border-[#D9D4E8]/15 bg-[#241D31]/75 text-[#F8F3F3]'
      : 'border-[#A99BBF]/28 bg-white/75 text-[#30283E]';

  const captionColor = tone === 'dark' ? 'text-[#D9D4E8]/75' : 'text-[#5E536E]';
  const metaColor = tone === 'dark' ? 'text-[#E8D8B8]' : 'text-[#8C7EA6]';

  const openShotById = (id: string) => {
    const idx = realShots.findIndex((s) => s.id === id);
    if (idx !== -1) setActiveIndex(idx);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        {screenshots.map((shot, idx) => (
          <motion.figure
            key={shot.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: idx * 0.06 }}
            className={`group overflow-hidden rounded-3xl border shadow-[0_18px_50px_rgba(48,40,62,0.12)] backdrop-blur-md ${cardSurface} ${
              shot.aspect === 'tall'
                ? 'md:row-span-2 flex flex-col'
                : shot.aspect === 'wide'
                ? 'md:col-span-2'
                : ''
            }`}
          >
            {shot.src ? (
              <button
                type="button"
                onClick={() => openShotById(shot.id)}
                className={`relative block w-full cursor-zoom-in overflow-hidden bg-[#1e1828]/5 text-left ${
                  shot.aspect === 'tall'
                    ? 'flex-1 min-h-[380px] max-h-[640px] md:max-h-none'
                    : shot.aspect === 'wide'
                    ? 'aspect-[16/10] md:aspect-[21/9]'
                    : 'aspect-[16/10]'
                }`}
                aria-label={`View enlarged screenshot: ${shot.title}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                    shot.objectPosition === 'center' ? 'object-center' : 'object-top'
                  }`}
                />
                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#241D31]/65 text-[#F8F3F3] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>
                {shot.sourceLabel && (
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#241D31]/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E8D8B8] backdrop-blur-md">
                    {shot.sourceLabel}
                  </span>
                )}
              </button>
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 border-b border-dashed border-[#A99BBF]/35 bg-gradient-to-br from-[#30283E]/5 via-[#D9D4E8]/25 to-[#E8CDD6]/25 p-8 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A99BBF]/35 bg-white/50 text-[#6B5A87]">
                  <Camera className="h-5 w-5" />
                </span>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6B5A87]">
                  Screenshot Placeholder
                </p>
                <p className={`max-w-sm text-xs leading-relaxed ${captionColor}`}>
                  {shot.placeholderNote}
                </p>
              </div>
            )}

            <figcaption className="p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <h4 className="font-display text-[22px] font-medium leading-tight">
                  {shot.title}
                </h4>
                <span className={`font-mono text-[10px] tracking-[0.16em] ${metaColor}`}>
                  0{idx + 1}
                </span>
              </div>
              <p className={`mt-2 text-[13.5px] leading-relaxed ${captionColor}`}>
                {shot.caption}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Enlarged Lightbox Viewer */}
      <AnimatePresence>
        {activeIndex !== null && realShots[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#181224]/92 p-4 backdrop-blur-xl md:p-10"
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={realShots[activeIndex].title}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-5 top-5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close image viewer"
            >
              <X className="h-5 w-5" />
            </button>

            {realShots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) =>
                      prev === null ? null : (prev - 1 + realShots.length) % realShots.length
                    );
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 md:left-7"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((prev) =>
                      prev === null ? null : (prev + 1) % realShots.length
                    );
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 md:right-7"
                  aria-label="Next screenshot"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={realShots[activeIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-5xl flex-col items-center gap-4"
            >
              <img
                src={realShots[activeIndex].src}
                alt={realShots[activeIndex].alt}
                className="max-h-[75vh] w-auto rounded-2xl border border-white/15 object-contain shadow-2xl"
              />
              <div className="max-w-2xl text-center">
                <p className="font-display text-2xl text-[#F8F3F3]">
                  {realShots[activeIndex].title}
                </p>
                <p className="mt-1 text-sm text-[#D9D4E8]/80">
                  {realShots[activeIndex].caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
