import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import PolaroidFrame from './PolaroidFrame';
import { ONE_LAST_THING } from '../data/scrapbookData';

const CONFETTI_STREAM = [
  { id: 1, x: '8%', delay: 0, duration: 7.5, color: 'bg-blush-deep/65', size: 'h-2.5 w-2.5' },
  { id: 2, x: '18%', delay: 1.4, duration: 8.2, color: 'bg-amber-300/70', size: 'h-2 w-3' },
  { id: 3, x: '30%', delay: 0.6, duration: 7.0, color: 'bg-blush/80', size: 'h-2.5 w-2.5' },
  { id: 4, x: '45%', delay: 2.1, duration: 8.5, color: 'bg-beige-warm', size: 'h-2 w-2.5' },
  { id: 5, x: '62%', delay: 0.9, duration: 7.8, color: 'bg-blush-deep/60', size: 'h-2.5 w-2.5' },
  { id: 6, x: '75%', delay: 1.8, duration: 8.0, color: 'bg-amber-300/65', size: 'h-2 w-3' },
  { id: 7, x: '86%', delay: 0.3, duration: 7.4, color: 'bg-blush/75', size: 'h-2.5 w-2.5' },
  { id: 8, x: '93%', delay: 1.2, duration: 8.6, color: 'bg-beige-warm', size: 'h-2 w-2.5' },
];

const GLOWING_LIGHTS = [
  { id: 1, x: '12%', y: '18%', size: 'h-3 w-3', delay: 0 },
  { id: 2, x: '28%', y: '10%', size: 'h-2.5 w-2.5', delay: 0.7 },
  { id: 3, x: '52%', y: '8%', size: 'h-3 w-3', delay: 1.2 },
  { id: 4, x: '74%', y: '12%', size: 'h-2.5 w-2.5', delay: 0.4 },
  { id: 5, x: '88%', y: '22%', size: 'h-3.5 w-3.5', delay: 1.5 },
];

function FloatingFlower({ className = '', delay = 0 }) {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{
        y: [0, -10, 0],
        rotate: [-4, 4, -4],
      }}
      transition={{
        repeat: Infinity,
        duration: 7,
        delay,
        ease: 'easeInOut',
      }}
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="50" cy="26" rx="11" ry="18" fill="#F2D0D5" fillOpacity="0.65" />
      <ellipse cx="50" cy="74" rx="11" ry="18" fill="#F2D0D5" fillOpacity="0.65" />
      <ellipse cx="26" cy="50" rx="18" ry="11" fill="#EFE4D6" fillOpacity="0.8" />
      <ellipse cx="74" cy="50" rx="18" ry="11" fill="#EFE4D6" fillOpacity="0.8" />
      <circle cx="50" cy="50" r="9" fill="#E5D3BE" />
      <circle cx="50" cy="50" r="4" fill="#9E867B" fillOpacity="0.6" />
    </motion.svg>
  );
}

function SmallCakeIllustration() {
  return (
    <div className="inline-flex flex-col items-center" aria-hidden="true">
      {/* Candle flame */}
      <motion.div
        animate={{ scale: [1, 1.18, 0.95, 1.1, 1], y: [0, -1, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        className="mb-0.5 h-3.5 w-2.5 rounded-full bg-gradient-to-t from-amber-500 via-amber-300 to-yellow-100 shadow-[0_0_10px_rgba(251,191,36,0.8)]"
      />
      {/* Candle */}
      <div className="h-5 w-1.5 rounded-t-sm bg-blush-deep/80" />
      {/* Top frosting */}
      <div className="h-2.5 w-14 rounded-t-lg border border-blush-deep/30 bg-blush" />
      {/* Cake base */}
      <div className="h-6 w-16 rounded-b-lg border-x border-b border-beige-warm bg-beige shadow-soft" />
      {/* Plate */}
      <div className="mt-0.5 h-1.5 w-20 rounded-full bg-beige-warm/80" />
    </div>
  );
}

export default function OneLastThingSection() {
  return (
    <section
      id="one-last-thing"
      className="relative scroll-mt-16 overflow-hidden border-t border-beige-warm/70 bg-gradient-to-b from-cream-soft via-blush-light/40 to-beige-light/70 px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Warm glowing ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-blush/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-amber-100/60 blur-3xl"
      />

      {/* Glowing fairy lights */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {GLOWING_LIGHTS.map((light) => (
          <motion.span
            key={light.id}
            style={{ left: light.x, top: light.y }}
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.3, 0.9] }}
            transition={{
              repeat: Infinity,
              duration: 3.4,
              delay: light.delay,
              ease: 'easeInOut',
            }}
            className={`absolute rounded-full bg-amber-200 shadow-[0_0_14px_rgba(252,211,77,0.85)] ${light.size}`}
          />
        ))}
      </div>

      {/* Subtle drifting confetti */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {CONFETTI_STREAM.map((piece) => (
          <motion.span
            key={piece.id}
            style={{ left: piece.x, top: '-5%' }}
            animate={{
              y: ['0vh', '95vh'],
              x: [0, 14, -12, 8, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.75, 0.75, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: piece.duration,
              delay: piece.delay,
              ease: 'linear',
            }}
            className={`absolute rounded-sm ${piece.size} ${piece.color}`}
          />
        ))}
      </div>

      {/* Floating flowers */}
      <FloatingFlower
        delay={0.2}
        className="pointer-events-none absolute -left-4 bottom-12 h-24 w-24 opacity-75 sm:left-6 sm:h-32 sm:w-32"
      />
      <FloatingFlower
        delay={1.1}
        className="pointer-events-none absolute -right-4 top-16 h-24 w-24 opacity-75 sm:right-8 sm:h-32 sm:w-32"
      />

      {/* Main Celebration Content */}
      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="scrapbook-paper rounded-3xl border border-beige-warm/90 p-7 shadow-polaroid sm:p-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left: Celebratory Heading & Message */}
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="mb-4 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blush-light px-3.5 py-1 text-xs font-medium uppercase tracking-widest text-brown-dark">
                  <Sparkles className="h-3.5 w-3.5 text-blush-deep" />
                  {ONE_LAST_THING.badge}
                </span>
                <SmallCakeIllustration />
              </div>

              <h2 className="font-serif text-4xl font-semibold leading-tight text-brown-dark sm:text-5xl">
                {ONE_LAST_THING.heading}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-brown sm:text-lg">
                {ONE_LAST_THING.paragraphs.map((line, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="mt-6 font-handwriting text-3xl font-bold text-brown-dark sm:text-4xl"
              >
                {ONE_LAST_THING.highlightLine}
              </motion.p>

              <div className="mt-8 border-t border-beige-warm/80 pt-5">
                <p className="flex items-center justify-center gap-1.5 text-sm text-brown-muted lg:justify-start">
                  <Heart className="h-3.5 w-3.5 fill-blush-deep text-blush-deep" />
                  <span>{ONE_LAST_THING.signOff}</span>
                </p>
                <p className="mt-1 font-handwriting text-3xl text-brown-dark">
                  {ONE_LAST_THING.signature}
                </p>
              </div>
            </div>

            {/* Right: Elegant Final Photograph Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mx-auto w-full max-w-xs lg:col-span-5"
            >
              <PolaroidFrame
                image={ONE_LAST_THING.finalPhoto.image}
                caption={ONE_LAST_THING.finalPhoto.caption}
                date={ONE_LAST_THING.finalPhoto.date}
                placeholderLabel={ONE_LAST_THING.finalPhoto.image}
                rotation={2}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
