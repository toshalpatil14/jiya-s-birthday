import { motion } from 'framer-motion';
import { Heart, ArrowDown, Mail } from 'lucide-react';
import PolaroidFrame from './PolaroidFrame';
import { SCRAPBOOK_META } from '../data/scrapbookData';

export default function HeroSection() {
  const { birthdayTitle, heroSubtitle, creatorName, creatorAlias, coverPhoto } =
    SCRAPBOOK_META;

  return (
    <section
      id="home"
      className="relative scroll-mt-16 overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16"
    >
      {/* Decorative soft background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-beige-warm/50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Typography & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blush-deep/40 bg-blush-light/80 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-brown-muted shadow-soft">
            <Heart className="h-3.5 w-3.5 fill-blush-deep text-blush-deep" />
            <span>A Personal Birthday Scrapbook</span>
          </div>

          <h1 className="font-serif text-5xl font-semibold leading-[1.08] tracking-tight text-brown-dark sm:text-6xl lg:text-7xl">
            {birthdayTitle}
          </h1>

          <p className="mt-3 font-handwriting text-2xl text-brown-muted sm:text-3xl">
            Curated with love by {creatorName} ({creatorAlias})
          </p>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brown-muted sm:text-lg lg:mx-0">
            {heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#little-appreciation"
              className="inline-flex items-center gap-2 rounded-full bg-brown px-6 py-3 text-sm font-medium text-cream shadow-card transition-all hover:-translate-y-0.5 hover:bg-brown-dark"
            >
              <Mail className="h-4 w-4" />
              Open Your Letter
            </a>
            <a
              href="#our-memories"
              className="inline-flex items-center gap-2 rounded-full border border-beige-warm bg-cream-soft px-6 py-3 text-sm font-medium text-brown transition-all hover:-translate-y-0.5 hover:bg-beige"
            >
              <span>Browse Memories</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right column: Featured Cover Polaroid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5"
        >
          <PolaroidFrame
            image={coverPhoto.image}
            caption={coverPhoto.caption}
            date={coverPhoto.date}
            placeholderLabel={coverPhoto.placeholderLabel}
            rotation={2}
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
