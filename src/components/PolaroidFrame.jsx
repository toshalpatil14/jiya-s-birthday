import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

/**
 * Reusable Polaroid-style photo frame with washi tape and graceful fallback
 * when a local photo has not yet been placed in `public/photos/`.
 */
export default function PolaroidFrame({
  image,
  caption,
  date,
  placeholderLabel = 'Add photo here',
  rotation = 0,
  onClick,
  showTape = true,
  priority = false,
  className = '',
}) {
  const [imgError, setImgError] = useState(false);

  const Wrapper = onClick ? motion.button : motion.div;

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      whileHover={{ y: -6, rotate: 0, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{ rotate: `${rotation}deg` }}
      className={`group relative flex flex-col rounded-sm border border-beige-warm/80 bg-white p-3 pb-5 text-left shadow-polaroid transition-shadow hover:shadow-xl ${
        showTape ? 'washi-tape' : ''
      } ${onClick ? 'cursor-pointer focus:outline-none focus:ring-2 focus:ring-blush-deep' : ''} ${className}`}
    >
      <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[2px] bg-beige-light">
        {!imgError && image ? (
          <img
            src={image}
            alt={caption || 'Scrapbook memory'}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cream-soft via-beige-light to-blush-light/60 p-4 text-center">
            <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-brown-muted shadow-soft">
              <Camera className="h-5 w-5" />
            </div>
            <p className="font-handwriting text-lg text-brown">
              Your photo goes here
            </p>
            <p className="mt-1 rounded-full bg-white/70 px-2.5 py-0.5 text-[11px] font-medium text-brown-muted">
              {placeholderLabel}
            </p>
          </div>
        )}

        {date && (
          <span className="absolute bottom-2 right-2 rounded-full bg-cream/90 px-2.5 py-0.5 text-[11px] font-medium text-brown-muted shadow-sm backdrop-blur-sm">
            {date}
          </span>
        )}
      </div>

      {caption && (
        <p className="mt-3 px-1 font-handwriting text-xl leading-snug text-brown-dark">
          {caption}
        </p>
      )}
    </Wrapper>
  );
}
