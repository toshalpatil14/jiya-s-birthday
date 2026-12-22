import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { TIMELINE_MOMENTS } from '../data/scrapbookData';

export default function TimelineSection() {
  return (
    <section id="timeline" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="font-handwriting text-2xl text-brown-muted">
            Chapters of us
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-brown-dark sm:text-4xl">
            Little Moments That Made Our Friendship
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical dashed scrapbook line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-px border-l-2 border-dashed border-blush-deep/50 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {TIMELINE_MOMENTS.map((moment, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={moment.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`relative flex flex-col pl-14 md:flex-row md:items-center md:pl-0 ${
                    isEven ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-cream bg-blush shadow-soft md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                    <Sparkles className="h-3 w-3 text-brown-dark" />
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full rounded-2xl border border-beige-warm bg-cream-soft p-6 shadow-card md:w-[45%] ${
                      isEven ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-blush-light px-3 py-0.5 text-xs font-medium text-brown-dark">
                        {moment.badge}
                      </span>
                      <span className="font-handwriting text-lg text-brown-muted">
                        {moment.accent}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-brown-dark">
                      {moment.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brown-muted sm:text-base">
                      {moment.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
