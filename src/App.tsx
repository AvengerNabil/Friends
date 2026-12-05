import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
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
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowNav(window.scrollY > 220);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleStartJourney = () => {
    const target = document.getElementById('timeline');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-midnight-950 text-slate-100">
        {/* Global starry sky & subtle cinematic grain */}
        <StarfieldCanvas density={115} />
        <div className="cinematic-grain" aria-hidden="true" />

        {/* Floating story navigation once visitor scrolls into the story */}
        <NavigationBar visible={showNav} />

        {/* Main cinematic experience — immediately visible with zero blocking splash gate */}
        <main className="relative z-10">
          <HeroSection onStartJourney={handleStartJourney} />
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
        </main>

        {/* Optional user-controlled ambient soundscape */}
        <MusicPlayer />
      </div>
    </MotionConfig>
  );
}

export default App;
