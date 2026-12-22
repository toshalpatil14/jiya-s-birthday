import { motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { GOING_PLACES } from '../data/scrapbookData';

const DREAMY_STARS = [
  { id: 1, x: '8%', y: '16%', size: 12, delay: 0, duration: 4.5 },
  { id: 2, x: '90%', y: '14%', size: 14, delay: 0.7, duration: 5.2 },
  { id: 3, x: '14%', y: '80%', size: 11, delay: 1.3, duration: 4.8 },
  { id: 4, x: '85%', y: '78%', size: 13, delay: 0.4, duration: 5.6 },
  { id: 5, x: '24%', y: '34%', size: 9, delay: 1.8, duration: 4.2 },
  { id: 6, x: '76%', y: '38%', size: 10, delay: 1.0, duration: 5.0 },
  { id: 7, x: '50%', y: '8%', size: 11, delay: 0.9, duration: 4.6 },
  { id: 8, x: '64%', y: '88%', size: 10, delay: 1.5, duration: 5.4 },
];

export default function GoingPlacesSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream via-blush-light/45 to-cream-soft px-4 py-20 sm:px-6 sm:py-28">
      {/* Soft dreamy glowing orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blush/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 h-80 w-80 translate-x-1/2 rounded-full bg-beige-warm/50 blur-3xl"
      />

      {/* Subtle twinkling stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {DREAMY_STARS.map((star) => (
          <motion.div
            key={star.id}
            style={{ left: star.x, top: star.y }}
            animate={{
              opacity: [0.2, 0.85, 0.2],
              scale: [0.85, 1.2, 0.85],
              rotate: [0, 15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: star.duration,
              delay: star.delay,
              ease: 'easeInOut',
            }}
            className="absolute text-blush-deep/75"
          >
            <Star
              style={{ width: star.size, height: star.size }}
              className="fill-blush/70"
            />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blush-deep/30 bg-cream/85 px-4 py-1 text-xs font-medium uppercase tracking-widest text-brown-muted shadow-soft backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-blush-deep" />
            <span>{GOING_PLACES.subtitle}</span>
          </div>

          <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-brown-dark sm:text-5xl">
            {GOING_PLACES.title}
          </h2>
        </motion.div>

        {/* Dreamy Glassmorphic Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 rounded-3xl border border-beige-warm/80 bg-cream/80 p-7 shadow-polaroid backdrop-blur-md sm:p-11 md:p-12"
        >
          <div className="space-y-5 text-center sm:space-y-6">
            {GOING_PLACES.paragraphs.map((text, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.06,
                  ease: 'easeOut',
                }}
                className={
                  idx === 0 || idx === 3
                    ? 'font-serif text-xl font-medium italic leading-relaxed text-brown-dark sm:text-2xl'
                    : 'text-base leading-relaxed text-brown sm:text-[17px]'
                }
              >
                {text}
              </motion.p>
            ))}

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="pt-4 font-handwriting text-2xl font-semibold text-brown-dark sm:text-3xl"
            >
              {GOING_PLACES.closingLine}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
