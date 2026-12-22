import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import PolaroidFrame from './PolaroidFrame';
import { MEMORIES } from '../data/memoriesData';

export default function MemoryGallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(MEMORIES.map((m) => m.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, []);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All') return MEMORIES;
    return MEMORIES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activePhoto =
    activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % filteredPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filteredPhotos.length]);

  return (
    <section
      id="our-memories"
      className="scrapbook-paper scroll-mt-16 border-y border-beige-warm/60 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="font-handwriting text-2xl text-brown-muted">
            Snapshots &amp; smiles
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-brown-dark sm:text-4xl">
            Our Little Memories
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-brown-muted sm:text-base">
            Click any Polaroid to open a larger view and read the memory behind
            it.
          </p>
        </motion.div>

        {/* Category filter pills */}
        {categories.length > 1 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveIndex(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                    isActive
                      ? 'bg-brown text-cream shadow-soft'
                      : 'border border-beige-warm bg-cream text-brown-muted hover:bg-beige'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Polaroid grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {filteredPhotos.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.35) }}
                className="flex justify-center"
              >
                <PolaroidFrame
                  image={item.image}
                  caption={item.caption}
                  date={item.date}
                  placeholderLabel={item.image}
                  rotation={item.rotation ?? 0}
                  onClick={() => setActiveIndex(idx)}
                  className="w-full max-w-xs"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Larger Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brown-dark/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title || activePhoto.caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-beige-warm bg-cream p-5 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-beige text-brown-dark transition-colors hover:bg-blush"
                aria-label="Close memory viewer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Larger Vintage Polaroid Presentation */}
              <div className="mx-auto max-w-md rounded-sm border border-beige-warm/80 bg-white p-3.5 pb-5 shadow-polaroid">
                <div className="flex max-h-[55vh] items-center justify-center overflow-hidden rounded-[2px] bg-beige-light">
                  <img
                    src={activePhoto.image}
                    alt={activePhoto.caption}
                    decoding="async"
                    className="max-h-[55vh] w-full object-contain"
                  />
                </div>
                <p className="mt-4 px-1 text-center font-handwriting text-2xl leading-snug text-brown-dark sm:text-3xl">
                  {activePhoto.caption}
                </p>
              </div>

              {(activePhoto.title || activePhoto.note) && (
                <div className="mt-5 text-center">
                  {activePhoto.title && (
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-brown-muted">
                      <Sparkles className="h-3.5 w-3.5 text-blush-deep" />
                      <span>{activePhoto.title}</span>
                    </div>
                  )}
                  {activePhoto.note && (
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-brown sm:text-base">
                      {activePhoto.note}
                    </p>
                  )}
                </div>
              )}

              {filteredPhotos.length > 1 && (
                <div className="mt-6 flex items-center justify-between border-t border-beige-warm pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) =>
                          (prev - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-beige-warm bg-cream-soft px-4 py-1.5 text-xs font-medium text-brown transition-colors hover:bg-beige sm:text-sm"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>
                  <span className="text-xs font-medium text-brown-muted sm:text-sm">
                    {activeIndex + 1} / {filteredPhotos.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % filteredPhotos.length)
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-beige-warm bg-cream-soft px-4 py-1.5 text-xs font-medium text-brown transition-colors hover:bg-beige sm:text-sm"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
