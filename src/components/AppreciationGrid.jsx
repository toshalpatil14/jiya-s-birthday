import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { APPRECIATION_NOTES } from '../data/scrapbookData';

export default function AppreciationGrid() {
  const [revealedIds, setRevealedIds] = useState([]);

  const toggleCard = (id) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allRevealed = revealedIds.length === APPRECIATION_NOTES.length;

  const handleToggleAll = () => {
    if (allRevealed) {
      setRevealedIds([]);
    } else {
      setRevealedIds(APPRECIATION_NOTES.map((item) => item.id));
    }
  };

  return (
    <section
      id="things-about-you"
      className="scroll-mt-16 border-y border-beige-warm/60 bg-beige-light/60 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="font-handwriting text-2xl text-brown-muted">
            Little reminders
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-brown-dark sm:text-4xl">
            Things About You
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-brown-muted sm:text-base">
            Tap each note card to open a quiet thank-you for the light you bring
            into every room.
          </p>

          <button
            type="button"
            onClick={handleToggleAll}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-beige-warm bg-cream px-4 py-1.5 text-xs font-medium text-brown transition-colors hover:bg-blush-light"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {allRevealed ? 'Close All Notes' : 'Reveal All Notes'}
          </button>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {APPRECIATION_NOTES.map((note, idx) => {
            const isRevealed = revealedIds.includes(note.id);
            return (
              <motion.button
                key={note.id}
                type="button"
                onClick={() => toggleCard(note.id)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`group relative flex min-h-[195px] flex-col justify-between rounded-2xl border p-6 text-left transition-all focus:outline-none focus:ring-2 focus:ring-blush-deep ${
                  isRevealed
                    ? 'border-blush-deep/50 bg-cream shadow-polaroid'
                    : 'border-beige-warm bg-cream-soft shadow-card hover:bg-cream'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl" aria-hidden="true">
                    {note.emoji}
                  </span>
                  <Heart
                    className={`h-4 w-4 transition-colors ${
                      isRevealed
                        ? 'fill-blush-deep text-blush-deep'
                        : 'text-brown-light group-hover:text-blush-deep'
                    }`}
                  />
                </div>

                {!isRevealed ? (
                  <div className="my-auto pt-3">
                    <h3 className="font-serif text-2xl font-semibold text-brown-dark">
                      {note.frontTitle}
                    </h3>
                    <p className="mt-2 font-handwriting text-lg text-brown-muted">
                      Tap to read note →
                    </p>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="my-auto pt-3"
                  >
                    <h3 className="font-serif text-lg font-semibold text-brown-dark">
                      {note.frontTitle}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-brown">
                      {note.backText}
                    </p>
                  </motion.div>
                )}

                <div className="mt-3 text-[11px] font-medium uppercase tracking-wider text-brown-light">
                  {isRevealed ? 'Tap to fold' : 'Note #' + (idx + 1)}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
