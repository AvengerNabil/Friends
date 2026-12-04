import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { NavigationBar } from './components/NavigationBar';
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

export function App() {
  const [journeyStarted, setJourneyStarted] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-midnight-950 text-slate-100">
        {/* Global starry sky & subtle cinematic grain */}
        <StarfieldCanvas density={115} />
        <div className="cinematic-grain" aria-hidden="true" />

        {/* Floating story navigation once Sami starts the journey */}
        <NavigationBar visible={journeyStarted} />

        {/* Main cinematic experience */}
        <main className="relative z-10">
          <HeroSection
            journeyStarted={journeyStarted}
            onStartJourney={() => setJourneyStarted(true)}
          />

          <AnimatePresence>
            {journeyStarted && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <FriendshipTimeline />
                <CollegeCorner />
                <FunnyMemories />
                <MemoryGallery />
                <AustraliaJourney />
                <PersonalLetter />
                <FriendshipCounter />
                <FinalSurprise />
                <SecretMessage />
                <Footer />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Optional user-controlled ambient soundscape */}
        <MusicPlayer />
      </div>
    </MotionConfig>
  );
}

export default App;
