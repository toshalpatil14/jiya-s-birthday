import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Sparkles, Feather } from 'lucide-react';
import { BIRTHDAY_LETTER } from '../data/scrapbookData';

export default function LetterSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="little-appreciation"
      className="scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="font-handwriting text-2xl text-brown-muted">
            Sealed with warmth
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-brown-dark sm:text-4xl">
            {BIRTHDAY_LETTER.sectionTitle}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Closed Envelope State with Letter-Opening Prompt */
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: 1.04,
                rotateX: 18,
                y: -18,
                transition: { duration: 0.42, ease: 'easeInOut' },
              }}
              transition={{ duration: 0.45 }}
              className="relative mx-auto max-w-xl"
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="paper-texture group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-beige-warm px-6 py-14 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-polaroid focus:outline-none focus:ring-2 focus:ring-blush-deep sm:py-16"
              >
                {/* Decorative envelope flap */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 border-b border-beige-warm/70 bg-beige-light/70 transition-transform duration-300 group-hover:-translate-y-1"
                />

                {/* Wax Seal */}
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  className="relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-blush-deep/50 bg-blush shadow-md"
                >
                  <span className="font-serif text-xl font-bold text-brown-dark">
                    {BIRTHDAY_LETTER.sealText}
                  </span>
                </motion.div>

                <h3 className="font-serif text-2xl font-semibold text-brown-dark">
                  A Handwritten Note for Jiya
                </h3>
                <p className="mt-2 font-handwriting text-xl text-brown-muted">
                  Tap to break the seal &amp; unfold the letter
                </p>

                <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-brown px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-cream transition-colors group-hover:bg-brown-dark">
                  <MailOpen className="h-3.5 w-3.5" />
                  Open Letter
                </span>
              </button>
            </motion.div>
          ) : (
            /* Open Textured Handwritten Stationery Letter */
            <motion.article
              key="open-letter"
              initial={{ opacity: 0, y: 28, scale: 0.96, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="paper-texture relative overflow-hidden rounded-2xl border border-beige-warm shadow-polaroid"
            >
              {/* Subtle stationery left margin line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-7 top-0 hidden w-px bg-blush-deep/30 sm:block md:left-11"
              />

              {/* Subtle ruled paper lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'linear-gradient(to bottom, rgba(217, 197, 176, 0.35) 1px, transparent 1px)',
                  backgroundSize: '100% 42px',
                  backgroundPositionY: '24px',
                }}
              />

              <div className="relative z-10 p-6 sm:p-10 sm:pl-16 md:p-12 md:pl-20">
                <div className="mb-7 flex items-center justify-between border-b border-beige-warm/80 pb-4">
                  <span className="inline-flex items-center gap-2 font-handwriting text-xl text-brown-muted">
                    <Feather className="h-4 w-4 text-blush-deep" />
                    Handwritten Note
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full border border-beige-warm bg-cream px-3.5 py-1 text-xs font-medium text-brown-muted transition-colors hover:bg-beige"
                  >
                    Fold Letter
                  </button>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="font-handwriting text-3xl font-semibold text-brown-dark sm:text-4xl"
                >
                  {BIRTHDAY_LETTER.greeting}
                </motion.p>

                {/* Gradual scroll-triggered handwritten paragraphs */}
                <div className="mt-6 space-y-6">
                  {BIRTHDAY_LETTER.paragraphs.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.45 }}
                      transition={{
                        duration: 0.65,
                        delay: index * 0.08,
                        ease: 'easeOut',
                      }}
                      className="font-handwriting text-2xl leading-[1.65] tracking-[0.01em] text-brown-dark sm:text-[27px] sm:leading-[1.7]"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="mt-10 border-t border-beige-warm/70 pt-6"
                >
                  <div className="flex items-center gap-1.5 text-sm text-brown-muted">
                    <Sparkles className="h-3.5 w-3.5 text-blush-deep" />
                    <span>{BIRTHDAY_LETTER.closing}</span>
                  </div>
                  <p className="mt-1.5 font-handwriting text-3xl font-semibold text-brown-dark sm:text-4xl">
                    {BIRTHDAY_LETTER.signature}
                  </p>
                </motion.div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
