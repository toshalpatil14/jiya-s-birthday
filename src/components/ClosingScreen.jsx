import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import PolaroidFrame from './PolaroidFrame';

export default function ClosingScreen() {
  return (
    <section
      aria-label="Closing scrapbook page"
      className="paper-texture relative overflow-hidden border-t border-beige-warm/70 px-4 py-24 sm:px-6 sm:py-32"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        {/* Small animated heart */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
          className="mb-8 flex h-11 w-11 items-center justify-center rounded-full border border-blush-deep/30 bg-cream shadow-soft"
          aria-hidden="true"
        >
          <Heart className="h-5 w-5 fill-blush-deep text-blush-deep" />
        </motion.div>

        {/* Minimal Polaroid Photograph */}
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: -2 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-12 w-full max-w-[260px] sm:max-w-[280px]"
        >
          <PolaroidFrame
            image="/images/memory-14.jpeg"
            caption="Always a favourite memory ♡"
            placeholderLabel="/images/memory-14.jpeg"
            rotation={-2}
          />
        </motion.div>

        {/* Closing Scrapbook Words */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}
          className="space-y-5"
        >
          <p className="font-serif text-2xl italic leading-relaxed text-brown-dark sm:text-3xl">
            Some people make ordinary moments a little more memorable.
          </p>

          <p className="font-serif text-xl font-medium text-brown sm:text-2xl">
            Glad our paths crossed, Jiya.
          </p>

          <p className="mx-auto max-w-md text-base leading-relaxed text-brown-muted sm:text-lg">
            Keep smiling. Keep shining. And NEVER lose the craziness.
          </p>
        </motion.div>

        {/* Peaceful Signature */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 border-t border-beige-warm/80 pt-7"
        >
          <p className="text-sm text-brown-muted">With love,</p>
          <p className="mt-2 font-handwriting text-4xl font-semibold text-brown-dark">
            Toshal
          </p>
          <p className="mt-0.5 font-handwriting text-2xl text-brown-muted">
            Dear 14 ♡
          </p>
        </motion.div>
      </div>
    </section>
  );
}
