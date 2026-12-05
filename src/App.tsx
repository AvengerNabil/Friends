import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { NavigationBar } from './components/NavigationBar';
import { NightSkyBackdrop } from './components/NightSkyBackdrop';
import { HorizonDivider } from './components/HorizonDivider';
import { HeroSection } from './components/HeroSection';
import { FriendshipTimeline } from './components/FriendshipTimeline';
import { CollegeCorner } from './components/CollegeCorner';
import { FunnyMemories } from './components/FunnyMemories';
import { MemoryGallery } from './components/MemoryGallery';
import { AustraliaJourney } from './components/AustraliaJourney';
import { PersonalLetter } from './components/PersonalLetter';
import { FriendshipCounter } from './components/FriendshipCounter';
import { FinalSurprise } from './components/FinalSurprise';
import { SecretMessage } from './components/SecretMessage';
import { MusicPlayer } from './components/MusicPlayer';
import { Footer } from './components/Footer';
import { LastWishPage } from './components/LastWishPage';

function isLastWishRoute(): boolean {
  return window.location.pathname.replace(/\/+$/, '') === '/last-wish';
}

export function App() {
  const [showNav, setShowNav] = useState(false);
  const [onLastWishView, setOnLastWishView] = useState<boolean>(() => isLastWishRoute());

  useEffect(() => {
    const onScroll = () => {
      setShowNav(window.scrollY > 220);
    };
    const onPopState = () => {
      setOnLastWishView(isLastWishRoute());
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const handleStartJourney = () => {
    const target = document.getElementById('timeline');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openLastWish = () => {
    if (!isLastWishRoute()) {
      window.history.pushState({ view: 'last-wish' }, '', '/last-wish');
    }
    setOnLastWishView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnToMain = () => {
    if (isLastWishRoute()) {
      window.history.pushState({ view: 'home' }, '', '/');
    }
    setOnLastWishView(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-midnight-950 text-ivory">
        {/* Subtle non-interactive night-sky & rolling horizon backdrop */}
        <NightSkyBackdrop />
        {/* Subtle analog film-grain overlay */}
        <div className="cinematic-grain" aria-hidden="true" />

        <AnimatePresence mode="wait">
          {onLastWishView ? (
            <motion.div
              key="last-wish-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <LastWishPage onBack={returnToMain} />
            </motion.div>
          ) : (
            <motion.div
              key="main-tribute-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Floating story navigation once visitor scrolls into the story */}
              <NavigationBar visible={showNav} />

              {/* Main cinematic experience — immediately visible with zero blocking splash gate */}
              <main className="relative z-10">
                <HeroSection onStartJourney={handleStartJourney} />
                <FriendshipTimeline />
                <HorizonDivider variant="arc" />
                <CollegeCorner />
                <FunnyMemories />
                <HorizonDivider variant="constellation" />
                <MemoryGallery />
                <HorizonDivider variant="ridge" />
                <AustraliaJourney />
                <HorizonDivider variant="constellation" />
                <PersonalLetter />
                <FriendshipCounter />
                <HorizonDivider variant="arc" />
                <FinalSurprise onOpenLastWish={openLastWish} />
                <SecretMessage />
                <Footer />
              </main>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Optional user-controlled ambient soundscape */}
        <MusicPlayer />
      </div>
    </MotionConfig>
  );
}

export default App;
