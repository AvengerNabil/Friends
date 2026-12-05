import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';
import { ambientAudio } from '../utils/audioEngine';

export function MusicPlayer() {
  const { music } = friendshipConfig;
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(music.defaultVolume);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    ambientAudio.configure(music.customAudioSrc, music.defaultVolume);
    return () => {
      ambientAudio.pause();
    };
  }, [music.customAudioSrc, music.defaultVolume]);

  const togglePlayback = async () => {
    if (isPlaying) {
      ambientAudio.pause();
      setIsPlaying(false);
    } else {
      const ok = await ambientAudio.play();
      setIsPlaying(ok);
    }
  };

  const handleVolumeChange = (nextVolume: number) => {
    setVolume(nextVolume);
    ambientAudio.setVolume(nextVolume);
  };

  return (
    <aside
      aria-label="Background music player"
      className="fixed bottom-3 right-3 z-40 max-w-[calc(100vw-1.5rem)] pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:right-6"
    >
      <motion.div
        layout
        className="glass-panel flex items-center gap-2.5 rounded-full px-3 py-2 shadow-2xl sm:gap-3 sm:px-3.5 sm:py-2.5"
      >
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-royal-600 to-cyanGlow-500 text-white shadow-royalGlow transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300 sm:h-10 sm:w-10"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex min-w-0 flex-col text-left focus:outline-none"
          aria-expanded={expanded}
        >
          <span className="flex items-center gap-1.5 font-display text-[11px] font-semibold text-white sm:text-xs">
            <Music2 className="h-3.5 w-3.5 shrink-0 text-cyanGlow-300" aria-hidden="true" />
            <span className="max-w-[135px] truncate sm:max-w-[165px]">{music.trackTitle}</span>
          </span>
          <span className="text-[10px] text-slate-400">
            {isPlaying ? 'Playing gently · Tap for volume' : 'Paused · Optional sound'}
          </span>
        </button>

        {/* Subtle equalizer animation when playing */}
        {isPlaying && (
          <div className="flex items-end gap-[3px] px-1" aria-hidden="true">
            {[0, 1, 2].map((bar) => (
              <motion.span
                key={bar}
                animate={{ height: ['5px', '14px', '7px', '16px', '5px'] }}
                transition={{
                  duration: 1.1 + bar * 0.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-[2.5px] rounded-full bg-cyanGlow-300"
              />
            ))}
          </div>
        )}

        {expanded && (
          <div className="flex items-center gap-2 border-l border-white/10 pl-3 pr-1">
            <button
              type="button"
              onClick={() => handleVolumeChange(volume === 0 ? music.defaultVolume : 0)}
              aria-label={volume === 0 ? 'Unmute audio' : 'Mute audio'}
              className="text-slate-300 transition hover:text-cyanGlow-300"
            >
              {volume === 0 ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Music volume"
              className="h-1.5 w-20 cursor-pointer accent-cyan-400"
            />
          </div>
        )}
      </motion.div>
    </aside>
  );
}
