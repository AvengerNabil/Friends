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
      className="fixed bottom-3 right-3 z-40 max-w-[calc(100vw-1.5rem)] pb-[env(safe-area-inset-bottom)] sm:bottom-5 sm:right-5"
    >
      <motion.div
        layout
        className="glass-panel flex items-center gap-2 rounded-full border-cyanGlow-300/18 bg-midnight-900/92 px-2.5 py-1.5 shadow-[0_14px_34px_-12px_rgba(3,7,18,0.88)] backdrop-blur-xl sm:gap-2.5 sm:px-3 sm:py-2"
      >
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyanGlow-300/30 bg-gradient-to-br from-[#1b316e] to-[#3459ad] text-ivory shadow-glass transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300 sm:h-9 sm:w-9"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex min-w-0 flex-col pr-0.5 text-left focus:outline-none"
          aria-expanded={expanded}
        >
          <span className="flex items-center gap-1.5 font-display text-[11px] font-semibold leading-tight text-ivory sm:text-xs">
            <Music2 className="h-3 w-3 shrink-0 text-cyanGlow-300 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="max-w-[112px] truncate sm:max-w-[160px]">{music.trackTitle}</span>
          </span>
          <span className="hidden text-[10px] leading-tight text-slate-400 sm:block">
            {isPlaying ? 'Playing gently · Tap for volume' : 'Paused · Optional sound'}
          </span>
        </button>

        {/* Subtle equalizer animation when playing */}
        {isPlaying && (
          <div className="flex items-end gap-[2.5px] px-0.5" aria-hidden="true">
            {[0, 1, 2].map((bar) => (
              <motion.span
                key={bar}
                animate={{ height: ['4px', '12px', '6px', '14px', '4px'] }}
                transition={{
                  duration: 1.1 + bar * 0.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-[2px] rounded-full bg-cyanGlow-300"
              />
            ))}
          </div>
        )}

        {expanded && (
          <div className="flex items-center gap-1.5 border-l border-white/10 pl-2 pr-0.5 sm:gap-2 sm:pl-2.5 sm:pr-1">
            <button
              type="button"
              onClick={() => handleVolumeChange(volume === 0 ? music.defaultVolume : 0)}
              aria-label={volume === 0 ? 'Unmute audio' : 'Mute audio'}
              className="text-slate-300 transition hover:text-cyanGlow-300"
            >
              {volume === 0 ? (
                <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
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
              className="h-1.5 w-16 cursor-pointer accent-[#8EC0F4] sm:w-20"
            />
          </div>
        )}
      </motion.div>
    </aside>
  );
}
