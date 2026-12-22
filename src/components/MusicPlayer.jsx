import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Music } from 'lucide-react';

// Gentle music-box frequencies (C5, E5, G5, B4, A4, F5, D5)
const MELODY_NOTES = [
  523.25, 659.25, 783.99, 659.25,
  493.88, 659.25, 783.99, 659.25,
  440.0, 523.25, 659.25, 523.25,
  349.23, 440.0, 523.25, 659.25,
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const modeRef = useRef(null); // 'file' | 'synth'

  const stopSynth = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
  };

  const stopAll = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      stopSynth();
    };
  }, []);

  const startSynthMelody = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    ctxRef.current = ctx;

    const playNote = () => {
      if (!ctxRef.current || ctxRef.current.state === 'closed') return;
      const now = ctx.currentTime;
      const freq = MELODY_NOTES[stepRef.current % MELODY_NOTES.length];
      stepRef.current += 1;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.0);
    };

    playNote();
    timerRef.current = setInterval(playNote, 680);
  };

  const toggleMusic = async () => {
    if (isPlaying) {
      stopAll();
      return;
    }

    // Check once if user placed an optional custom MP3 in public/audio/birthday-melody.mp3
    if (!modeRef.current) {
      try {
        const res = await fetch('/audio/birthday-melody.mp3', { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.startsWith('audio/')) {
          modeRef.current = 'file';
        } else {
          modeRef.current = 'synth';
        }
      } catch {
        modeRef.current = 'synth';
      }
    }

    if (modeRef.current === 'file') {
      if (!audioRef.current) {
        const audio = new Audio('/audio/birthday-melody.mp3');
        audio.loop = true;
        audio.volume = 0.35;
        audioRef.current = audio;
      }
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        modeRef.current = 'synth';
        startSynthMelody();
        setIsPlaying(true);
      }
    } else {
      startSynthMelody();
      setIsPlaying(true);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={toggleMusic}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      aria-pressed={isPlaying}
      className="fixed bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-beige-warm bg-cream/95 px-3.5 py-2 text-xs font-medium text-brown-dark shadow-card backdrop-blur-sm transition-colors hover:bg-blush-light focus:outline-none focus:ring-2 focus:ring-blush-deep sm:left-6 sm:px-4 sm:py-2.5"
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
          isPlaying
            ? 'bg-blush-deep text-white'
            : 'bg-blush-light text-brown-dark'
        }`}
      >
        {isPlaying ? (
          <Pause className="h-3 w-3" />
        ) : (
          <Play className="h-3 w-3 translate-x-[0.5px]" />
        )}
      </span>
      <span className="flex items-center gap-1.5">
        <Music className="h-3.5 w-3.5 text-brown-muted" />
        <span>{isPlaying ? 'Pause Music' : 'Play Music'}</span>
      </span>
    </motion.button>
  );
}
