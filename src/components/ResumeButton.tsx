import { Download, ArrowUpRight } from 'lucide-react';

interface ResumeButtonProps {
  variant?: 'nav' | 'primary' | 'dark' | 'ghost';
  label?: string;
  className?: string;
  showOpenHint?: boolean;
}

/**
 * Reusable action linked directly to /resume.pdf (served from public/resume.pdf).
 */
export function ResumeButton({
  variant = 'primary',
  label = 'Download Resume',
  className = '',
  showOpenHint = false,
}: ResumeButtonProps) {
  const styles: Record<NonNullable<ResumeButtonProps['variant']>, string> = {
    nav: 'inline-flex items-center gap-2 rounded-full border border-[#A99BBF]/45 bg-[#30283E] px-4 py-2 text-[13px] font-medium tracking-[0.02em] text-[#F8F3F3] transition-all duration-300 hover:bg-[#3f3454] hover:border-[#D9C398]/70 hover:shadow-[0_6px_24px_rgba(48,40,62,0.18)]',
    primary:
      'inline-flex items-center gap-2.5 rounded-full border border-[#30283E]/15 bg-[#FBF7F4]/85 px-6 py-3 text-sm font-medium text-[#30283E] backdrop-blur-md transition-all duration-300 hover:border-[#A99BBF] hover:bg-white hover:shadow-[0_10px_30px_rgba(48,40,62,0.08)]',
    dark: 'inline-flex items-center gap-2.5 rounded-full border border-[#D9C398]/45 bg-[#F8F3F3] px-6 py-3 text-sm font-medium text-[#30283E] transition-all duration-300 hover:bg-white hover:shadow-[0_12px_32px_rgba(217,195,152,0.22)]',
    ghost:
      'inline-flex items-center gap-2 text-sm font-medium text-[#30283E] border-b border-[#D9C398]/80 pb-0.5 transition-colors hover:text-[#6B5A87]',
  };

  return (
    <a
      href="/resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      download="Pranjali_Gitte_Resume.pdf"
      className={`${styles[variant]} ${className}`}
    >
      <Download className="h-3.5 w-3.5 shrink-0" />
      <span>{label}</span>
      {showOpenHint && <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />}
    </a>
  );
}
