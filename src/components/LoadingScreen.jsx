import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
      className="paper-texture flex min-h-screen w-full flex-col items-center justify-center bg-cream px-6 text-center"
    >
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-blush-deep/40 bg-blush shadow-card"
      >
        <Heart className="h-6 w-6 fill-brown-dark text-brown-dark" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-5 font-handwriting text-2xl text-brown-dark sm:text-3xl"
      >
        Preparing something special for Jiya...
      </motion.p>
    </motion.div>
  );
}
