import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const FLOATING_ELEMENTS = [
  { id: 1, type: 'heart', x: '10%', y: '18%', size: 14, delay: 0, duration: 6.5 },
  { id: 2, type: 'sparkle', x: '84%', y: '16%', size: 15, delay: 0.8, duration: 5.8 },
  { id: 3, type: 'heart', x: '18%', y: '76%', size: 12, delay: 1.4, duration: 7.2 },
  { id: 4, type: 'sparkle', x: '88%', y: '72%', size: 14, delay: 0.4, duration: 6.2 },
  { id: 5, type: 'heart', x: '76%', y: '34%', size: 11, delay: 2.1, duration: 7.5 },
  { id: 6, type: 'sparkle', x: '22%', y: '36%', size: 12, delay: 1.1, duration: 6.8 },
  { id: 7, type: 'heart', x: '50%', y: '10%', size: 12, delay: 1.7, duration: 7.0 },
];

function DelicateFlower({ className = '', delay = 0 }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
      animate={{
        opacity: 0.75,
        scale: 1,
        rotate: [-3, 3, -3],
      }}
      transition={{
        opacity: { duration: 1.2, delay },
        scale: { duration: 1.2, delay },
        rotate: {
          repeat: Infinity,
          duration: 8,
          ease: 'easeInOut',
          delay,
        },
      }}
      className={className}
      aria-hidden="true"
    >
      {/* Soft petals */}
      <ellipse
        cx="60"
        cy="34"
        rx="14"
        ry="22"
        fill="#F2D0D5"
        fillOpacity="0.55"
      />
      <ellipse
        cx="60"
        cy="86"
        rx="14"
        ry="22"
        fill="#F2D0D5"
        fillOpacity="0.55"
      />
      <ellipse
        cx="34"
        cy="60"
        rx="22"
        ry="14"
        fill="#EFE4D6"
        fillOpacity="0.75"
      />
      <ellipse
        cx="86"
        cy="60"
        rx="22"
        ry="14"
        fill="#EFE4D6"
        fillOpacity="0.75"
      />
      <ellipse
        cx="41"
        cy="41"
        rx="13"
        ry="20"
        transform="rotate(-45 41 41)"
        fill="#F9E8EB"
        fillOpacity="0.8"
      />
      <ellipse
        cx="79"
        cy="79"
        rx="13"
        ry="20"
        transform="rotate(-45 79 79)"
        fill="#F9E8EB"
        fillOpacity="0.8"
      />
      <ellipse
        cx="79"
        cy="41"
        rx="13"
        ry="20"
        transform="rotate(45 79 41)"
        fill="#F2D0D5"
        fillOpacity="0.45"
      />
      <ellipse
        cx="41"
        cy="79"
        rx="13"
        ry="20"
        transform="rotate(45 41 79)"
        fill="#F2D0D5"
        fillOpacity="0.45"
      />
      {/* Flower center */}
      <circle cx="60" cy="60" r="10" fill="#E5D3BE" />
      <circle cx="60" cy="60" r="5" fill="#9E867B" fillOpacity="0.65" />
    </motion.svg>
  );
}

function HandmadeEnvelopeIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.92 }}
      animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
      transition={{
        opacity: { duration: 0.8, delay: 0.25 },
        scale: { duration: 0.8, delay: 0.25 },
        y: { repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 0.6 },
      }}
      className="relative mx-auto mb-7 flex h-24 w-28 items-center justify-center"
      aria-hidden="true"
    >
      {/* Subtle warm glow behind envelope */}
      <div className="absolute inset-2 rounded-full bg-blush/40 blur-xl" />

      <svg
        viewBox="0 0 120 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full drop-shadow-[0_8px_18px_rgba(92,71,61,0.12)]"
      >
        {/* Envelope body */}
        <rect
          x="10"
          y="22"
          width="100"
          height="64"
          rx="8"
          fill="#FAF3EA"
          stroke="#D9C5B0"
          strokeWidth="2"
        />
        {/* Inner letter peeking */}
        <path
          d="M22 26C22 22.6863 24.6863 20 28 20H92C95.3137 20 98 22.6863 98 26V42H22V26Z"
          fill="#FFFFFF"
          stroke="#EFE4D6"
          strokeWidth="1.5"
        />
        {/* Little handwritten lines on peeking card */}
        <line
          x1="36"
          y1="28"
          x2="84"
          y2="28"
          stroke="#D99CA5"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        {/* Envelope left & right folds */}
        <path
          d="M11 24L60 58L109 24"
          stroke="#E5D3BE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 84L44 54"
          stroke="#E5D3BE"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M109 84L76 54"
          stroke="#E5D3BE"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Blush wax seal */}
        <circle
          cx="60"
          cy="56"
          r="11"
          fill="#F2D0D5"
          stroke="#D99CA5"
          strokeWidth="1.5"
        />
        {/* Tiny heart inside wax seal */}
        <path
          d="M60 60.5C60 60.5 54.5 57.1 54.5 53.9C54.5 52.3 55.7 51.2 57.1 51.2C58.2 51.2 59.3 51.9 60 52.9C60.7 51.9 61.8 51.2 62.9 51.2C64.3 51.2 65.5 52.3 65.5 53.9C65.5 57.1 60 60.5 60 60.5Z"
          fill="#5C473D"
        />
      </svg>
    </motion.div>
  );
}

export default function OpeningScreen({ onEnter }) {
  return (
    <motion.div
      key="opening-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(4px)' }}
      transition={{ duration: 0.75, ease: 'easeInOut' }}
      className="paper-texture relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-cream px-5 py-12"
    >
      {/* Soft ambient radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/4 h-80 w-80 rounded-full bg-blush/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-1/4 h-80 w-80 rounded-full bg-beige-warm/45 blur-3xl"
      />

      {/* Soft animated corner flowers */}
      <DelicateFlower
        delay={0.2}
        className="pointer-events-none absolute -left-6 -top-6 h-32 w-32 sm:left-6 sm:top-6 sm:h-40 sm:w-40"
      />
      <DelicateFlower
        delay={0.6}
        className="pointer-events-none absolute -bottom-8 -right-6 h-36 w-36 sm:bottom-6 sm:right-6 sm:h-44 sm:w-44"
      />

      {/* Subtle floating hearts & tiny sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FLOATING_ELEMENTS.map((item) => (
          <motion.div
            key={item.id}
            style={{ left: item.x, top: item.y }}
            initial={{ opacity: 0, y: 8 }}
            animate={{
              opacity: [0.2, 0.65, 0.2],
              y: [0, -14, 0],
              rotate: item.type === 'sparkle' ? [0, 20, 0] : [-6, 6, -6],
            }}
            transition={{
              repeat: Infinity,
              duration: item.duration,
              delay: item.delay,
              ease: 'easeInOut',
            }}
            className="absolute text-blush-deep/70"
          >
            {item.type === 'heart' ? (
              <Heart
                style={{ width: item.size, height: item.size }}
                className="fill-blush-deep/40"
              />
            ) : (
              <Sparkles style={{ width: item.size, height: item.size }} />
            )}
          </motion.div>
        ))}
      </div>

      {/* Centerpiece Handmade Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 mx-auto max-w-xl rounded-3xl border border-beige-warm/80 bg-cream-soft/80 px-6 py-12 text-center shadow-polaroid backdrop-blur-sm sm:px-12 sm:py-14"
      >
        <HandmadeEnvelopeIllustration />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-[11px] font-medium uppercase tracking-[0.28em] text-brown-muted sm:text-xs"
        >
          A LITTLE SOMETHING FOR YOU
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45 }}
          className="mt-3 font-handwriting text-5xl font-bold tracking-tight text-brown-dark sm:text-6xl"
        >
          Hey Jiya! ♡
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6 }}
          className="mt-4 font-serif text-xl italic leading-snug text-brown sm:text-2xl"
        >
          Some people make ordinary moments a little more memorable.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.75 }}
          className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-brown-muted sm:text-base"
        >
          So I made this little corner filled with photographs, memories,
          appreciation and a few things I wanted you to know.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.9 }}
          className="mt-8"
        >
          <motion.button
            type="button"
            onClick={onEnter}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-blush-deep/40 bg-brown px-7 py-3.5 text-sm font-medium text-cream shadow-card transition-colors hover:bg-brown-dark focus:outline-none focus:ring-2 focus:ring-blush-deep focus:ring-offset-2 focus:ring-offset-cream sm:text-base"
          >
            <span>Open your little surprise ♡</span>
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-6 font-handwriting text-lg text-brown-light"
        >
          Made with warmth by Toshal (Dear 14)
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
