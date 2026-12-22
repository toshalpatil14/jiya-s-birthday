import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Smile } from 'lucide-react';
import { INSIDE_JOKES } from '../data/scrapbookData';

function StickyNoteCard({ joke, index }) {
  const [popped, setPopped] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    setPopped((prev) => !prev);
    setClickCount((c) => c + 1);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      initial={{ opacity: 0, y: 24, rotate: joke.rotation }}
      whileInView={{ opacity: 1, y: 0, rotate: joke.rotation }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{
        y: -8,
        rotate: 0,
        scale: 1.03,
        transition: { type: 'spring', stiffness: 320, damping: 18 },
      }}
      whileTap={{ scale: 0.96, rotate: joke.rotation * -1 }}
      animate={
        popped
          ? {
              rotate: [joke.rotation, -3, 3, 0],
              scale: [1, 1.06, 1.02],
              transition: { duration: 0.4 },
            }
          : { rotate: joke.rotation, scale: 1 }
      }
      className={`group relative flex min-h-[210px] w-full flex-col justify-between rounded-sm border p-6 pt-8 text-left shadow-polaroid transition-shadow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blush-deep ${joke.colorClass}`}
    >
      {/* Washi tape strip at top */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 border-x-2 border-dashed border-white/60 shadow-sm ${joke.tapeClass}`}
      />

      {/* Little click-pop sparkle burst */}
      <AnimatePresence>
        {clickCount > 0 && popped && (
          <motion.span
            key={clickCount}
            initial={{ opacity: 1, scale: 0.5, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -26 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="pointer-events-none absolute right-4 top-4 text-xl"
            aria-hidden="true"
          >
            {joke.sticker}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Top Tag & Sticker */}
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-brown-muted">
          {joke.tag}
        </span>
        <span
          className="text-xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
          aria-hidden="true"
        >
          {joke.sticker}
        </span>
      </div>

      {/* Main Handwritten Joke Phrase */}
      <div className="my-4">
        <p className="font-handwriting text-3xl font-bold leading-snug text-brown-dark">
          “{joke.phrase}”
        </p>
      </div>

      {/* Interactive Reaction / Tap Prompt */}
      <div className="min-h-[28px] border-t border-brown/10 pt-2.5">
        <AnimatePresence mode="wait">
          {popped ? (
            <motion.p
              key="reaction"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="flex items-center gap-1.5 text-xs font-medium text-brown sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-blush-deep" />
              <span>{joke.reaction}</span>
            </motion.p>
          ) : (
            <motion.p
              key="prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-handwriting text-lg text-brown-muted"
            >
              Tap sticky note →
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle folded sticky-note corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 bg-gradient-to-tl from-black/10 to-transparent"
        style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
      />
    </motion.button>
  );
}

export default function InsideJokesSection() {
  return (
    <section
      id="inside-jokes"
      className="scroll-mt-16 border-y border-beige-warm/60 bg-gradient-to-b from-cream-soft via-beige-light/70 to-cream-soft px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-beige-warm bg-cream px-3.5 py-1 text-xs font-medium text-brown-muted shadow-soft">
            <Smile className="h-3.5 w-3.5 text-blush-deep" />
            <span>Scrapbook Pinboard</span>
          </div>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-brown-dark sm:text-4xl">
            Our Little Inside Jokes
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-brown-muted sm:text-base">
            Tap any sticky note for a little reaction—because some lines live
            rent-free in our friendship forever.
          </p>
        </motion.div>

        {/* Sticky Notes Board */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {INSIDE_JOKES.map((joke, idx) => (
            <StickyNoteCard key={joke.id} joke={joke} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
