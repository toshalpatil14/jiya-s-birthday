import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'our-memories', label: 'Our Memories', href: '#our-memories' },
  { id: 'things-about-you', label: 'Things About You', href: '#things-about-you' },
  {
    id: 'little-appreciation',
    label: 'Little Appreciation',
    href: '#little-appreciation',
  },
  { id: 'inside-jokes', label: 'Inside Jokes', href: '#inside-jokes' },
  { id: 'a-wish-for-you', label: 'A Wish For You', href: '#a-wish-for-you' },
  { id: 'one-last-thing', label: 'One Last Thing', href: '#one-last-thing' },
];

export default function Navbar({ activeSection = 'home' }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    if (wasMobileOpen) {
      setTimeout(scrollToTarget, 160);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-beige-warm/70 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group flex shrink-0 items-center gap-2 text-brown-dark transition-colors hover:text-brown-muted"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush/60 text-brown-dark transition-transform group-hover:rotate-12">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-xl font-semibold tracking-tight">
              For Jiya
            </span>
            <span className="font-handwriting text-lg text-brown-muted">
              by Dear 14
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors xl:text-sm ${
                  isActive
                    ? 'text-brown-dark'
                    : 'text-brown-muted hover:text-brown-dark'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-blush/55"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile / Tablet menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-beige-warm bg-cream-soft text-brown lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile / Tablet drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-beige-warm/60 bg-cream-soft lg:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col space-y-1 px-4 py-3">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blush/50 text-brown-dark'
                        : 'text-brown hover:bg-beige/60'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
