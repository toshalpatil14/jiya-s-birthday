import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';

/**
 * Subtle floating heart accent and a clean Back-to-Top button
 * that appears smoothly once the user scrolls down.
 */
export default function FloatingDecorations() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Small subtle floating heart decoration */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0], rotate: [-4, 4, -4] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
        className="pointer-events-none fixed bottom-20 left-4 z-30 hidden opacity-55 sm:block lg:left-7"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-blush-deep/30 bg-cream/80 shadow-soft backdrop-blur-sm">
          <Heart className="h-4 w-4 fill-blush-deep/60 text-blush-deep" />
        </div>
      </motion.div>

      {/* Back-to-top button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.25 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-beige-warm bg-cream/95 text-brown-dark shadow-card backdrop-blur-sm transition-colors hover:bg-blush-light focus:outline-none focus:ring-2 focus:ring-blush-deep"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
