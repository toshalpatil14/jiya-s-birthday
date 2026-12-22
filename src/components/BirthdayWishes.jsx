import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flame, Wind, Gift, RefreshCw, ArrowRight } from 'lucide-react';
import { BIRTHDAY_WISHES } from '../data/scrapbookData';

const CONFETTI_PIECES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: (i % 6) * 44 - 110 + (i % 2 === 0 ? 10 : -10),
  y: -70 - (i % 4) * 28,
  rotate: (i * 47) % 360,
  color:
    i % 3 === 0
      ? 'bg-blush-deep'
      : i % 3 === 1
        ? 'bg-beige-warm'
        : 'bg-blush',
}));

export default function BirthdayWishes() {
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [wishIndex, setWishIndex] = useState(0);

  const allBlownOut = candlesLit.every((lit) => !lit);

  const toggleCandle = (idx) => {
    setCandlesLit((prev) => prev.map((lit, i) => (i === idx ? !lit : lit)));
  };

  const blowAllCandles = () => {
    setCandlesLit([false, false, false]);
  };

  const relightCandles = () => {
    setCandlesLit([true, true, true]);
  };

  const nextWish = () => {
    setWishIndex((prev) => (prev + 1) % BIRTHDAY_WISHES.length);
  };

  return (
    <section id="a-wish-for-you" className="scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="font-handwriting text-2xl text-brown-muted">
            Make a birthday wish
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-brown-dark sm:text-4xl">
            A Wish For You
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Interactive Birthday Cake Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-beige-warm bg-cream-soft p-7 text-center shadow-card sm:p-9"
          >
            {/* Confetti burst when all candles are blown out */}
            <AnimatePresence>
              {allBlownOut && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-28 z-20"
                >
                  {CONFETTI_PIECES.map((piece) => (
                    <motion.span
                      key={piece.id}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0.5, rotate: 0 }}
                      animate={{
                        opacity: [1, 1, 0],
                        x: piece.x,
                        y: piece.y,
                        scale: [0.8, 1.15, 0.7],
                        rotate: piece.rotate,
                      }}
                      transition={{ duration: 1.4, ease: 'easeOut' }}
                      className={`absolute h-2.5 w-2.5 rounded-sm ${piece.color}`}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            <div>
              <p className="font-handwriting text-2xl text-brown-muted">
                {allBlownOut
                  ? 'Wish sent into the universe ✨'
                  : 'Close your eyes & tap the candles'}
              </p>
            </div>

            {/* Minimal Illustrated Scrapbook Cake */}
            <div className="my-8 flex flex-col items-center">
              {/* Candles */}
              <div className="flex items-end gap-6">
                {candlesLit.map((isLit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleCandle(idx)}
                    className="group flex flex-col items-center focus:outline-none"
                    aria-label={
                      isLit
                        ? `Blow out candle ${idx + 1}`
                        : `Relight candle ${idx + 1}`
                    }
                  >
                    <div className="relative mb-1 flex h-7 w-6 items-center justify-center">
                      {isLit ? (
                        <motion.div
                          animate={{
                            scale: [1, 1.15, 0.96, 1.08, 1],
                            rotate: [-2, 3, -3, 2, 0],
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.6,
                            delay: idx * 0.2,
                          }}
                          className="text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.7)]"
                        >
                          <Flame className="h-6 w-6 fill-amber-400 text-amber-500" />
                        </motion.div>
                      ) : (
                        <motion.span
                          initial={{ opacity: 0.7, y: 4 }}
                          animate={{ opacity: 0, y: -12 }}
                          transition={{ duration: 0.8 }}
                          className="text-xs text-brown-light"
                        >
                          ~
                        </motion.span>
                      )}
                    </div>
                    <div className="h-12 w-3 rounded-t-full border border-blush-deep/40 bg-gradient-to-b from-blush-light to-blush shadow-sm transition-transform group-hover:scale-105" />
                  </button>
                ))}
              </div>

              {/* Cake Top Frosting */}
              <div className="h-5 w-48 rounded-t-2xl border border-blush-deep/30 bg-blush shadow-sm sm:w-56" />
              {/* Cake Body */}
              <div className="flex h-16 w-48 items-center justify-center rounded-b-xl border-x border-b border-beige-warm bg-beige sm:w-56">
                <span className="font-handwriting text-xl text-brown-dark">
                  Happy Birthday Jiya
                </span>
              </div>
              {/* Cake Plate */}
              <div className="mt-1 h-2.5 w-60 rounded-full bg-beige-warm/80 shadow-soft sm:w-64" />
            </div>

            <div>
              {!allBlownOut ? (
                <button
                  type="button"
                  onClick={blowAllCandles}
                  className="inline-flex items-center gap-2 rounded-full bg-brown px-5 py-2.5 text-sm font-medium text-cream shadow-soft transition-all hover:bg-brown-dark"
                >
                  <Wind className="h-4 w-4" />
                  Make a Wish &amp; Blow Out Candles
                </button>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-brown">
                    May every single wish you made today come true, Jiya!
                  </p>
                  <button
                    type="button"
                    onClick={relightCandles}
                    className="inline-flex items-center gap-1.5 rounded-full border border-beige-warm bg-cream px-4 py-1.5 text-xs font-medium text-brown-muted transition-colors hover:bg-beige"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Relight Candles
                  </button>
                </div>
              )}
            </div>
          </motion.div>

          {/* 14 Wishes Card Deck */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between rounded-2xl border border-beige-warm bg-gradient-to-br from-cream via-cream-soft to-blush-light/40 p-7 shadow-card sm:p-9"
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full bg-blush-light px-3.5 py-1 text-xs font-medium text-brown-dark">
                <Gift className="h-3.5 w-3.5 text-blush-deep" />
                <span>
                  Wish {wishIndex + 1} of {BIRTHDAY_WISHES.length}
                </span>
              </div>
              <Sparkles className="h-5 w-5 text-blush-deep" />
            </div>

            <div className="my-8 min-h-[130px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={wishIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="font-serif text-2xl font-medium leading-snug text-brown-dark sm:text-3xl"
                >
                  “{BIRTHDAY_WISHES[wishIndex]}”
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-beige-warm/70 pt-5">
              <span className="font-handwriting text-xl text-brown-muted">
                From Dear 14
              </span>
              <button
                type="button"
                onClick={nextWish}
                className="inline-flex items-center gap-2 rounded-full bg-blush px-5 py-2.5 text-sm font-medium text-brown-dark shadow-soft transition-all hover:bg-blush-deep hover:text-white"
              >
                <span>Next Wish</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
