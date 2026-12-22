import { useState, useEffect } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import OpeningScreen from './components/OpeningScreen';
import Navbar, { NAV_LINKS } from './components/Navbar';
import HeroSection from './components/HeroSection';
import MemoryGallery from './components/MemoryGallery';
import AppreciationGrid from './components/AppreciationGrid';
import LetterSection from './components/LetterSection';
import InsideJokesSection from './components/InsideJokesSection';
import GoingPlacesSection from './components/GoingPlacesSection';
import BirthdayWishes from './components/BirthdayWishes';
import OneLastThingSection from './components/OneLastThingSection';
import ClosingScreen from './components/ClosingScreen';
import FloatingDecorations from './components/FloatingDecorations';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasOpened, setHasOpened] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 850);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenSurprise = () => {
    setHasOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    if (!hasOpened) return;

    const sectionIds = NAV_LINKS.map((link) => link.id);
    const observers = [];

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0.05,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observers.push(el);
      }
    });

    return () => {
      observers.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [hasOpened]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" />
        ) : !hasOpened ? (
          <OpeningScreen key="opening" onEnter={handleOpenSurprise} />
        ) : (
          <motion.div
            key="main-scrapbook"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="flex min-h-screen flex-col"
          >
            <Navbar activeSection={activeSection} />
            <main className="flex-1">
              <HeroSection />
              <MemoryGallery />
              <AppreciationGrid />
              <LetterSection />
              <InsideJokesSection />
              <GoingPlacesSection />
              <BirthdayWishes />
              <OneLastThingSection />
              <ClosingScreen />
            </main>
            <Footer />
            <FloatingDecorations />
            <MusicPlayer />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
