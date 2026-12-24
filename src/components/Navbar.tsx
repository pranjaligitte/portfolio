import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { CelestialOrbit } from './CelestialOrbit';
import { ResumeButton } from './ResumeButton';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', hash: '#home' },
  { id: 'work', label: 'Work', hash: '#work' },
  { id: 'skills', label: 'Skills', hash: '#skills' },
  { id: 'contact', label: 'Contact', hash: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [overDark, setOverDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (!isHome) {
        setOverDark(location.pathname.includes('autonomous-ai-qa'));
        return;
      }

      const workEl = document.getElementById('work');
      if (workEl) {
        const rect = workEl.getBoundingClientRect();
        setOverDark(rect.top < 84 && rect.bottom > 84);
      } else {
        setOverDark(false);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome, location.pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection('work');
      return;
    }

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHome]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/');
    setTimeout(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const navBg = !scrolled
    ? 'bg-transparent border-transparent'
    : overDark
    ? 'bg-[#30283E]/78 border-[#D9D4E8]/12 backdrop-blur-xl shadow-[0_10px_40px_rgba(18,12,28,0.28)]'
    : 'bg-[#F8F3F3]/80 border-[#A99BBF]/20 backdrop-blur-xl shadow-[0_8px_30px_rgba(48,40,62,0.06)]';

  const textPrimary = overDark ? 'text-[#F8F3F3]' : 'text-[#30283E]';
  const textMuted = overDark ? 'text-[#D9D4E8]/75 hover:text-[#F8F3F3]' : 'text-[#5E536E] hover:text-[#30283E]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ${navBg}`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:px-10">
        {/* Minimal Logo */}
        <Link
          to="/"
          onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`group flex items-center gap-3 transition-colors duration-300 ${textPrimary}`}
          aria-label="Pranjali Gitte — Home"
        >
          <CelestialOrbit
            size={30}
            tone={overDark ? 'light' : 'dark'}
            className="transition-transform duration-700 group-hover:rotate-12"
          />
          <span className="font-display text-[22px] font-medium tracking-[0.02em] leading-none">
            Pranjali Gitte
          </span>
        </Link>

        {/* Desktop Nav — Exactly 5 destinations: Home, Work, Skills, Contact, Resume */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-[13.5px] font-normal tracking-[0.03em] transition-colors duration-300 cursor-pointer ${
                  isActive ? textPrimary : textMuted
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-orbit"
                    className={`absolute -bottom-1 left-0 right-0 h-[1.5px] rounded-full ${
                      overDark
                        ? 'bg-gradient-to-r from-[#D9C398] to-[#E8CDD6]'
                        : 'bg-gradient-to-r from-[#A99BBF] to-[#D9C398]'
                    }`}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
          <ResumeButton
            variant={overDark ? 'dark' : 'nav'}
            label="Resume"
            className={overDark ? '!py-2 !px-4 !text-[13px]' : ''}
          />
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors ${
            overDark
              ? 'border-[#D9D4E8]/25 text-[#F8F3F3]'
              : 'border-[#A99BBF]/35 text-[#30283E]'
          }`}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-b border-[#A99BBF]/25 bg-[#F8F3F3]/95 backdrop-blur-2xl px-6 pb-8 pt-4 shadow-xl"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between border-b border-[#A99BBF]/18 py-3.5 text-left font-display text-2xl transition-colors ${
                    activeSection === item.id ? 'text-[#30283E] font-medium' : 'text-[#5E536E]'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeSection === item.id && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D9C398]" />
                  )}
                </button>
              ))}
              <div className="pt-5">
                <ResumeButton variant="nav" label="Resume (PDF)" className="w-full justify-center py-3" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
